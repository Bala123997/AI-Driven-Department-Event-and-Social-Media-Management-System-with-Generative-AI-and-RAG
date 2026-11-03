#!/usr/bin/env node
/**
 * Starts both the Vite dev server and API server simultaneously
 * Usage: npm run start-all
 */

import { spawn } from "child_process";
import path from "path";
import { fileURLToPath } from "url";
import http from "http";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

console.log("🚀 Starting CSE Social Platform...\n");

function isChromaRunning() {
  return new Promise((resolve) => {
    const request = http.get("http://127.0.0.1:8000/api/v2/heartbeat", { timeout: 1500 }, (response) => {
      response.resume();
      resolve(response.statusCode >= 200 && response.statusCode < 300);
    });
    request.on("timeout", () => request.destroy());
    request.on("error", () => resolve(false));
  });
}

if (process.platform === "win32") {
  isChromaRunning().then((running) => {
    if (running) {
      console.log("📚 ChromaDB is already running.");
      return;
    }
    console.log("📚 Starting ChromaDB...");
    const chromaProcess = spawn("powershell.exe", [
      "-NoProfile",
      "-ExecutionPolicy",
      "Bypass",
      "-File",
      path.join(__dirname, "start-chroma.ps1"),
    ], {
      cwd: __dirname,
      stdio: "inherit",
      shell: false,
      detached: true,
    });
    chromaProcess.unref();
    chromaProcess.on("error", (error) => console.warn("Could not start ChromaDB:", error.message));
  });
}

// Start API server
console.log("📡 Starting API server...");
const apiProcess = spawn("node", ["api/server.js"], {
  cwd: __dirname,
  stdio: "inherit",
  shell: true,
});

// Start dev server
setTimeout(() => {
  console.log("\n🎨 Starting Vite dev server...");
  const devProcess = spawn("npm", ["run", "dev"], {
    cwd: __dirname,
    stdio: "inherit",
    shell: true,
  });

  devProcess.on("error", (err) => {
    console.error("❌ Dev server error:", err);
    process.exit(1);
  });
}, 2000);

apiProcess.on("error", (err) => {
  console.error("❌ API server error:", err);
  process.exit(1);
});

process.on("SIGINT", () => {
  console.log("\n🛑 Shutting down servers...");
  apiProcess.kill();
  process.exit(0);
});
