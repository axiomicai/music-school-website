# AI Integration Standards — Axiomic-ai Template
## Claude SDK Integration

## Core Principles

1. **Structured outputs always** — Claude returns JSON validated with Zod; never parse free text
2. **Zod schemas as contracts** — define schema before writing the prompt
3. **System prompts are immutable** — never modify system prompt per-user; only user turns are dynamic
4. **Conservative AI** — only report what is explicitly stated (no hallucination)
5. **Cost discipline** — target <$0.50/user/month
6. **Graceful degradation** — fallback when Claude unavailable (cached data, mock responses)

---

## Model & SDK Setup

```typescript
// web/lib/claude.ts
import Anthropic from '@anthropic-ai/sdk';

const anthropic = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY! });
```

**Model:** `claude-sonnet-4-6` — Best cost/quality for structured generation.

---

## Structured Output Pattern

```typescript
export async function generateStructuredOutput<T>(
  schema: z.ZodType<T>,
  systemPrompt: string,
  userPrompt: string,
  options: { maxTokens?: number; temperature?: number } = {}
): Promise<T> {
  const response = await anthropic.messages.create({
    model: 'claude-sonnet-4-6',
    max_tokens: options.maxTokens ?? 2048,
    temperature: options.temperature ?? 0,
    system: systemPrompt,
    messages: [{ role: 'user', content: userPrompt }],
  });

  const text = response.content[0].type === 'text' ? response.content[0].text : '';
  const clean = text.replace(/^```(?:json)?\n?/m, '').replace(/\n?```$/m, '').trim();
  return schema.parse(JSON.parse(clean));
}
```

---

## Streaming Conversation Pattern

```typescript
export async function* streamConversationResponse(
  systemPrompt: string,
  messages: Array<{ role: 'user' | 'assistant'; content: string }>,
  options: { maxTokens?: number } = {}
): AsyncGenerator<string> {
  const stream = await anthropic.messages.stream({
    model: 'claude-sonnet-4-6',
    max_tokens: options.maxTokens ?? 1024,
    system: systemPrompt,
    messages,
  });
  for await (const chunk of stream) {
    if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
      yield chunk.delta.text;
    }
  }
}
```

---

## Zod Schema Design

```typescript
// web/lib/ai/schemas/{feature}.schema.ts
export const OutputSchema = z.object({
  field: z.string().describe('AI-readable description of this field'),
  items: z.array(z.object({
    name: z.string().describe('Specific, actionable name'),
    score: z.number().min(0).max(100),
  })).min(1).max(10).describe('Bounded array prevents hallucination overflow'),
});
```

**Rules:**
- `.describe()` on every field
- `.min()/.max()` on arrays
- Enums for constrained values
- Schema variable: `{Name}Schema`, type: `{Name}Output`

---

## Prompt Engineering

### System Prompt (under 500 tokens)
```
You are an expert {domain} assistant.
Your task: {one sentence}.
Rules:
- Only include explicitly stated information
- Be conservative and accurate
- If not mentioned, mark as unknown
Output: Respond with ONLY valid JSON matching the schema.
```

### User Prompt (structured sections)
```
=== SECTION NAME ===
{dynamic data}

=== REQUIRED OUTPUT ===
Respond with ONLY valid JSON. No wrapping.
```

---

## Error Handling

```typescript
try {
  return await generateStructuredOutput(Schema, systemPrompt, userPrompt);
} catch (error) {
  if (error instanceof z.ZodError) { /* 502 */ }
  if (error instanceof SyntaxError) { /* 502 */ }
  /* 503 for API errors */
}
```

---

## Cost Optimization
1. Cache results in Redis for deterministic inputs
2. Limit conversation history to last 10 turns
3. Conditional AI calls (skip if cached)
4. `temperature: 0` for consistency (no retries needed)
5. Batch analysis (once per session, not per interaction)

---

## Mock Fallback
When `ANTHROPIC_API_KEY` not set, return deterministic mock output matching Zod schema. Allows development without API costs.

---

## Testing
- Unit tests: mock `generateStructuredOutput` with valid schema output
- Integration tests: real prompts with test fixtures
- Prompt regression: verify output still matches schema after prompt changes
