import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { deflateSync, inflateSync } from "node:zlib";

const root = "/Users/sunjason/anaconda_projects/soWHAT";
const mascotPath = `${root}/public/brand/sowhat_icon_cutout.png`;
const outputDir = `${root}/public/generated`;

mkdirSync(outputDir, { recursive: true });

const palette = {
  yellow: [255, 200, 61, 255],
  paleYellow: [255, 224, 116, 255],
  orange: [255, 154, 31, 255],
  charcoal: [30, 31, 35, 255],
  cream: [255, 245, 214, 255],
  offwhite: [255, 249, 235, 255],
  mint: [115, 214, 182, 255],
  sky: [123, 183, 255, 255],
  white: [255, 255, 255, 255],
  transparent: [0, 0, 0, 0]
};

const signature = Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]);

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
  const typeBuffer = Buffer.from(type, "ascii");
  const length = Buffer.alloc(4);
  length.writeUInt32BE(data.length);
  const crc = Buffer.alloc(4);
  crc.writeUInt32BE(crc32(Buffer.concat([typeBuffer, data])));
  return Buffer.concat([length, typeBuffer, data, crc]);
}

function parsePNG(buffer) {
  if (!buffer.subarray(0, 8).equals(signature)) throw new Error("Not a PNG");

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
    throw new Error(`Unsupported PNG: bitDepth=${bitDepth}, colorType=${colorType}`);
  }

  const channels = colorType === 6 ? 4 : 3;
  const stride = width * channels;
  const raw = inflateSync(Buffer.concat(idat));
  const rgba = Buffer.alloc(width * height * 4);
  const prev = Buffer.alloc(stride);
  const row = Buffer.alloc(stride);
  let srcOffset = 0;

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
    raw.copy(row, 0, srcOffset, srcOffset + stride);
    srcOffset += stride;

    for (let x = 0; x < stride; x += 1) {
      const left = x >= channels ? row[x - channels] : 0;
      const up = prev[x];
      const upLeft = x >= channels ? prev[x - channels] : 0;
      if (filter === 1) row[x] = (row[x] + left) & 255;
      else if (filter === 2) row[x] = (row[x] + up) & 255;
      else if (filter === 3) row[x] = (row[x] + Math.floor((left + up) / 2)) & 255;
      else if (filter === 4) row[x] = (row[x] + paeth(left, up, upLeft)) & 255;
      else if (filter !== 0) throw new Error(`Unsupported filter ${filter}`);
    }

    for (let x = 0; x < width; x += 1) {
      const src = x * channels;
      const dst = (y * width + x) * 4;
      rgba[dst] = row[src];
      rgba[dst + 1] = row[src + 1];
      rgba[dst + 2] = row[src + 2];
      rgba[dst + 3] = channels === 4 ? row[src + 3] : 255;
    }
    row.copy(prev);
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

  return Buffer.concat([
    signature,
    chunk("IHDR", ihdr),
    chunk("IDAT", deflateSync(raw, { level: 9 })),
    chunk("IEND", Buffer.alloc(0))
  ]);
}

function createCanvas(width, height) {
  return { width, height, rgba: Buffer.alloc(width * height * 4) };
}

function blend(canvas, x, y, color) {
  if (x < 0 || y < 0 || x >= canvas.width || y >= canvas.height) return;
  const i = (Math.floor(y) * canvas.width + Math.floor(x)) * 4;
  const alpha = color[3] / 255;
  const inv = 1 - alpha;
  canvas.rgba[i] = Math.round(color[0] * alpha + canvas.rgba[i] * inv);
  canvas.rgba[i + 1] = Math.round(color[1] * alpha + canvas.rgba[i + 1] * inv);
  canvas.rgba[i + 2] = Math.round(color[2] * alpha + canvas.rgba[i + 2] * inv);
  canvas.rgba[i + 3] = Math.round(255 * (alpha + (canvas.rgba[i + 3] / 255) * inv));
}

function colorWithAlpha(color, alpha) {
  return [color[0], color[1], color[2], Math.round(alpha * 255)];
}

function rect(canvas, x, y, w, h, color) {
  for (let yy = Math.max(0, Math.floor(y)); yy < Math.min(canvas.height, Math.ceil(y + h)); yy += 1) {
    for (let xx = Math.max(0, Math.floor(x)); xx < Math.min(canvas.width, Math.ceil(x + w)); xx += 1) {
      blend(canvas, xx, yy, color);
    }
  }
}

function roundedRect(canvas, x, y, w, h, r, fill, stroke = null, sw = 0) {
  const x0 = Math.floor(x);
  const y0 = Math.floor(y);
  const x1 = Math.ceil(x + w);
  const y1 = Math.ceil(y + h);
  for (let yy = y0; yy < y1; yy += 1) {
    for (let xx = x0; xx < x1; xx += 1) {
      const dx = Math.max(x + r - xx, 0, xx - (x + w - r));
      const dy = Math.max(y + r - yy, 0, yy - (y + h - r));
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist <= r) {
        const nearEdge = xx < x + sw || yy < y + sw || xx > x + w - sw || yy > y + h - sw || dist > r - sw;
        if (stroke && nearEdge) blend(canvas, xx, yy, stroke);
        else blend(canvas, xx, yy, fill);
      }
    }
  }
}

function circle(canvas, cx, cy, radius, fill, stroke = null, sw = 0) {
  for (let y = Math.floor(cy - radius); y <= Math.ceil(cy + radius); y += 1) {
    for (let x = Math.floor(cx - radius); x <= Math.ceil(cx + radius); x += 1) {
      const dist = Math.hypot(x - cx, y - cy);
      if (dist <= radius) {
        if (stroke && dist > radius - sw) blend(canvas, x, y, stroke);
        else blend(canvas, x, y, fill);
      }
    }
  }
}

function line(canvas, x1, y1, x2, y2, color, width = 8) {
  const steps = Math.max(Math.abs(x2 - x1), Math.abs(y2 - y1));
  for (let i = 0; i <= steps; i += 1) {
    const t = i / steps;
    circle(canvas, x1 + (x2 - x1) * t, y1 + (y2 - y1) * t, width / 2, color);
  }
}

function sparkle(canvas, cx, cy, size, color) {
  line(canvas, cx, cy - size, cx, cy + size, color, Math.max(3, size / 6));
  line(canvas, cx - size, cy, cx + size, cy, color, Math.max(3, size / 6));
  circle(canvas, cx, cy, size / 4, color);
}

function card(canvas, x, y, w, h, accent = palette.yellow) {
  roundedRect(canvas, x + 10, y + 12, w, h, 28, colorWithAlpha(palette.charcoal, 0.12));
  roundedRect(canvas, x, y, w, h, 28, colorWithAlpha(palette.white, 0.94), colorWithAlpha(palette.charcoal, 0.95), 8);
  circle(canvas, x + 42, y + 42, 15, accent, palette.charcoal, 5);
  rect(canvas, x + 76, y + 31, w - 112, 10, colorWithAlpha(palette.charcoal, 0.88));
  rect(canvas, x + 76, y + 55, w - 146, 8, colorWithAlpha(palette.orange, 0.72));
  rect(canvas, x + 32, y + h - 42, w - 64, 8, colorWithAlpha(palette.charcoal, 0.18));
}

function aiNodes(canvas, points, color = palette.orange) {
  for (let i = 1; i < points.length; i += 1) {
    line(canvas, points[i - 1][0], points[i - 1][1], points[i][0], points[i][1], colorWithAlpha(color, 0.55), 5);
  }
  for (const [x, y] of points) {
    circle(canvas, x, y, 18, colorWithAlpha(palette.white, 0.95), color, 6);
  }
}

function pasteImage(canvas, image, x, y, targetW, targetH, opacity = 1) {
  for (let yy = 0; yy < targetH; yy += 1) {
    const srcY = Math.min(image.height - 1, Math.max(0, Math.floor((yy / targetH) * image.height)));
    for (let xx = 0; xx < targetW; xx += 1) {
      const srcX = Math.min(image.width - 1, Math.max(0, Math.floor((xx / targetW) * image.width)));
      const src = (srcY * image.width + srcX) * 4;
      const alpha = (image.rgba[src + 3] / 255) * opacity;
      if (alpha <= 0) continue;
      blend(canvas, x + xx, y + yy, [image.rgba[src], image.rgba[src + 1], image.rgba[src + 2], Math.round(alpha * 255)]);
    }
  }
}

function laptop(canvas, x, y, scale = 1) {
  roundedRect(canvas, x, y, 260 * scale, 170 * scale, 22 * scale, colorWithAlpha(palette.white, 0.98), palette.charcoal, 8 * scale);
  roundedRect(canvas, x + 25 * scale, y + 24 * scale, 210 * scale, 112 * scale, 14 * scale, colorWithAlpha(palette.offwhite, 0.95), palette.charcoal, 5 * scale);
  aiNodes(canvas, [
    [x + 76 * scale, y + 79 * scale],
    [x + 126 * scale, y + 52 * scale],
    [x + 178 * scale, y + 88 * scale]
  ], palette.mint);
  roundedRect(canvas, x - 24 * scale, y + 162 * scale, 308 * scale, 32 * scale, 16 * scale, palette.charcoal);
}

function drawBase(canvas, variant) {
  sparkle(canvas, canvas.width * 0.12, canvas.height * 0.18, 34, colorWithAlpha(palette.yellow, 0.82));
  sparkle(canvas, canvas.width * 0.87, canvas.height * 0.23, 28, colorWithAlpha(palette.orange, 0.78));
  aiNodes(canvas, [
    [canvas.width * 0.73, canvas.height * 0.17],
    [canvas.width * 0.78, canvas.height * 0.25],
    [canvas.width * 0.84, canvas.height * 0.19]
  ], variant);
}

const mascot = parsePNG(readFileSync(mascotPath));

function save(name, canvas) {
  writeFileSync(`${outputDir}/${name}`, encodePNG(canvas.width, canvas.height, canvas.rgba));
}

function hero() {
  const canvas = createCanvas(1600, 1200);
  drawBase(canvas, palette.orange);
  card(canvas, 105, 190, 310, 180, palette.yellow);
  card(canvas, 1140, 205, 300, 172, palette.mint);
  card(canvas, 1180, 710, 310, 178, palette.sky);
  card(canvas, 155, 780, 330, 180, palette.orange);
  laptop(canvas, 670, 680, 1.15);
  pasteImage(canvas, mascot, 458, 220, 680, 456);
  sparkle(canvas, 805, 175, 42, colorWithAlpha(palette.orange, 0.85));
  save("hero-mascot-lab.png", canvas);
}

function course() {
  const canvas = createCanvas(1200, 900);
  drawBase(canvas, palette.yellow);
  roundedRect(canvas, 145, 560, 370, 235, 34, colorWithAlpha(palette.white, 0.96), palette.charcoal, 8);
  rect(canvas, 205, 610, 250, 14, palette.charcoal);
  rect(canvas, 205, 660, 170, 12, colorWithAlpha(palette.orange, 0.86));
  card(canvas, 730, 145, 300, 190, palette.mint);
  card(canvas, 780, 560, 275, 170, palette.yellow);
  pasteImage(canvas, mascot, 310, 185, 520, 350);
  save("track-course-learning.png", canvas);
}

function research() {
  const canvas = createCanvas(1200, 900);
  drawBase(canvas, palette.mint);
  card(canvas, 140, 155, 315, 190, palette.mint);
  card(canvas, 770, 525, 310, 190, palette.orange);
  circle(canvas, 790, 215, 74, colorWithAlpha(palette.white, 0.9), palette.charcoal, 9);
  line(canvas, 838, 265, 920, 345, palette.charcoal, 16);
  pasteImage(canvas, mascot, 350, 285, 500, 336);
  line(canvas, 245, 650, 310, 590, palette.orange, 10);
  line(canvas, 310, 590, 390, 630, palette.orange, 10);
  line(canvas, 390, 630, 470, 535, palette.orange, 10);
  save("track-research.png", canvas);
}

function global() {
  const canvas = createCanvas(1200, 900);
  drawBase(canvas, palette.sky);
  circle(canvas, 825, 265, 150, colorWithAlpha(palette.sky, 0.5), palette.charcoal, 9);
  line(canvas, 675, 265, 975, 265, colorWithAlpha(palette.charcoal, 0.72), 5);
  line(canvas, 825, 115, 825, 415, colorWithAlpha(palette.charcoal, 0.72), 5);
  card(canvas, 120, 185, 320, 190, palette.orange);
  card(canvas, 760, 575, 305, 175, palette.yellow);
  line(canvas, 245, 615, 390, 530, palette.orange, 12);
  line(canvas, 390, 530, 360, 615, palette.orange, 12);
  pasteImage(canvas, mascot, 345, 310, 500, 336);
  save("track-global.png", canvas);
}

function competition() {
  const canvas = createCanvas(1200, 900);
  drawBase(canvas, palette.orange);
  roundedRect(canvas, 110, 180, 340, 250, 34, colorWithAlpha(palette.white, 0.95), palette.charcoal, 8);
  rect(canvas, 165, 245, 230, 16, palette.charcoal);
  rect(canvas, 165, 300, 180, 14, colorWithAlpha(palette.orange, 0.9));
  circle(canvas, 920, 255, 80, colorWithAlpha(palette.yellow, 0.95), palette.charcoal, 9);
  rect(canvas, 882, 325, 76, 82, palette.orange);
  card(canvas, 725, 565, 320, 180, palette.mint);
  pasteImage(canvas, mascot, 360, 325, 500, 336);
  save("track-competition.png", canvas);
}

function builder() {
  const canvas = createCanvas(1200, 900);
  drawBase(canvas, palette.mint);
  roundedRect(canvas, 125, 175, 380, 240, 34, colorWithAlpha(palette.charcoal, 0.94), palette.charcoal, 8);
  rect(canvas, 180, 250, 215, 12, palette.yellow);
  rect(canvas, 180, 300, 260, 12, palette.mint);
  rect(canvas, 180, 350, 160, 12, palette.orange);
  card(canvas, 780, 185, 280, 178, palette.sky);
  card(canvas, 765, 565, 300, 180, palette.orange);
  pasteImage(canvas, mascot, 345, 325, 500, 336);
  save("track-builder.png", canvas);
}

function outcomes() {
  const canvas = createCanvas(1400, 1000);
  drawBase(canvas, palette.orange);
  card(canvas, 90, 170, 340, 190, palette.yellow);
  card(canvas, 910, 140, 330, 186, palette.mint);
  card(canvas, 105, 645, 340, 190, palette.sky);
  card(canvas, 880, 640, 350, 190, palette.orange);
  card(canvas, 525, 740, 320, 170, palette.yellow);
  pasteImage(canvas, mascot, 435, 305, 560, 376);
  sparkle(canvas, 700, 220, 42, colorWithAlpha(palette.yellow, 0.9));
  save("outcomes-proof-of-work.png", canvas);
}

hero();
course();
research();
global();
competition();
builder();
outcomes();

console.log("Generated soWHAT LAB decorative assets.");
