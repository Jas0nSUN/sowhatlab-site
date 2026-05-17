import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { deflateSync, inflateSync } from "node:zlib";

const root = process.cwd();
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

function softShadow(canvas, x, y, w, h, r = 32) {
  roundedRect(canvas, x + 16, y + 18, w, h, r, colorWithAlpha(palette.charcoal, 0.09));
}

function stickerCard(canvas, x, y, w, h, accent = palette.yellow, lines = 2) {
  softShadow(canvas, x, y, w, h, 26);
  roundedRect(canvas, x, y, w, h, 26, colorWithAlpha(palette.white, 0.96), palette.charcoal, 8);
  circle(canvas, x + 38, y + 38, 14, accent, palette.charcoal, 5);
  for (let i = 0; i < lines; i += 1) {
    rect(canvas, x + 72, y + 28 + i * 26, w - 112 - i * 26, i === 0 ? 11 : 8, i === 0 ? colorWithAlpha(palette.charcoal, 0.9) : colorWithAlpha(palette.orange, 0.58));
  }
  rect(canvas, x + 32, y + h - 34, w - 64, 7, colorWithAlpha(palette.charcoal, 0.14));
}

function aiNodes(canvas, points, color = palette.orange) {
  for (let i = 1; i < points.length; i += 1) {
    line(canvas, points[i - 1][0], points[i - 1][1], points[i][0], points[i][1], colorWithAlpha(color, 0.48), 5);
  }
  for (const [x, y] of points) {
    circle(canvas, x, y, 17, colorWithAlpha(palette.white, 0.95), color, 6);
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

function laptop(canvas, x, y, scale = 1, accent = palette.mint) {
  softShadow(canvas, x, y, 260 * scale, 170 * scale, 22 * scale);
  roundedRect(canvas, x, y, 260 * scale, 170 * scale, 22 * scale, colorWithAlpha(palette.white, 0.98), palette.charcoal, 8 * scale);
  roundedRect(canvas, x + 25 * scale, y + 24 * scale, 210 * scale, 112 * scale, 14 * scale, colorWithAlpha(palette.offwhite, 0.95), palette.charcoal, 5 * scale);
  aiNodes(canvas, [
    [x + 76 * scale, y + 79 * scale],
    [x + 126 * scale, y + 52 * scale],
    [x + 178 * scale, y + 88 * scale]
  ], accent);
  roundedRect(canvas, x - 24 * scale, y + 162 * scale, 308 * scale, 32 * scale, 16 * scale, palette.charcoal);
}

function notebook(canvas, x, y, scale = 1, accent = palette.yellow) {
  softShadow(canvas, x, y, 260 * scale, 210 * scale, 28 * scale);
  roundedRect(canvas, x, y, 260 * scale, 210 * scale, 28 * scale, colorWithAlpha(palette.cream, 0.98), palette.charcoal, 8 * scale);
  rect(canvas, x + 40 * scale, y + 50 * scale, 150 * scale, 11 * scale, palette.charcoal);
  rect(canvas, x + 40 * scale, y + 88 * scale, 190 * scale, 8 * scale, colorWithAlpha(palette.orange, 0.62));
  rect(canvas, x + 40 * scale, y + 124 * scale, 135 * scale, 8 * scale, colorWithAlpha(palette.charcoal, 0.18));
  circle(canvas, x + 220 * scale, y + 50 * scale, 18 * scale, accent, palette.charcoal, 5 * scale);
}

function magnifier(canvas, x, y, scale = 1) {
  circle(canvas, x, y, 72 * scale, colorWithAlpha(palette.white, 0.88), palette.charcoal, 9 * scale);
  line(canvas, x + 50 * scale, y + 50 * scale, x + 130 * scale, y + 130 * scale, palette.charcoal, 17 * scale);
  circle(canvas, x - 18 * scale, y - 14 * scale, 12 * scale, palette.orange);
}

function globe(canvas, x, y, scale = 1) {
  circle(canvas, x, y, 116 * scale, colorWithAlpha(palette.sky, 0.28), palette.charcoal, 9 * scale);
  line(canvas, x - 112 * scale, y, x + 112 * scale, y, colorWithAlpha(palette.charcoal, 0.65), 5 * scale);
  line(canvas, x, y - 112 * scale, x, y + 112 * scale, colorWithAlpha(palette.charcoal, 0.65), 5 * scale);
  circle(canvas, x - 46 * scale, y - 34 * scale, 20 * scale, colorWithAlpha(palette.yellow, 0.88), palette.charcoal, 5 * scale);
  circle(canvas, x + 52 * scale, y + 42 * scale, 18 * scale, colorWithAlpha(palette.orange, 0.82), palette.charcoal, 5 * scale);
}

function trophy(canvas, x, y, scale = 1) {
  roundedRect(canvas, x - 70 * scale, y - 60 * scale, 140 * scale, 96 * scale, 28 * scale, palette.yellow, palette.charcoal, 9 * scale);
  line(canvas, x - 104 * scale, y - 40 * scale, x - 70 * scale, y + 4 * scale, palette.charcoal, 12 * scale);
  line(canvas, x + 104 * scale, y - 40 * scale, x + 70 * scale, y + 4 * scale, palette.charcoal, 12 * scale);
  rect(canvas, x - 22 * scale, y + 36 * scale, 44 * scale, 64 * scale, palette.orange);
  roundedRect(canvas, x - 82 * scale, y + 94 * scale, 164 * scale, 32 * scale, 16 * scale, palette.charcoal);
}

function codeWindow(canvas, x, y, scale = 1) {
  softShadow(canvas, x, y, 330 * scale, 220 * scale, 28 * scale);
  roundedRect(canvas, x, y, 330 * scale, 220 * scale, 28 * scale, colorWithAlpha(palette.charcoal, 0.96), palette.charcoal, 8 * scale);
  circle(canvas, x + 38 * scale, y + 36 * scale, 10 * scale, palette.yellow);
  circle(canvas, x + 68 * scale, y + 36 * scale, 10 * scale, palette.orange);
  circle(canvas, x + 98 * scale, y + 36 * scale, 10 * scale, palette.mint);
  rect(canvas, x + 42 * scale, y + 88 * scale, 178 * scale, 12 * scale, palette.yellow);
  rect(canvas, x + 42 * scale, y + 126 * scale, 230 * scale, 12 * scale, palette.mint);
  rect(canvas, x + 42 * scale, y + 164 * scale, 140 * scale, 12 * scale, palette.orange);
}

function drawBase(canvas, variant) {
  sparkle(canvas, canvas.width * 0.13, canvas.height * 0.18, 26, colorWithAlpha(palette.yellow, 0.72));
  sparkle(canvas, canvas.width * 0.82, canvas.height * 0.2, 24, colorWithAlpha(palette.orange, 0.7));
  aiNodes(canvas, [
    [canvas.width * 0.72, canvas.height * 0.18],
    [canvas.width * 0.78, canvas.height * 0.25],
    [canvas.width * 0.85, canvas.height * 0.18]
  ], colorWithAlpha(variant, 0.86));
}

const mascot = parsePNG(readFileSync(mascotPath));

function save(name, canvas) {
  writeFileSync(`${outputDir}/${name}`, encodePNG(canvas.width, canvas.height, canvas.rgba));
}

function hero() {
  const canvas = createCanvas(1600, 1200);
  drawBase(canvas, palette.orange);
  stickerCard(canvas, 126, 270, 330, 188, palette.yellow, 2);
  stickerCard(canvas, 1090, 240, 315, 178, palette.mint, 2);
  stickerCard(canvas, 1120, 728, 330, 182, palette.orange, 2);
  laptop(canvas, 650, 725, 1.12, palette.mint);
  pasteImage(canvas, mascot, 428, 238, 740, 496);
  sparkle(canvas, 805, 184, 38, colorWithAlpha(palette.orange, 0.82));
  circle(canvas, 390, 760, 34, colorWithAlpha(palette.yellow, 0.82), palette.charcoal, 7);
  globe(canvas, 1270, 585, 0.52);
  save("hero-mascot-lab.png", canvas);
}

function course() {
  const canvas = createCanvas(1200, 900);
  drawBase(canvas, palette.yellow);
  notebook(canvas, 122, 500, 1.18, palette.yellow);
  stickerCard(canvas, 770, 190, 280, 164, palette.mint, 2);
  aiNodes(canvas, [[812, 614], [884, 560], [970, 626]], palette.mint);
  pasteImage(canvas, mascot, 320, 220, 560, 376);
  sparkle(canvas, 610, 190, 32, colorWithAlpha(palette.orange, 0.78));
  save("track-course-learning.png", canvas);
}

function research() {
  const canvas = createCanvas(1200, 900);
  drawBase(canvas, palette.mint);
  stickerCard(canvas, 150, 230, 300, 178, palette.mint, 2);
  stickerCard(canvas, 740, 556, 322, 182, palette.orange, 2);
  magnifier(canvas, 820, 265, 0.92);
  pasteImage(canvas, mascot, 340, 310, 520, 350);
  line(canvas, 192, 654, 290, 594, palette.orange, 9);
  line(canvas, 290, 594, 386, 634, palette.orange, 9);
  line(canvas, 386, 634, 480, 528, palette.orange, 9);
  save("track-research.png", canvas);
}

function global() {
  const canvas = createCanvas(1200, 900);
  drawBase(canvas, palette.sky);
  globe(canvas, 835, 260, 1.02);
  stickerCard(canvas, 130, 235, 322, 182, palette.orange, 2);
  stickerCard(canvas, 770, 610, 302, 166, palette.yellow, 2);
  line(canvas, 214, 650, 388, 548, palette.orange, 12);
  line(canvas, 388, 548, 352, 650, palette.orange, 12);
  pasteImage(canvas, mascot, 345, 340, 520, 350);
  save("track-global.png", canvas);
}

function competition() {
  const canvas = createCanvas(1200, 900);
  drawBase(canvas, palette.orange);
  stickerCard(canvas, 120, 220, 344, 230, palette.orange, 3);
  trophy(canvas, 910, 300, 0.92);
  stickerCard(canvas, 765, 622, 300, 166, palette.mint, 2);
  pasteImage(canvas, mascot, 350, 342, 520, 350);
  sparkle(canvas, 570, 235, 34, colorWithAlpha(palette.yellow, 0.9));
  save("track-competition.png", canvas);
}

function builder() {
  const canvas = createCanvas(1200, 900);
  drawBase(canvas, palette.mint);
  codeWindow(canvas, 125, 215, 1.02);
  stickerCard(canvas, 795, 210, 282, 168, palette.sky, 2);
  aiNodes(canvas, [[800, 650], [890, 600], [988, 660]], palette.mint);
  pasteImage(canvas, mascot, 350, 342, 520, 350);
  circle(canvas, 980, 520, 38, colorWithAlpha(palette.yellow, 0.92), palette.charcoal, 7);
  save("track-builder.png", canvas);
}

function outcomes() {
  const canvas = createCanvas(1400, 1000);
  drawBase(canvas, palette.orange);
  stickerCard(canvas, 98, 182, 350, 188, palette.yellow, 2);
  stickerCard(canvas, 910, 160, 340, 186, palette.mint, 2);
  stickerCard(canvas, 118, 658, 340, 184, palette.sky, 2);
  stickerCard(canvas, 900, 648, 360, 190, palette.orange, 2);
  laptop(canvas, 548, 740, 0.92, palette.mint);
  pasteImage(canvas, mascot, 430, 318, 570, 383);
  sparkle(canvas, 700, 225, 40, colorWithAlpha(palette.yellow, 0.88));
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
