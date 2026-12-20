# Tooling: skills and tools in use

Skills live in Khalena's Claude install, not in this repo. This list is the agreed set. Use these. Anything else needs an audit and a yes first (rule 1 in `CLAUDE.md`).

| Skill or tool | Use it for |
|---|---|
| `superpowers:*` (brainstorming, writing-plans, executing-plans, test-driven-development) | The build workflow for any feature larger than a tweak: design, plan, build test first, review. Plans and specs go in `docs/superpowers/`. |
| `code-review:code-review` | Review of a step's diff or the whole codebase, at medium effort unless asked. |
| `skill-safety-auditor` | Before installing any skill, plugin, MCP server or package. |
| `ui-ux-pro-max` | Accessibility, touch, layout and animation rules when building or reviewing UI. |
| `design-taste-frontend` | Its hover, motion and one idea per screen rules in the design pass. Not its palette ban: the lavender palette is a deliberate exception. |
| `accessible-animation`, `60fps-animation` | Motion work (installed 2026-12-18 from iart-ai/web-animation-skills, audited clear). Ignore their CDN and GSAP advice: rule 2 bans CDN and the bundle is near budget. |
| `learning-designer` subagent (`.claude/agents/`) | Writing or reviewing questions, misconceptions, hints and feedback. Writes only to `docs/learning/`. |
| `caveman` | Khalena's terse chat mode. Code, commits and docs stay normal. |
| Browser pane (`preview_start`, `resize_window`, `javascript_exec`) | Testing the real flow at 390, 1024 and 1440 wide. |
| `khalena-obsidian-vault`, claude-mem | Notes and memory. Status and decisions go in the vault note `Projects/Insight City/Insight City` (never run code inside the vault). claude-mem keeps session memory across days. |
| `graphify` | Knowledge graph of the code (graphify-out/, local, gitignored). Query it before grepping: `graphify query`, `path`, `explain`. Kept fresh by hooks in `.claude/settings.local.json` and git hooks (`graphify hook install`). Docs are not in the graph yet (AST only). |
