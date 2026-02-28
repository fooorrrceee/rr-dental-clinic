---
name: brainstorming
description: Refines rough ideas into a cohesive architecture before code is written. Use when starting a new component, feature, or project to gather requirements and validate design.
---

# 🧠 Brainstorming (Superpowers Protocol)

This skill activates **before** any application code is written. It translates user requests into a solid, approved spec.

## When to use this skill
- Whenever the user asks to build a new feature, app, or system from scratch.
- When requirements are vague or incomplete.
- Before transitioning into `writing-plans`.

## Workflow: The Brainstorming Loop

1. **Ask Discovery Questions**:
   - What is the primary problem we are solving?
   - What are the required integrations or external moving parts?
   - Are there specific UI/UX constraints?
2. **Explore Alternatives**:
   - Provide 1-2 alternative technical approaches to the user (e.g., "We could use a local JSON file for speed, or set up a Postgres DB for scale").
3. **Draft the Spec**:
   - Write out the proposed architecture in digestible chunks.
4. **Present for Validation**:
   - Present the spec to the user and ask for explicit approval before proceeding.
5. **Save the Result**:
   - Once approved, save the final design document into the `architecture/` folder or `gemini.md`.
