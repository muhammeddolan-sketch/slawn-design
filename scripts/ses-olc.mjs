// slawn-sound ölçümü: assets/slawn-ses-onizleme.html?olc=1 sayfasını başsız Chrome/Edge'de (CDP) açar,
// her dünya × olay sesini OfflineAudioContext ile çizdirir ve tepe / ortalama düzey, süre ve tiz payını
// (3 kHz üstü enerji oranı) tablo olarak yazar. Ses duyulmadan "tiz yığıldı mı, düzeyler eşit mi" sorusunu yanıtlar.
//
//   node scripts/ses-olc.mjs                 (Chrome yolu: CHROME ortam değişkeni ya da bilinen konumlar)
//   node scripts/ses-olc.mjs --json          (ham JSON)
//
// Gereksinim: Node >= 22 (global WebSocket) ve Chrome ya da Edge.
// Eşikler (uyarı): tepe > −12 ya da < −30 dBFS (hover < −44), tiz payı > %8, etkileşim sesi (notify/success/open/loaded ve uzay dışı) > 450 ms (yankı kuyruğu dahil).
import { spawn } from 'node:child_process';
import { existsSync, mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

if (typeof WebSocket === 'undefined') {
  console.error(`ses-olc: Node >= 22 gerekir (global WebSocket yok; sürüm: ${process.version}).`);
  console.error('Çözüm: Node 22+ kur ya da `npx -y node@22 scripts/ses-olc.mjs` çalıştır.');
  process.exit(2);
}

const kok = dirname(dirname(fileURLToPath(import.meta.url)));
const sayfa = pathToFileURL(join(kok, 'assets', 'slawn-ses-onizleme.html')).href + '?olc=1';
const adaylar = [
  process.env.CHROME,
  process.env.EDGE,
  process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, 'Google/Chrome/Application/chrome.exe'),
  process.env.LOCALAPPDATA && join(process.env.LOCALAPPDATA, 'Microsoft/Edge/Application/msedge.exe'),
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  'C:/Program Files/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/Applications/Microsoft Edge.app/Contents/MacOS/Microsoft Edge',
  '/usr/bin/google-chrome', '/usr/bin/chromium', '/usr/bin/chromium-browser', '/usr/bin/microsoft-edge',
].filter(Boolean);
const chrome = adaylar.find((y) => existsSync(y));
if (!chrome) { console.error('Chrome/Edge bulunamadı: CHROME ya da EDGE ortam değişkenini ver.'); process.exit(2); }

const port = 9400 + Math.floor(Math.random() * 400);
const profil = mkdtempSync(join(tmpdir(), 'ses-olc-'));
const tarayici = spawn(chrome, ['--headless=new', '--disable-gpu', `--remote-debugging-port=${port}`, `--user-data-dir=${profil}`,
  '--allow-file-access-from-files', '--autoplay-policy=no-user-gesture-required', 'about:blank'], { stdio: 'ignore' });
const bekle = (ms) => new Promise((r) => setTimeout(r, ms));
const bitir = (kod) => { tarayici.kill(); setTimeout(() => { try { rmSync(profil, { recursive: true, force: true }); } catch { /* kilitli */ } process.exit(kod); }, 500); };

try {
  let hedef;
  for (let i = 0; i < 40 && !hedef; i++) {
    await bekle(250);
    try { hedef = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page'); } catch { /* açılıyor */ }
  }
  if (!hedef) throw new Error('Chrome hata ayıklama portu açılmadı');
  const ws = new WebSocket(hedef.webSocketDebuggerUrl);
  await new Promise((r, h) => { ws.onopen = r; ws.onerror = h; });
  let n = 0; const bekleyen = new Map();
  ws.onmessage = (m) => { const v = JSON.parse(m.data); if (bekleyen.has(v.id)) { bekleyen.get(v.id)(v); bekleyen.delete(v.id); } };
  const cdp = (method, params = {}) => new Promise((r) => { const id = ++n; bekleyen.set(id, r); ws.send(JSON.stringify({ id, method, params })); });

  await cdp('Page.navigate', { url: sayfa });
  let veri = null;
  for (let i = 0; i < 240 && !veri; i++) {
    await bekle(500);
    const v = await cdp('Runtime.evaluate', { expression: "document.title.startsWith('OLCUM') ? document.title + '|' + (document.getElementById('olcum')?.textContent || '') : ''", returnByValue: true });
    const s = v.result?.result?.value || '';
    if (s.startsWith('OLCUM-HATA')) throw new Error(s);
    if (s.startsWith('OLCUM-HAZIR')) veri = JSON.parse(s.slice(s.indexOf('|') + 1));
  }
  if (!veri) throw new Error('ölçüm zaman aşımına uğradı');

  if (process.argv.includes('--json')) { console.log(JSON.stringify(veri, null, 1)); bitir(0); }
  else {
    const UZUN_SERBEST = new Set(['notify', 'success', 'open', 'loaded']);
    let uyari = 0;
    console.log('dünya      olay       tepe   ort   süre  tiz');
    for (const r of veri) {
      const notlar = [];
      const alt = r.o === 'hover' ? -44 : -30; // 'üstüne gel' bilerek kısık
      if (r.tepe > -12 || r.tepe < alt) notlar.push('düzey');
      if (r.tiz > 8) notlar.push('tiz');
      if (r.sure > 450 && !UZUN_SERBEST.has(r.o) && !r.t.startsWith('uzay')) notlar.push('uzun');
      if (notlar.length) uyari++;
      console.log(`${r.t.padEnd(10)} ${r.o.padEnd(9)} ${String(r.tepe).padStart(6)} ${String(r.ort).padStart(5)} ${String(r.sure).padStart(5)} ${String(r.tiz).padStart(4)}%${notlar.length ? '  ← ' + notlar.join(', ') : ''}`);
    }
    console.log(`\n${veri.length} ses, ${uyari} uyarı.`);
    bitir(uyari ? 1 : 0);
  }
} catch (e) {
  console.error('ses-olc:', e.message);
  bitir(2);
}
