---
name: handling-errors
description: Solves unexpected failures, API timeouts, or crashes. Use when the agent encounters an error, a test fails, or when building highly resilient, fault-tolerant logic.
---

# 🛡️ Handling Errors (Self-Annealing Patterns)

This skill dictates how to react to runtime, compile-time, or logic errors during execution. Do not guess the fix; explicitly follow the debugging and recovery loops below.

## When to use this skill
- A tool execution fails with a stack trace.
- A test in the RED-GREEN-REFACTOR cycle fails unexpectedly.
- You are writing API interaction code and need to ensure fault tolerance.
- A previous code generation loop failed, and you need to recover.

## Workflow: The Repair Loop
When an error occurs, follow these steps strictly:

1. **Analyze**: Read the provided stack trace or error log completely. Do not assume the cause.
2. **Consult Architecture**: Check the corresponding SOP in `architecture/` or `findings.md` to see if a known constraint was violated (e.g., rate limit).
3. **Patch Code**: Fix the underlying script or source file.
4. **Test & Verify**: Run the command/test again to confirm the fix.
5. **Update Knowledge**: If the root cause was an undocumented constraint, update `findings.md` or the relevant `architecture/` SOP.

## Core Error Handling Implementation Patterns

When writing new code, apply these patterns as necessary:

### 1. Circuit Breaker
Use for external API calls to prevent cascading failures.
- Concept: If an API times out X times, "open" the circuit and fail fast rather than hanging the system.
- Wait a predefined timeout before "half-opening" to test if the service is back.

### 2. Error Aggregation
Use when validating large objects or running multiple independent checks.
- Concept: Instead of failing on the first error, collect all errors in an array and throw an `AggregateError` at the end.

### 3. Graceful Degradation (Fallback)
Use for non-critical systems (e.g., secondary UI data).
- Concept: Catch the error, log it, and return a safe fallback value or UI state instead of crashing the main application.

## Best Practices
- **Fail Fast**: Validate early in the function.
- **Do Not Swallow Errors**: Never use an empty catch block. Log it or re-throw.
- **Type-Safe Errors**: Distinguish between `ValidationError`, `NotFoundError`, and `ExternalServiceError`.
