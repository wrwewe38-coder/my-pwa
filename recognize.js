import { labels } from './labels.js';

// 针对不背单词竖版分享卡。等比缩放到宽 750，再从底边定位 524 高的统计区。
// 所有校验都只用像素，不使用文件名、相册日期、二维码链接或用户头像。
const WIDTH = 750, FOOTER = 524;
const months = 'Jan Feb Mar Apr May Jun Jul Aug Sep Oct Nov Dec'.split(' ');
const digits = [...'0123456789'];
const pad = n => String(n).padStart(2, '0');

export class CardError extends Error {}

function requireMatch(condition, reason = '请导入完整的「不背单词」竖版分享原图，保留底部统计和标志。') {
  if (!condition) throw new CardError(reason);
}

function gray(image) {
  const data = new Uint8Array(image.width * image.height);
  for (let i = 0; i < data.length; i++) {
    const j = i * 4;
    data[i] = (image.data[j] + 2 * image.data[j + 1] + image.data[j + 2]) >> 2;
  }
  return { data, width: image.width, height: image.height };
}

// 比较文字笔画在 2×2 格子内的分布。容许导出时轻微的平移、重采样和 JPEG 压缩。
function matchLabel({ data }, [left, top, w, h, encoded]) {
  const bits = atob(encoded);
  let best = 0;
  for (let dy = -3; dy <= 3; dy++) {
    for (let dx = -3; dx <= 3; dx++) {
      let hits = 0, total = 0, i = 0;
      for (let y = 0; y < h; y += 2) {
        let p = (top + dy + y) * WIDTH + left + dx;
        for (let x = 0; x < w; x += 2, p += 2, i++) {
          const ink = data[p] + data[p + 1] + data[p + WIDTH] + data[p + WIDTH + 1] < 4 * 164;
          const target = bits.charCodeAt(i >> 3) & (128 >> (i % 8));
          if (ink && target) hits++;
          if (ink || target) total++;
        }
      }
      best = Math.max(best, hits / total);
    }
  }
  return best;
}

function checkLayout(image, footer) {
  const { data } = image;
  let orange = 0, white = 0, qrInk = 0, edges = 0;
  for (let y = 0; y < FOOTER; y++) {
    for (let x = 0; x < WIDTH; x++) {
      const i = y * WIDTH + x;
      const light = footer.data[i];
      if (light > 230) white++;
      if (x >= 42 && x < 120 && y >= 376 && y < 457 &&
          data[4*i] > 190 && data[4*i] - data[4*i+2] > 85 && data[4*i+1] < 200) orange++;
      if (x >= 634 && x < 706 && y >= 380 && y < 452) {
        if (light < 135) qrInk++;
        if (Math.abs(light - footer.data[i-1]) > 100) edges++;
      }
    }
  }
  requireMatch(white > WIDTH * FOOTER * 0.82 && orange > 450 && qrInk > 850 && edges > 450);
  requireMatch(labels.every(label => matchLabel(footer, label) > 0.55));
}

// 将连通的列分段并去掉空白边。日期的点、个位数和各位数字分别保留。
function segments(img, left = 0, top = 0, right = img.width, bottom = img.height) {
  const boxes = [];
  let box;
  for (let x = left; x < right; x++) {
    let y0 = bottom, y1 = top;
    for (let y = top; y < bottom; y++) {
      if (img.data[y * img.width + x] < 150) {
        y0 = Math.min(y0, y);
        y1 = y + 1;
      }
    }
    if (y1 <= y0) { box = null; continue; }
    if (!box) {
      box = { x, y: y0, end: x, bottom: y1 };
      boxes.push(box);
    }
    box.end = x + 1;
    box.y = Math.min(y0, box.y);
    box.bottom = Math.max(y1, box.bottom);
  }
  return boxes;
}

function union(boxes) {
  return {
    x: boxes[0].x, end: boxes.at(-1).end,
    y: Math.min(...boxes.map(b => b.y)), bottom: Math.max(...boxes.map(b => b.bottom))
  };
}

// 小字典 OCR：对归一化字形的墨色、比例评分，同时要求与第二候选拉开差距。
function shape(img, box, columns) {
  const w = box.end - box.x, h = box.bottom - box.y;
  const values = new Float32Array(columns * 28);
  let i = 0;
  for (let y = 0; y < 28; y++) {
    for (let x = 0; x < columns; x++) {
      let ink = 0;
      for (const dy of [0.25, 0.75]) {
        for (const dx of [0.25, 0.75]) {
          const row = box.y + Math.floor((y + dy) * h / 28);
          const col = box.x + Math.floor((x + dx) * w / columns);
          ink += 255 - img.data[row * img.width + col];
        }
      }
      values[i++] = ink / 1020;
    }
  }
  return { values, aspect: w / h };
}

function distance(a, b) {
  let error = 0;
  for (let i = 0; i < a.values.length; i++) error += (a.values[i] - b.values[i]) ** 2;
  return error / a.values.length + 0.08 * Math.abs(Math.log(a.aspect / b.aspect));
}

const templates = new Map();
function dictionary(isMonth, size) {
  const key = size + (isMonth ? 'month' : 'number');
  if (templates.has(key)) return templates.get(key);
  const c = document.createElement('canvas');
  c.width = 128; c.height = 80;
  const ctx = c.getContext('2d', { willReadFrequently: true });
  const items = (isMonth ? months : digits).map(text => {
    const variants = [];
    for (const font of ['700 Arial', '600 system-ui', '700 system-ui', '700 "Helvetica Neue", sans-serif']) {
      ctx.fillStyle = '#fff';
      ctx.fillRect(0, 0, c.width, c.height);
      ctx.fillStyle = '#000';
      ctx.font = font.replace(' ', ` ${size}px `);
      ctx.fillText(isMonth ? text + '.' : text, 4, 60);
      const img = gray(ctx.getImageData(0, 0, c.width, c.height));
      variants.push(shape(img, union(segments(img)), isMonth ? 56 : 20));
    }
    return { text, variants };
  });
  templates.set(key, items);
  return items;
}

function read(img, box, size, month = false) {
  const input = shape(img, box, month ? 56 : 20);
  const scores = dictionary(month, size).map(({ text, variants }) => ({
    text, error: Math.min(...variants.map(v => distance(input, v)))
  })).sort((a, b) => a.error - b.error);
  requireMatch(scores[0].error < (month ? 0.175 : 0.155) && scores[1].error - scores[0].error > 0.012,
    '日期或数字不够清晰，请从不背单词重新保存原图。');
  return scores[0].text;
}

function readNumber(img, boxes, size) {
  return boxes.map((box, i) => {
    const height = box.bottom - box.y;
    requireMatch(height >= size * 0.58 && height <= size * 0.86 && box.end - box.x <= size * 0.72);
    if (i) requireMatch(box.x - boxes[i-1].end <= size * 0.45);
    return read(img, box, size);
  }).join('');
}

function readDate(img) {
  const boxes = segments(img, 136, 94, 392, 141);
  const reason = '没有识别到分享图上的日期，请保留完整的日期行。';
  requireMatch(boxes.length >= 6 && Math.abs(boxes[0].x - 145) < 10, reason);
  const year = readNumber(img, boxes.slice(-4), 24);
  const prefix = boxes.slice(0, -4);
  // 月份缩写的最后一个字母可能和句点相连。用整段月份匹配，兼容一位或两位日期。
  const candidates = [];
  for (const split of [1, 2]) {
    if (prefix.length <= split || prefix[split].x - prefix[split-1].end < 4) continue;
    try {
      const day = Number(readNumber(img, prefix.slice(0, split), 24));
      const monthBox = union(prefix.slice(split));
      if (monthBox.end - monthBox.x > 60 || monthBox.end - monthBox.x < 27) continue;
      const month = months.indexOf(read(img, monthBox, 24, true)) + 1;
      if (day >= 1 && day <= new Date(Number(year), month, 0).getDate()) {
        candidates.push(`${year}-${pad(month)}-${pad(day)}`);
      }
    } catch (e) {
      if (!(e instanceof CardError)) throw e;
    }
  }
  requireMatch(candidates.length === 1, reason);
  return candidates[0];
}

function readCount(img, left) {
  const boxes = segments(img, left - 10, 162, left + 240, 228);
  requireMatch(boxes.length >= 1 && boxes.length <= 5 && Math.abs(boxes[0].x - left) < 12);
  const text = readNumber(img, boxes, 48);
  requireMatch(text === '0' || !text.startsWith('0'));
  return Number(text);
}

export function recognizeCard(source) {
  const w = source.naturalWidth, h = source.naturalHeight;
  requireMatch(w >= 500 && h / w > 1.55 && h / w < 2.55 && w * h <= 24000000);
  const canvas = document.createElement('canvas');
  canvas.width = WIDTH;
  canvas.height = Math.round(h * WIDTH / w);
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  ctx.fillStyle = 'white';
  ctx.fillRect(0, 0, canvas.width, canvas.height);
  ctx.drawImage(source, 0, 0, canvas.width, canvas.height);
  const start = canvas.height - FOOTER;
  const poster = gray(ctx.getImageData(0, 0, WIDTH, start));
  // 拒绝只有底部信息、上半部分为空白的图片。
  let changes = 0;
  for (let i = 8; i < poster.data.length; i += 4) {
    if (Math.abs(poster.data[i] - poster.data[i-8]) > 35) changes++;
  }
  requireMatch(changes > 500);
  const image = ctx.getImageData(0, start, WIDTH, FOOTER);
  const footer = gray(image);
  checkLayout(image, footer);
  const date = readDate(footer);
  const count = readCount(footer, 42);
  // 右栏累计天数只检查位置与数字轮廓，不参加达标计算。
  const days = segments(footer, 422, 162, 666, 228);
  requireMatch(days.length >= 1 && days.length <= 5 && Math.abs(days[0].x - 434) < 12 &&
    days.every(b => b.bottom - b.y >= 29 && b.bottom - b.y <= 41));
  return { date, count };
}

export async function recognizeFile(file) {
  if (!file.size || file.size > 12 * 1024 * 1024 || !/^image\/(jpeg|png|webp)$/i.test(file.type)) {
    throw new CardError('请选择 12 MB 以内的 JPG、PNG 或 WebP 分享图。');
  }
  const url = URL.createObjectURL(file);
  try {
    const img = new Image();
    img.src = url;
    try { await img.decode(); }
    catch { throw new CardError('无法打开图片，请重新保存后再试。'); }
    return recognizeCard(img);
  } finally {
    URL.revokeObjectURL(url);
  }
}
