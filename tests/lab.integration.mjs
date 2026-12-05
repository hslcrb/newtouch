import test from "node:test";
import assert from "node:assert/strict";
import { Lab } from "../mcp/lab.mjs";

test("isolated browser fixture lifecycle", { timeout: 30000 }, async () => {
  const lab = new Lab({ headless: true });
  try {
    await assert.rejects(lab.inspect(), /Open the local QA lab first/);
    assert.deepEqual(await lab.open(), { scope: "synthetic-offline-lab", count: 0, theme: "light" });
    assert.equal((await lab.activate("increment")).count, 1);
    assert.equal((await lab.activate("toggle")).theme, "dark");
    await assert.rejects(lab.activate("unknown"), /Unknown fixture action/);
    assert.equal((await lab.inspect()).count, 1);
    assert.deepEqual(await lab.activate("reset"), { scope: "synthetic-offline-lab", count: 0, theme: "light" });
  } finally {
    await lab.close();
  }
  await assert.rejects(lab.inspect(), /Open the local QA lab first/);
});
