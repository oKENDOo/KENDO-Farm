import { spawn } from "node:child_process";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

process.env.CYPRESS_CACHE_FOLDER ??= resolve(process.cwd(), ".cache", "cypress");

const cypressBin = fileURLToPath(new URL("../node_modules/cypress/bin/cypress", import.meta.url));
const child = spawn(process.execPath, [cypressBin, ...process.argv.slice(2)], {
  env: process.env,
  stdio: "inherit",
});

child.on("error", (error) => {
  console.error("Could not start Cypress:", error.message);
  process.exitCode = 1;
});

child.on("exit", (code, signal) => {
  process.exitCode = code ?? (signal ? 1 : 0);
});
