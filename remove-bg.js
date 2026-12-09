import { Jimp } from 'jimp';
import path from 'path';

async function processImage() {
  const inputPath = 'C:\\Users\\Grata\\.gemini\\antigravity\\brain\\07bf8cb0-b695-4d49-91d5-4fb63e6d74f9\\dummy_portrait_1792229375460.jpg';
  const outputPath = 'c:\\PortofolioProject\\portofolio-project\\public\\dummy-portrait.png';

  console.log('Reading image:', inputPath);
  const image = await Jimp.read(inputPath);

  const width = image.bitmap.width;
  const height = image.bitmap.height;
  console.log(`Image dimensions: ${width}x${height}`);

  // Flood fill / border-aware transparency to protect any internal light reflections
  // We identify background pixels starting from corners and edges
  const isBg = new Uint8Array(width * height);
  const queue = [];

  const getIdx = (x, y) => y * width + x;

  // Check if pixel is near white/light grey
  const isWhite = (x, y) => {
    const idx = (y * width + x) * 4;
    const r = image.bitmap.data[idx];
    const g = image.bitmap.data[idx + 1];
    const b = image.bitmap.data[idx + 2];
    return r > 225 && g > 225 && b > 225;
  };

  // Seed with all edge pixels that are white
  for (let x = 0; x < width; x++) {
    if (isWhite(x, 0)) { isBg[getIdx(x, 0)] = 1; queue.push([x, 0]); }
    if (isWhite(x, height - 1)) { isBg[getIdx(x, height - 1)] = 1; queue.push([x, height - 1]); }
  }
  for (let y = 0; y < height; y++) {
    if (isWhite(0, y)) { isBg[getIdx(0, y)] = 1; queue.push([0, y]); }
    if (isWhite(width - 1, y)) { isBg[getIdx(width - 1, y)] = 1; queue.push([width - 1, y]); }
  }

  // BFS flood fill from outside
  let head = 0;
  while (head < queue.length) {
    const [cx, cy] = queue[head++];
    const neighbors = [
      [cx + 1, cy], [cx - 1, cy],
      [cx, cy + 1], [cx, cy - 1]
    ];

    for (const [nx, ny] of neighbors) {
      if (nx >= 0 && nx < width && ny >= 0 && ny < height) {
        const nIdx = getIdx(nx, ny);
        if (isBg[nIdx] === 0 && isWhite(nx, ny)) {
          isBg[nIdx] = 1;
          queue.push([nx, ny]);
        }
      }
    }
  }

  // Apply alpha transparency with soft feathering on edges
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      const bIdx = getIdx(x, y);

      if (isBg[bIdx] === 1) {
        image.bitmap.data[idx + 3] = 0; // Completely transparent
      } else {
        // Soft edge anti-aliasing if bordering background
        let bgNeighbors = 0;
        const checks = [[x+1, y], [x-1, y], [x, y+1], [x, y-1]];
        for (const [nx, ny] of checks) {
          if (nx >= 0 && nx < width && ny >= 0 && ny < height && isBg[getIdx(nx, ny)] === 1) {
            bgNeighbors++;
          }
        }
        if (bgNeighbors > 0) {
          const r = image.bitmap.data[idx];
          const g = image.bitmap.data[idx + 1];
          const b = image.bitmap.data[idx + 2];
          const brightness = (r + g + b) / 3;
          if (brightness > 210) {
            image.bitmap.data[idx + 3] = Math.max(0, Math.floor(255 - (brightness - 210) * 5.5));
          }
        }
      }
    }
  }

  console.log('Writing transparent PNG to:', outputPath);
  await image.write(outputPath);
  console.log('Done! Successfully created dummy-portrait.png');
}

processImage().catch(console.error);
