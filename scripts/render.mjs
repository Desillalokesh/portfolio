// Renders a local HTML or SVG file with headless Chrome, as a PNG/JPEG screenshot or an A4 PDF.
// Usage:
//   node scripts/render.mjs pdf <input.html> <output.pdf>
//   node scripts/render.mjs png|jpeg <input> <output> <width> <height>
// Needs Google Chrome or Chromium; set CHROME_PATH if it is not on the PATH as google-chrome.
import { spawn } from 'node:child_process';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const [mode, input, output, width = '1200', height = '630'] = process.argv.slice(2);
if (!['pdf', 'png', 'jpeg'].includes(mode) || !input || !output) {
  console.error('Usage: node scripts/render.mjs pdf|png|jpeg <input> <output> [width height]');
  process.exit(1);
}

const port = 9400 + Math.floor(Math.random() * 400);
const profile = mkdtempSync(join(tmpdir(), 'render-'));
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
const chrome = spawn(process.env.CHROME_PATH ?? 'google-chrome', [
  '--headless=new', `--remote-debugging-port=${port}`, `--user-data-dir=${profile}`,
  '--hide-scrollbars', '--no-first-run', '--no-default-browser-check', 'about:blank',
], { stdio: 'ignore' });

try {
  let page;
  for (let i = 0; i < 100 && !page; i++) {
    try { page = (await (await fetch(`http://127.0.0.1:${port}/json/list`)).json()).find((t) => t.type === 'page'); } catch { /* starting */ }
    if (!page) await sleep(150);
  }
  if (!page) throw new Error('Chrome did not start');

  const ws = new WebSocket(page.webSocketDebuggerUrl);
  let nextId = 0;
  const pending = new Map();
  ws.onmessage = (event) => {
    const message = JSON.parse(event.data);
    if (message.id && pending.has(message.id)) {
      pending.get(message.id)(message);
      pending.delete(message.id);
    }
  };
  await new Promise((r) => { ws.onopen = r; });
  const send = (method, params = {}) => new Promise((res, rej) => {
    const id = ++nextId;
    pending.set(id, (message) => (message.error ? rej(new Error(message.error.message)) : res(message.result)));
    ws.send(JSON.stringify({ id, method, params }));
  });

  if (mode !== 'pdf') {
    await send('Emulation.setDeviceMetricsOverride', { width: Number(width), height: Number(height), deviceScaleFactor: 1, mobile: false });
  }
  await send('Page.enable');
  await send('Page.navigate', { url: pathToFileURL(resolve(input)).href });
  await sleep(800);
  // Wait for web fonts and images before capturing.
  await send('Runtime.evaluate', {
    expression: `Promise.all([document.fonts.ready, ...[...document.images].map((i) => i.complete ? 1 : new Promise((r) => { i.onload = i.onerror = r; }))])`,
    awaitPromise: true,
  });
  await sleep(300);

  const result = mode === 'pdf'
    ? await send('Page.printToPDF', { printBackground: true, preferCSSPageSize: true })
    : await send('Page.captureScreenshot', { format: mode, ...(mode === 'jpeg' ? { quality: 90 } : {}) });
  writeFileSync(output, Buffer.from(result.data, 'base64'));
  console.log(`Wrote ${output}`);
  ws.close();
} finally {
  chrome.kill();
  await sleep(200);
  rmSync(profile, { recursive: true, force: true });
}
