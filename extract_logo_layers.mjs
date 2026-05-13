import { readFileSync, writeFileSync } from "node:fs";
import { deflateSync, inflateSync } from "node:zlib";

const sourcePath = "/Users/sunjason/Library/Containers/com.tencent.xinWeChat/Data/Documents/xwechat_files/wxid_9bzpit8240oh22_947c/temp/RWTemp/2026-05/e630ef43c55f47be01ce03d768b45733/3cf7532319f7eb47b30ab70964e5cfd1.png";
const outputDir = "/Users/sunjason/anaconda_projects/soWHAT";

const crops = [
  { name: "sowhat_icon_cutout.png", x: 35, y: 60, width: 365, height: 245 },
  { name: "sowhat_text_original.png", x: 420, y: 105, width: 620, height: 215 },
];

const pngSignature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

function crc32(buf) {
  let crc = 0xffffffff;
  for (const byte of buf) {
    crc ^= byte;
    for (let i = 0; i < 8; i += 1) {
      crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function chunk(type, data) {
  const typeBuf = Buffer.from(type, "ascii");
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuf, data])));
  return Buffer.concat([length, typeBuf, data, crc]);
}

function parsePNG(buffer) {
  if (!buffer.subarray(0, 8).equals(pngSignature)) {
    throw new Error("Not a PNG");
  }

  let offset = 8;
  let width = 0;
  let height = 0;
  let bitDepth = 0;
  let colorType = 0;
  const idat = [];

  while (offset < buffer.length) {
    const length = buffer.readUInt32BE(offset);
    const type = buffer.subarray(offset + 4, offset + 8).toString("ascii");
    const data = buffer.subarray(offset + 8, offset + 8 + length);
    offset += 12 + length;

    if (type === "IHDR") {
      width = data.readUInt32BE(0);
      height = data.readUInt32BE(4);
      bitDepth = data[8];
      colorType = data[9];
      if (data[12] !== 0) throw new Error("Interlaced PNG is not supported");
    } else if (type === "IDAT") {
      idat.push(data);
    } else if (type === "IEND") {
      break;
    }
  }

  if (bitDepth !== 8 || ![2, 6].includes(colorType)) {
    throw new Error(`Unsupported PNG format: bitDepth=${bitDepth}, colorType=${colorType}`);
  }

  const channels = colorType === 6 ? 4 : 3;
  const stride = width * channels;
  const raw = inflateSync(Buffer.concat(idat));
  const rgba = Buffer.alloc(width * height * 4);
  let srcOffset = 0;
  const previous = Buffer.alloc(stride);
  const current = Buffer.alloc(stride);

  const paeth = (a, b, c) => {
    const p = a + b - c;
    const pa = Math.abs(p - a);
    const pb = Math.abs(p - b);
    const pc = Math.abs(p - c);
    if (pa <= pb && pa <= pc) return a;
    if (pb <= pc) return b;
    return c;
  };

  for (let y = 0; y < height; y += 1) {
    const filter = raw[srcOffset];
    srcOffset += 1;
    raw.copy(current, 0, srcOffset, srcOffset + stride);
    srcOffset += stride;

    for (let x = 0; x < stride; x += 1) {
      const left = x >= channels ? current[x - channels] : 0;
      const up = previous[x];
      const upLeft = x >= channels ? previous[x - channels] : 0;
      if (filter === 1) current[x] = (current[x] + left) & 255;
      else if (filter === 2) current[x] = (current[x] + up) & 255;
      else if (filter === 3) current[x] = (current[x] + Math.floor((left + up) / 2)) & 255;
      else if (filter === 4) current[x] = (current[x] + paeth(left, up, upLeft)) & 255;
      else if (filter !== 0) throw new Error(`Unsupported PNG filter: ${filter}`);
    }

    for (let x = 0; x < width; x += 1) {
      const src = x * channels;
      const dst = (y * width + x) * 4;
      rgba[dst] = current[src];
      rgba[dst + 1] = current[src + 1];
      rgba[dst + 2] = current[src + 2];
      rgba[dst + 3] = channels === 4 ? current[src + 3] : 255;
    }

    current.copy(previous);
  }

  return { width, height, rgba };
}

function encodePNG(width, height, rgba) {
  const raw = Buffer.alloc(height * (width * 4 + 1));
  for (let y = 0; y < height; y += 1) {
    const row = y * (width * 4 + 1);
    raw[row] = 0;
    rgba.copy(raw, row + 1, y * width * 4, (y + 1) * width * 4);
  }

  const ihdr = Buffer.alloc(13);
  ihdr.writeUInt32BE(width, 0);
  ihdr.writeUInt32BE(height, 4);
  ihdr[8] = 8;
  ihdr[9] = 6;
  ihdr[10] = 0;
  ihdr[11] = 0;
  ihdr[12] = 0;

  return Buffer.concat([
    pngSignature,
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0)),
  ]);
}

function cropLayer(image, crop) {
  const layer = Buffer.alloc(crop.width * crop.height * 4);
  for (let y = 0; y < crop.height; y += 1) {
    for (let x = 0; x < crop.width; x += 1) {
      const src = ((crop.y + y) * image.width + crop.x + x) * 4;
      const dst = (y * crop.width + x) * 4;
      layer[dst] = image.rgba[src];
      layer[dst + 1] = image.rgba[src + 1];
      layer[dst + 2] = image.rgba[src + 2];
      layer[dst + 3] = image.rgba[src + 3];
    }
  }
  return layer;
}

function removeWhiteBackground(layer) {
  for (let i = 0; i < layer.length; i += 4) {
    const r = layer[i];
    const g = layer[i + 1];
    const b = layer[i + 2];
    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    const neutral = max - min;

    if (min > 247 && neutral < 10) {
      layer[i + 3] = 0;
    } else if (min > 238 && neutral < 14) {
      const alpha = Math.max(0, Math.min(255, Math.round(((247 - min) / 9) * 255)));
      layer[i + 3] = Math.min(layer[i + 3], alpha);
    }
  }
}

function compositeOnWhite(width, height, layers) {
  const out = Buffer.alloc(width * height * 4, 255);
  for (const layer of layers) {
    for (let y = 0; y < layer.height; y += 1) {
      for (let x = 0; x < layer.width; x += 1) {
        const src = (y * layer.width + x) * 4;
        const dst = ((layer.y + y) * width + layer.x + x) * 4;
        const alpha = layer.rgba[src + 3] / 255;
        out[dst] = Math.round(layer.rgba[src] * alpha + out[dst] * (1 - alpha));
        out[dst + 1] = Math.round(layer.rgba[src + 1] * alpha + out[dst + 1] * (1 - alpha));
        out[dst + 2] = Math.round(layer.rgba[src + 2] * alpha + out[dst + 2] * (1 - alpha));
        out[dst + 3] = 255;
      }
    }
  }
  return out;
}

const source = parsePNG(readFileSync(sourcePath));
const layers = [];

for (const crop of crops) {
  const rgba = cropLayer(source, crop);
  removeWhiteBackground(rgba);
  writeFileSync(`${outputDir}/${crop.name}`, encodePNG(crop.width, crop.height, rgba));
  layers.push({ ...crop, rgba });
}

const iconBase64 = readFileSync(`${outputDir}/sowhat_icon_cutout.png`).toString("base64");
const textBase64 = readFileSync(`${outputDir}/sowhat_text_original.png`).toString("base64");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1098" height="336" viewBox="0 0 1098 336" role="img" aria-label="soWHAT LAB logo">
  <rect id="background" width="1098" height="336" fill="#fff"/>
  <image id="icon-from-original" href="data:image/png;base64,${iconBase64}" x="35" y="60" width="365" height="245"/>
  <image id="text-from-original" href="data:image/png;base64,${textBase64}" x="420" y="105" width="620" height="215"/>
</svg>
`;
writeFileSync(`${outputDir}/sowhat_lab_original.svg`, svg);

const png = compositeOnWhite(1098, 336, layers);
writeFileSync(`${outputDir}/sowhat_lab_original.png`, encodePNG(1098, 336, png));

