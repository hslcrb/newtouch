// All interactions are confined to a synthetic, offline test document.
export const ACTIONS = Object.freeze(["increment", "toggle", "reset"]);
export function assertAction(action) {
  if (!ACTIONS.includes(action)) throw new Error("Unknown fixture action");
  return action;
}
export const FIXTURE = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><title>Newtouch QA Lab</title>
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<style>body{font:20px system-ui;background:#e1f8e7;color:#10362d;padding:48px}button{font:inherit;padding:12px;margin:8px;border:1px solid;border-radius:8px;background:#d4ff79}body[data-mode=dark]{background:#10362d;color:#e1f8e7}</style>
</head><body data-mode="light"><h1>Newtouch local QA lab</h1>
<p>This is an isolated test page. No personal tabs or external websites are connected.</p>
<p>Count: <output id="count">0</output></p>
<p>Theme: <output id="theme">light</output></p>
<button id="increment">Increment</button><button id="toggle">Toggle theme</button><button id="reset">Reset</button>
<script>let count=0, mode="light";const show=()=>{document.getElementById("count").textContent=String(count);document.getElementById("theme").textContent=mode;document.body.dataset.mode=mode};document.getElementById("increment").onclick=()=>{count++;show()};document.getElementById("toggle").onclick=()=>{mode=mode==="light"?"dark":"light";show()};document.getElementById("reset").onclick=()=>{count=0;mode="light";show()};</script>
</body></html>`;
