# Test report: Obsidian Todo Automator

**Date:** 2026-12-18 · **Version:** 0.3.0 · **Claude Code:** 2.1.352

**Verdict:** Ready for the plugin directory · 38 passed · 0 to review · 0 failed

All checks run automatically against this repository. The install test adds this repository as a Claude Code marketplace and installs from it, in an isolated configuration; the package tests unzip `dist/` and load exactly what you download.

| Area | Check | Result | Detail |
|---|---|---|---|
| Validator | Plugin passes `claude plugin validate --profile directory` (plugin directory submission rules) | ✅ Pass | no errors, no blocking findings |
| Validator | Plugin passes `--strict` (warnings count as errors) | ✅ Pass | passed |
| Validator | Repository marketplace.json passes `--strict` | ✅ Pass | passed |
| Validator | README has the one-step Claude Code install line | ✅ Pass | present |
| Directory | Plugin folder holds only instructions, text and images (no scripts, programs or other restricted files) | ✅ Pass | 10 files: .md, .json, LICENSE, .png |
| Directory | No hooks, MCP/LSP servers, monitors, settings or inline shell (Verified-only features) | ✅ Pass | none |
| Manifest | plugin.json: name, version, description, author, license, homepage, repository | ✅ Pass | obsidian-todo-automator 0.3.0 · MIT |
| Manifest | marketplace.json lists the plugin with the same version | ✅ Pass | source ./src |
| Skills | `annual-review`: skill-creator validator (frontmatter, name, description) | ✅ Pass | Skill is valid! |
| Skills | `annual-review`: every bundled file it names exists | ✅ Pass | none named |
| Skills | `daily-review`: skill-creator validator (frontmatter, name, description) | ✅ Pass | Skill is valid! |
| Skills | `daily-review`: every bundled file it names exists | ✅ Pass | references/tasks-plugin-format.md |
| Skills | `monthly-review`: skill-creator validator (frontmatter, name, description) | ✅ Pass | Skill is valid! |
| Skills | `monthly-review`: every bundled file it names exists | ✅ Pass | none named |
| Skills | `open-dashboard`: skill-creator validator (frontmatter, name, description) | ✅ Pass | Skill is valid! |
| Skills | `open-dashboard`: every bundled file it names exists | ✅ Pass | none named |
| Skills | `weekly-review`: skill-creator validator (frontmatter, name, description) | ✅ Pass | Skill is valid! |
| Skills | `weekly-review`: every bundled file it names exists | ✅ Pass | none named |
| Install | Claude Code: `marketplace add` this repo, then `plugin install` succeeds and every skill loads | ✅ Pass | 5 skill(s), always-on cost ~562 tok |
| Install | No hooks or servers loaded (instructions only) | ✅ Pass | Hooks (0), MCP servers (0) |
| Package | `dist/obsidian-todo-automator.plugin` opens, every CRC checks | ✅ Pass | 10 files, 54 KB |
| Package | Package matches the repository's plugin files byte for byte | ✅ Pass | identical (SHA-256) |
| Package | The downloaded package loads in Claude Code | ✅ Pass | 5 skill(s) |
| Package | The downloaded package passes the directory profile | ✅ Pass | passed |
| Behaviour | Optional extras/ hook: Read inside a vault → asks | ✅ Pass | as expected |
| Behaviour | Optional extras/ hook: Write inside a vault → asks | ✅ Pass | as expected |
| Behaviour | Optional extras/ hook: Glob from a vault folder → asks | ✅ Pass | as expected |
| Behaviour | Optional extras/ hook: OneDrive file → asks | ✅ Pass | as expected |
| Behaviour | Optional extras/ hook: File named vault-guard.js outside a vault → no prompt | ✅ Pass | as expected |
| Behaviour | Optional extras/ hook: Folder named obsidian-… that isn't a vault → no prompt | ✅ Pass | as expected |
| Behaviour | Optional extras/ hook: Malformed input → never blocks | ✅ Pass | as expected |
| Privacy | No personal data in any published file (salary, contact details, personal stats, private paths, employer history) | ✅ Pass | clean |
| Privacy | No personal data inside `obsidian-todo-automator.plugin` | ✅ Pass | clean |
| Assets | assets/icon.png is a 512×512 PNG (icon.svg alongside) | ✅ Pass | 512×512 |
| Docs | Every relative link and image in README.md resolves | ✅ Pass | 3 links |
| Docs | Every download link in README.md points to a file in this repo | ✅ Pass | 1 download links |
| Docs | docs/documentation.html is complete (benefits, install, requirements, privacy) and its icon resolves | ✅ Pass | 7 benefits |
| Docs | README.md and LICENSE present in the plugin root (directory requirement) | ✅ Pass |  |

## Not covered here

- A live end-to-end run needs your own accounts and folders (Gmail, an Obsidian vault, job sites). Try one real request after installing.
- The plugin directory runs its own safety scan and policy review when you submit.
