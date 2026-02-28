---
name: writing-plans
description: Breaks an approved design down into atomic, executable steps. Use after brainstorming is complete or when preparing to execute a complex refactor or build.
---

# 📝 Writing Plans (Superpowers Protocol)

This skill activates immediately **after** a design is approved. It sets up the execution phase.

## When to use this skill
- A design has just been approved by the user.
- You need to structure a complex task so subagents or execution loops can follow it deterministically.
- Preparing the `task_plan.md` file.

## Workflow: The Breakdown Process

1. **Review Approved Design**:
   - Read the approved spec from `gemini.md` or the `architecture/` folder.
2. **Chunk the Work**:
   - Break the implementation down into "bite-sized" tasks. 
   - *Constraint*: Each task should take no more than 2-5 minutes of agent execution to complete (e.g., "Create button component", not "Build entire checkout flow").
3. **Define Task Attributes**:
   - For every single chunk, explicitly define:
     - Exact absolute file paths to be created/modified.
     - The intended logic/code changes.
     - The verification step (how will we test this chunk specifically?).
4. **Generate Checklist**:
   - Output these chunks as a strict markdown checklist into `task_plan.md`.
5. **Handoff**:
   - Transition to execution via subagent-driven-development or the standard tool execution loop.
