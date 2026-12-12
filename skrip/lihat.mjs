import { KELUAR, layan } from './lib.mjs';
const slug = process.argv[2] || 'contoh', s = await layan(KELUAR, 4173).catch(() => layan(KELUAR)); console.log(`Buka http://127.0.0.1:${s.port}/${slug}/   (Ctrl+C untuk henti)`);
