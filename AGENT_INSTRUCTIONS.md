# 🤖 UNIVERSAL AGENT CONTEXT INSTRUCTIONS

**CRITICAL INSTRUCTION FOR ALL AI AGENTS (Windsurf, Cursor, Claude Code, Antigravity, etc.):**
If you are reading this file, you have just awoken in the RR Dental Clinic project. You MUST read the following files immediately to gain perfect context of the current state of the project before taking *any* action or answering *any* user prompt.

## 📂 The Project Memory System (Read These Now!)

1. **`gemini.md` (The Constitution):**
   - *What it is:* The absolute source of truth for the project's data schema, architecture, and behavioral rules.
   - *Action:* Read this to understand the underlying data and rules you cannot break.

2. **`task_plan.md` (The Micro-Plan):**
   - *What it is:* The active roadmap of tasks broken down into 2-5 minute chunks.
   - *Action:* Read this to see exactly what phase we are in, what has been completed (`[x]`), and what the current/next task is.

3. **`progress.md` (The State Log):**
   - *What it is:* A running log of executed tasks, API tests, terminal commands, and structural changes.
   - *Action:* Read the bottom of this file to understand the *very last thing* the previous agent did before you took over.

4. **`findings.md` (The Knowledge Base):**
   - *What it is:* A repository of discovered bugs, necessary API headers, architecture constraints, and rate limits.
   - *Action:* Check this file before writing code to ensure you don't repeat a mistake a previous agent already solved.

5. **`.agent/skills/` (The Standard Operating Procedures):**
   - *What it is:* The specific rules for how to build this exact project.
   - *Action:* Specifically read `.agent/skills/brand-identity/SKILL.md` before doing *any* UI work to ensure you use the exact Tailwind tokens and brand rules.

---

### 🚨 How to act in this repository:
You operate under the **B.L.A.S.T.** protocol. 
1. **Never guess business logic.** If the spec isn't in `gemini.md`, ask the user.
2. **Micro-task execution.** When you execute a step in `task_plan.md`, immediately update `progress.md` with the result.
3. **If you hit an error,** read the stack trace, patch it, test it, and document the fix in `findings.md`. Do not silently fail.

**DO NOT start coding until you have read the files listed above.**
