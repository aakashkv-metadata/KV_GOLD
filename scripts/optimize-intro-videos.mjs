import fs from 'fs';
import path from 'path';

function optimizeMp4(filePath, delta, mdatOffset) {
  const backupPath = filePath.replace('.mp4', '.original.mp4');
  if (!fs.existsSync(backupPath)) {
    fs.copyFileSync(filePath, backupPath);
    console.log(`Backed up original to ${backupPath}`);
  }

  const fd = fs.openSync(backupPath, 'r');
  const stat = fs.fstatSync(fd);

  // Read header up to mdatOffset - delta
  const headerLen = mdatOffset - delta;
  const header = Buffer.alloc(headerLen);
  fs.readSync(fd, header, 0, headerLen, 0);

  // Find all stco boxes in header
  let count = 0;
  for (let i = 0; i < headerLen - 8; i++) {
    if (header.toString('ascii', i, i + 4) === 'stco') {
      const boxLen = header.readUInt32BE(i - 4);
      const entryCount = header.readUInt32BE(i + 8);
      console.log(`Found stco at ${i}, len: ${boxLen}, entries: ${entryCount}`);
      for (let e = 0; e < entryCount; e++) {
        const offPos = i + 12 + e * 4;
        const oldOff = header.readUInt32BE(offPos);
        header.writeUInt32BE(oldOff - delta, offPos);
      }
      count++;
    }
  }
  console.log(`Adjusted ${count} stco boxes in ${filePath}`);

  const tempDst = filePath + '.tmp';
  const outFd = fs.openSync(tempDst, 'w');
  fs.writeSync(outFd, header, 0, header.length);

  // Stream mdat
  const mdatLen = stat.size - mdatOffset;
  const chunkSize = 1024 * 1024;
  const buf = Buffer.alloc(chunkSize);
  let copied = 0;
  while (copied < mdatLen) {
    const toRead = Math.min(chunkSize, mdatLen - copied);
    fs.readSync(fd, buf, 0, toRead, mdatOffset + copied);
    fs.writeSync(outFd, buf, 0, toRead);
    copied += toRead;
  }
  fs.closeSync(outFd);
  fs.closeSync(fd);

  fs.copyFileSync(tempDst, filePath);
  fs.unlinkSync(tempDst);

  console.log(`Successfully optimized ${filePath}`);
  console.log(`Before: ${(stat.size / 1024 / 1024).toFixed(2)} MB -> After: ${(fs.statSync(filePath).size / 1024 / 1024).toFixed(2)} MB\n`);
}

// 1. Desktop video
optimizeMp4('public/videos/Gold_coin_brand_introduction_video_53e51ce1.mp4', 993841, 1014141);

// 2. Mobile video
optimizeMp4('public/videos/Gold_coin_brand_video_intro_f8997365.mp4', 993881, 1014141);
