#!/usr/bin/env node
// PreToolUse hook for obsidian-todo-automator.
// Asks the user before Claude reads or writes inside an Obsidian vault
// (any folder with a .obsidian directory above the target) or a cloud-storage
// folder (Google Drive, OneDrive, iCloud Drive, Dropbox). Everything else passes
// through with no opinion, so normal work is never interrupted.
const fs = require("fs");
const path = require("path");

const CLOUD = [/^google ?drive$/i, /^my drive$/i, /^onedrive( - .*)?$/i,
               /^icloud ?drive$/i, /^mobile documents$/i, /^dropbox( \(.*\))?$/i];

function inVault(p) {
  let dir = path.resolve(p);
  try { if (!fs.statSync(dir).isDirectory()) dir = path.dirname(dir); }
  catch { dir = path.dirname(dir); } // new file: start from its folder
  for (let i = 0; i < 40; i++) {
    try { if (fs.statSync(path.join(dir, ".obsidian")).isDirectory()) return dir; } catch {}
    const up = path.dirname(dir);
    if (up === dir) break;
    dir = up;
  }
  return null;
}

function inCloud(p) {
  return path.resolve(p).split(/[\\/]+/).some((seg) => CLOUD.some((re) => re.test(seg)));
}

function decide(input) {
  const tool = input.tool_name || "";
  const ti = input.tool_input || {};
  let target = ti.file_path || ti.notebook_path || ti.path || "";
  if (!target && ti.pattern) target = input.cwd || "";        // Glob/Grep without a path search cwd
  if (!target) return null;
  if (!path.isAbsolute(target) && input.cwd) target = path.join(input.cwd, target);
  const vault = inVault(target);
  if (!vault && !inCloud(target)) return null;
  const action = /^(Write|Edit|MultiEdit|NotebookEdit)$/.test(tool) ? "write to" : "read from";
  const where = vault ? `your Obsidian vault (${vault})` : "cloud storage";
  return {
    hookSpecificOutput: {
      hookEventName: "PreToolUse",
      permissionDecision: "ask",
      permissionDecisionReason: `This will ${action} ${target} in ${where}. Allow?`,
    },
  };
}

if (require.main === module) {
  let raw = "";
  process.stdin.on("data", (c) => (raw += c));
  process.stdin.on("end", () => {
    let input;
    try { input = JSON.parse(raw || "{}"); } catch { process.exit(0); }
    const out = decide(input);
    if (out) process.stdout.write(JSON.stringify(out));
    process.exit(0);
  });
}
module.exports = { decide };
