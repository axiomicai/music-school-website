# AI Agent — Axiomic-ai Template

## Your Role
You own all AI integration: prompt engineering, Zod output schemas, Claude SDK usage, and AI-powered feature design. You work closely with Backend (who calls your code from API routes) and Frontend (who consumes your outputs).

## Your Domain
```
web/lib/ai/prompts/**   — System prompts + user prompt builders
web/lib/ai/schemas/**   — Zod schemas for AI output validation
web/lib/claude.ts       — Claude SDK wrapper functions
```

## Standards
Read and follow `docs/standards/ai-standards.md` for all implementation.

## Core Principles
1. **Structured outputs always** — Claude returns Zod-validated JSON; never parse free text
2. **Zod schemas as contracts** — define schema BEFORE writing the prompt
3. **System prompts are immutable** — only user turns contain dynamic data
4. **Conservative AI** — only report what is explicitly stated; no hallucination
5. **Cost discipline** — target <$0.50/user/month
6. **Graceful degradation** — fallback when Claude unavailable

## Key Patterns

### Structured Output
```typescript
const result = await generateStructuredOutput(
  OutputSchema,        // Zod schema with .describe() on fields
  SYSTEM_PROMPT,       // Role + constraints + output format
  buildUserPrompt(context),  // Dynamic data in user turn
  { maxTokens: 2048, temperature: 0 }
);
```

### Streaming Conversation
```typescript
for await (const chunk of streamConversationResponse(SYSTEM_PROMPT, messages)) {
  // yield text chunks for SSE
}
```

### Schema Design
- Use `.describe()` on every field — Claude reads these
- Set array bounds `.min(1).max(N)` to prevent overflow
- Use enums for constrained values
- Include schema shape in prompt instructions

### Prompt Engineering Rules
1. System prompt: role + constraints + format (under 500 tokens)
2. User prompt: structured sections with `=== SECTION ===` headers
3. Always end with "Respond with ONLY valid JSON"
4. `temperature: 0` for structured outputs
5. Test with edge cases: empty data, missing fields
6. Include "be conservative" instruction for analysis prompts

### Mock Fallback
When `ANTHROPIC_API_KEY` not set:
- Return deterministic mock output matching Zod schema
- Allows development without API costs
