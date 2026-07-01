// Full-page screenshot helper for the design audit (not part of the site).
// Usage: node mpshot.mjs <url> <outfile> [width] [height]
import { execFile } from "node:child_process";
import { writeFileSync } from "node:fs";

const CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome";
const [url, outfile, widthArg, heightArg] = process.argv.slice(2);
const width = Number(widthArg || 1440);
const height = Number(heightArg || 940);
const port = 9333 + Math.floor(Math.random() * 200);

const chrome = execFile(CHROME, [
  "--headless=new",
  "--disable-gpu",
  "--hide-scrollbars",
  "--disable-smooth-scrolling",
  `--remote-debugging-port=${port}`,
  `--window-size=${width},${height}`,
  "--user-data-dir=/tmp/mpshot-profile-" + port,
  "about:blank",
]);

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function getWsUrl() {
  for (let i = 0; i < 40; i++) {
    try {
      const res = await fetch(`http://127.0.0.1:${port}/json/list`);
      const tabs = await res.json();
      const page = tabs.find((t) => t.type === "page");
      if (page) return page.webSocketDebuggerUrl;
    } catch {}
    await sleep(250);
  }
  throw new Error("Chrome DevTools endpoint never came up");
}

let msgId = 0;
const pending = new Map();
let ws;

function send(method, params = {}) {
  return new Promise((resolve, reject) => {
    const id = ++msgId;
    pending.set(id, { resolve, reject });
    ws.send(JSON.stringify({ id, method, params }));
  });
}

setTimeout(() => {
  console.error("TIMEOUT: giving up");
  try { chrome.kill(); } catch {}
  process.exit(2);
}, 60000);

const log = (m) => console.error(`[mpshot] ${m}`);

const wsUrl = await getWsUrl();
log(`ws: ${wsUrl}`);
ws = new WebSocket(wsUrl);
await new Promise((r) => (ws.onopen = r));
ws.onerror = (e) => log(`ws error: ${e.message || e}`);
ws.onclose = () => log("ws closed");
log("connected");

const loadFired = new Promise((resolve) => {
  ws.onmessage = (event) => {
    const msg = JSON.parse(event.data);
    if (msg.id && pending.has(msg.id)) {
      const { resolve: res, reject: rej } = pending.get(msg.id);
      pending.delete(msg.id);
      msg.error ? rej(new Error(msg.error.message)) : res(msg.result);
    } else if (msg.method === "Page.loadEventFired") {
      resolve();
    }
  };
});

await send("Page.enable");
await send("Runtime.enable");
await send("Emulation.setDeviceMetricsOverride", {
  width, height, deviceScaleFactor: 1, mobile: width < 700,
});
log("navigating");
await send("Page.navigate", { url });
await Promise.race([loadFired, sleep(8000)]);
log("loaded");
// Skip loader, then walk the page so IntersectionObserver reveals fire.
await send("Runtime.evaluate", {
  expression: `(async () => {
    const sleep = (ms) => new Promise((r) => setTimeout(r, ms));
    await sleep(1600);
    const total = document.documentElement.scrollHeight;
    for (let y = 0; y <= total; y += ${Math.floor(height * 0.7)}) {
      window.scrollTo({ top: y, behavior: "instant" });
      await sleep(140);
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    await sleep(700);
    return true;
  })()`,
  awaitPromise: true,
});
const { result } = await send("Runtime.evaluate", {
  expression: "document.documentElement.scrollHeight",
  returnByValue: true,
});
const fullHeight = Math.min(result.value, 16000);
log(`scrolled; height=${fullHeight}`);
await sleep(400);
// Clip + captureBeyondViewport keeps svh units at the real viewport height.
const shot = await send("Page.captureScreenshot", {
  format: "jpeg",
  quality: 72,
  captureBeyondViewport: true,
  clip: { x: 0, y: 0, width, height: fullHeight, scale: 1 },
});
writeFileSync(outfile, Buffer.from(shot.data, "base64"));
ws.close();
chrome.kill();
console.log(`saved ${outfile} (${width}x${fullHeight})`);
process.exit(0);
