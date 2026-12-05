import { spawnSync } from "node:child_process";
import { fileURLToPath } from "node:url";
import { join } from "node:path";
const root = fileURLToPath(new URL("../", import.meta.url));
const [major, minor] = process.versions.node.split(".").map(Number);
if (major < 20 || (major === 20 && minor < 9)) {
  console.error("Newtouch requires Node.js 20.9 or newer.");
  process.exit(1);
}
function run(command, args, shell = false) {
  const result = spawnSync(command, args, { cwd: root, stdio: "inherit", shell });
  if (result.error) throw result.error;
  if (result.status !== 0) throw new Error(command + " failed: " + result.status);
}
run(process.platform === "win32" ? "npm.cmd" : "npm", ["install"], process.platform === "win32");
run(process.execPath, [join(root, "node_modules", "playwright", "cli.js"), "install", "chromium"]);
console.log("Newtouch installed. Run npm run mcp or npm run dev.");
