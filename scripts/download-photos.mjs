// Downloads all original website photos from the CDN into src/assets/photos/
// Run once with: npm run download-photos (pass --force to re-download existing files)

import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '../src/assets/photos');
const FORCE = process.argv.includes('--force');

const GETTY = 'https://img1.wsimg.com/isteam/getty';
const IP = 'https://img1.wsimg.com/isteam/ip/998de974-6c47-43ea-ba53-2432e8340766';

const PHOTOS_TO_FETCH = [
  {
    file: 'logo.jpg',
    urls: [`${IP}/WhatsApp%20Image%202025-10-05%20at%209.20.22%20AM.jpeg/:/rs=h:108,cg:true,m/qt=q:95`],
  },
  {
    file: 'hero.jpg',
    urls: [`${GETTY}/2096480418/:/rs=w:1350`, `${GETTY}/2096480418`],
  },
  {
    file: 'why-choose.png',
    urls: [
      `${IP}/blob-d6a31a2.png/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:900,m`,
      `${IP}/blob-d6a31a2.png`,
    ],
  },
  {
    file: 'about.jpg',
    urls: [
      `${GETTY}/1455980269/:/cr=t:6.09%25,l:0%25,w:100%25,h:75%25/rs=w:1200,h:600,cg:true`,
      `${GETTY}/1455980269`,
    ],
  },
  {
    file: 'service-1-general-dentistry.jpg',
    urls: [
      `${GETTY}/1512061804/:/cr=t:12.52%25,l:0%25,w:100%25,h:74.96%25/rs=w:1164,h:582,cg:true`,
      `${GETTY}/1512061804`,
    ],
  },
  {
    file: 'service-2-orthodontics.jpg',
    urls: [
      `${GETTY}/1129200700/:/cr=t:13.39%25,l:0%25,w:100%25,h:73.23%25/rs=w:776,h:388,cg:true`,
      `${GETTY}/1129200700`,
    ],
  },
  {
    file: 'service-3-dental-implants.jpg',
    urls: [
      `${GETTY}/2163954768/:/cr=t:12.52%25,l:0%25,w:100%25,h:74.96%25/rs=w:776,h:388,cg:true`,
      `${GETTY}/2163954768`,
    ],
  },
  {
    file: 'service-4-sedation-dentistry.jpg',
    urls: [
      `${GETTY}/1030913578/:/cr=t:12.26%25,l:0%25,w:100%25,h:75.48%25/rs=w:776,h:388,cg:true`,
      `${GETTY}/1030913578`,
    ],
  },
  {
    file: 'service-5-tooth-extractions.jpg',
    urls: [
      `${GETTY}/187963930/:/cr=t:23.44%25,l:0%25,w:100%25,h:53.11%25/rs=w:1164,h:582,cg:true`,
      `${GETTY}/187963930`,
    ],
  },
  {
    file: 'service-6-mobile-outreach.jpg',
    urls: [
      `${IP}/WhatsApp%20Image%202025-10-05%20at%2011.35.41%20PM.jpeg/:/cr=t:33.28%25,l:0%25,w:100%25,h:23.02%25/rs=w:1164,h:582,cg:true`,
      `${IP}/WhatsApp%20Image%202025-10-05%20at%2011.35.41%20PM.jpeg`,
    ],
  },
  {
    file: 'fun-zone-extra-1.png',
    urls: [
      `${IP}/Picsart_25-10-11_22-09-57-912.png/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:1200`,
      `${IP}/Picsart_25-10-11_22-09-57-912.png`,
    ],
  },
  {
    file: 'fun-zone-extra-2.jpg',
    urls: [
      `${IP}/Picsart_25-10-11_22-10-17-499.jpg/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:1200`,
      `${IP}/Picsart_25-10-11_22-10-17-499.jpg`,
    ],
  },
  {
    file: 'fun-zone-extra-3.jpg',
    urls: [
      `${IP}/Picsart_25-10-11_22-10-31-882.jpg/:/cr=t:0%25,l:0%25,w:100%25,h:100%25/rs=w:1200`,
      `${IP}/Picsart_25-10-11_22-10-31-882.jpg`,
    ],
  },
  {
    file: 'fun-zone-extra-4.jpg',
    urls: [`${IP}/Picsart_25-10-11_22-11-09-811.jpg/:/rs=w:1209`, `${IP}/Picsart_25-10-11_22-11-09-811.jpg`],
  },
  {
    file: 'fun-zone-extra-5.jpg',
    urls: [`${IP}/Picsart_25-10-11_22-11-16-570.jpg/:/rs=w:1209`, `${IP}/Picsart_25-10-11_22-11-16-570.jpg`],
  },
];

async function downloadFirstWorking(urls) {
  let lastErr;
  for (const url of urls) {
    try {
      const res = await fetch(url, {
        headers: { 'User-Agent': 'Mozilla/5.0' },
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      const buf = Buffer.from(await res.arrayBuffer());
      if (buf.length < 100) throw new Error('Empty response');
      return buf;
    } catch (err) {
      lastErr = err;
    }
  }
  throw lastErr;
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  console.log(`Downloading website photos into ${OUT_DIR} ...\n`);

  let saved = 0;
  for (let i = 0; i < PHOTOS_TO_FETCH.length; i++) {
    const { file, urls } = PHOTOS_TO_FETCH[i];
    const dest = path.join(OUT_DIR, file);
    const prefix = `[${i + 1}/${PHOTOS_TO_FETCH.length}]`;

    if (!FORCE) {
      try {
        await fs.access(dest);
        console.log(`${prefix} Exists (skipped): ${file}`);
        saved++;
        continue;
      } catch {
        // file does not exist yet, proceed to download
      }
    }

    try {
      const buffer = await downloadFirstWorking(urls);
      await fs.writeFile(dest, buffer);
      saved++;
      console.log(`${prefix} Saved: ${file} (${Math.round(buffer.length / 1024)} KB)`);
    } catch (err) {
      console.error(`${prefix} Failed: ${file} -> ${err.message}`);
    }
  }

  console.log(`\nDone! ${saved}/${PHOTOS_TO_FETCH.length} photos ready in src/assets/photos/`);
}

main();
