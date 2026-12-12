import fs from 'node:fs';
import http from 'node:http';
import os from 'node:os';
import path from 'node:path';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
export const AKAR = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..'), KELUAR = path.join(AKAR, 'keluar');
const env = path.join(AKAR, '.env');
if (fs.existsSync(env)) for (const b of fs.readFileSync(env, 'utf8').split(/\r?\n/)) { const m = b.match(/^\s*([A-Z0-9_]+)\s*=\s*(.*?)\s*$/); if (m && m[2] && !process.env[m[1]]) process.env[m[1]] = m[2].replace(/^(['"])(.*)\1$/, '$2'); }
export const berhenti = m => { console.error('RALAT: ' + m); process.exit(1); };
const JENIS = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.woff2': 'font/woff2', '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.png': 'image/png', '.webp': 'image/webp', '.svg': 'image/svg+xml', '.glb': 'model/gltf-binary' };
export async function layan(dir, port = 0) {
  const p = http.createServer((q, s) => { let u; try { u = decodeURIComponent(new URL(q.url, 'http://x').pathname); } catch { return s.writeHead(400).end(); } let f = path.resolve(dir, '.' + u); if (f !== dir && !f.startsWith(dir + path.sep)) return s.writeHead(403).end(); if (fs.existsSync(f) && fs.statSync(f).isDirectory()) f = path.join(f, 'index.html'); if (!fs.existsSync(f)) return s.writeHead(404).end(); s.writeHead(200, { 'content-type': JENIS[path.extname(f).toLowerCase()] || 'application/octet-stream' }); fs.createReadStream(f).pipe(s); });
  await new Promise(r => p.listen(port, '127.0.0.1', r)); return { port: p.address().port, tutup: () => p.close() };
}
export async function browser() {
  const br = [process.env.BROWSER_PATH, 'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', 'C:/Program Files/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge'].find(f => f && fs.existsSync(f));
  if (!br) berhenti('Chrome atau Edge tidak dijumpai. Isi BROWSER_PATH dalam .env.');
  const prof = fs.mkdtempSync(path.join(os.tmpdir(), 'ssm-')), px = spawn(br, ['--headless=new', '--remote-debugging-port=0', '--user-data-dir=' + prof, '--no-first-run', '--ignore-gpu-blocklist', 'about:blank'], { stdio: 'ignore' }), w = ms => new Promise(r => setTimeout(r, ms));
  let port; for (let i = 0; i < 80 && !port; i++) { await w(250); try { port = fs.readFileSync(path.join(prof, 'DevToolsActivePort'), 'utf8').split('\n')[0]; } catch { } } if (!port) { px.kill(); berhenti('Browser tidak dapat dimulakan.'); }
  const t = await (await fetch(`http://127.0.0.1:${port}/json/new?about:blank`, { method: 'PUT' })).json(), ws = new WebSocket(t.webSocketDebuggerUrl), P = new Map(), ralat = []; let id = 0;
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.method === 'Runtime.exceptionThrown') ralat.push(m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text); if (m.method === 'Network.responseReceived' && m.params.response.status >= 400 && !/favicon\.ico/.test(m.params.response.url)) ralat.push(m.params.response.status + ' ' + m.params.response.url); P.get(m.id)?.(m.result); P.delete(m.id); };
  await new Promise(r => ws.onopen = r); const cdp = (method, params = {}) => new Promise(r => { P.set(++id, r); ws.send(JSON.stringify({ id, method, params })); });
  await cdp('Runtime.enable'); await cdp('Page.enable'); await cdp('Network.enable');
  return { cdp, ralat, w, ev: async x => (await cdp('Runtime.evaluate', { expression: x, awaitPromise: true, returnByValue: true }))?.result?.value, tutup: async () => { try { await Promise.race([cdp('Browser.close'), w(1500)]); } catch { } try { px.kill(); } catch { } } };
}
