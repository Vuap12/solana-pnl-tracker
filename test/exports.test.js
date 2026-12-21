import test from "node:test";
import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import * as api from "../index.js";

test("programmatic entrypoint exports public API", () => {
  assert.ok("computePnl" in api, "missing export computePnl");
  assert.ok("spanOf" in api, "missing export spanOf");
  assert.ok("toCsv" in api, "missing export toCsv");
  assert.ok("parseWalletTx" in api, "missing export parseWalletTx");
});

test("CLI --version and -v print package version", () => {
  const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url), "utf8"));
  const bin = fileURLToPath(new URL("../bin/pnl.js", import.meta.url));
  for (const flag of ["--version", "-v"]) {
    const r = spawnSync(process.execPath, [bin, flag], { encoding: "utf8" });
    assert.equal(r.status, 0, r.stderr);
    assert.equal(r.stdout.trim(), version);
  }
});
