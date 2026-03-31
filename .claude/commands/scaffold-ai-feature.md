# Scaffold AI Feature

Add an AI-powered feature using Claude structured outputs or streaming conversation.

## Input Required
- **Feature name** (e.g., "content-generation", "analysis", "recommendations")
- **Output type**: structured JSON or streaming conversation
- **Output schema** fields
- **Context needed** (what data to inject into prompts)

## Files to Create

### 1. Zod Schema — `web/lib/ai/schemas/{feature}.schema.ts`
```typescript
import { z } from 'zod';

// Use .describe() for AI-readable field documentation
export const {Feature}OutputSchema = z.object({
  // Define exact output shape Claude should return
  field_name: z.string().describe('What this field represents'),
  items: z.array(z.object({
    name: z.string().describe('Specific, actionable name'),
    score: z.number().min(0).max(100).describe('Confidence score 0-100'),
  })).min(1).max(10).describe('Array bounds prevent hallucination overload'),
});

export type {Feature}Output = z.infer<typeof {Feature}OutputSchema>;
```

### 2. Prompt — `web/lib/ai/prompts/{feature}.ts`
```typescript
export const {FEATURE}_SYSTEM_PROMPT = `You are an expert {domain} assistant.

Your task: {clear single-sentence task description}.

Rules:
- Only include information explicitly supported by the input data
- Do not infer or assume beyond what is stated
- If something wasn't mentioned, mark it as unknown (not failed)
- Be conservative and accurate

Output: Respond with ONLY valid JSON matching the schema below. No markdown fences, no explanation.`;

export function build{Feature}Prompt(context: {ContextType}): string {
  return `
=== INPUT DATA ===
${JSON.stringify(context, null, 2)}

=== REQUIRED OUTPUT ===
Respond with ONLY valid JSON. No wrapping, no explanation.
  `.trim();
}
```

### 3. API Route — `web/app/api/{feature}/route.ts`

**For structured output:**
```typescript
import { generateStructuredOutput } from '@/lib/claude';
import { {Feature}OutputSchema } from '@/lib/ai/schemas/{feature}.schema';
import { {FEATURE}_SYSTEM_PROMPT, build{Feature}Prompt } from '@/lib/ai/prompts/{feature}';
import { checkRateLimit } from '@/lib/redis';

export async function POST(req: NextRequest) {
  const user = await verifyJWT(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const allowed = await checkRateLimit(user.sub, '{feature}', 20); // 20/hour
  if (!allowed) return NextResponse.json({ error: 'Rate limit exceeded' }, { status: 429 });

  // Fetch context data
  const supabase = await createServerClient();
  const context = /* fetch relevant data */;

  try {
    const result = await generateStructuredOutput(
      {Feature}OutputSchema,
      {FEATURE}_SYSTEM_PROMPT,
      build{Feature}Prompt(context),
      { maxTokens: 2048, temperature: 0 }
    );
    return NextResponse.json(result);
  } catch (error) {
    if (error instanceof z.ZodError) {
      console.error('AI output validation failed:', error.errors);
      return NextResponse.json({ error: 'AI response validation failed' }, { status: 502 });
    }
    console.error('AI error:', error);
    return NextResponse.json({ error: 'AI service unavailable' }, { status: 503 });
  }
}
```

**For streaming conversation:**
```typescript
import { streamConversationResponse } from '@/lib/claude';

export async function POST(req: NextRequest) {
  const user = await verifyJWT(req);
  if (!user) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { messages, stream: useStream } = await req.json();

  if (useStream) {
    const encoder = new TextEncoder();
    const readable = new ReadableStream({
      async start(controller) {
        for await (const chunk of streamConversationResponse(SYSTEM_PROMPT, messages)) {
          controller.enqueue(encoder.encode(`data: ${JSON.stringify({ text: chunk })}\n\n`));
        }
        controller.enqueue(encoder.encode('data: [DONE]\n\n'));
        controller.close();
      },
    });
    return new Response(readable, {
      headers: { 'Content-Type': 'text/event-stream', 'Cache-Control': 'no-cache' },
    });
  }
}
```

## Prompt Engineering Rules
1. System prompt: role + constraints + output format (keep under 500 tokens)
2. User prompt: structured sections with `=== SECTION ===` headers
3. Always include "Respond with ONLY valid JSON" instruction
4. Use `temperature: 0` for structured outputs
5. Use `.describe()` on every Zod field — Claude reads these
6. Set array bounds `.min(1).max(N)` to prevent hallucination overflow
7. Test with edge cases: empty data, missing fields, conflicting input

## Cost Optimization
- Cache results in Redis when output is deterministic for same input
- Limit conversation history to last 10 turns
- Use conditional AI calls (don't re-generate if cached result exists)
- Target input+output token budget per call

## Checklist
- [ ] Zod schema with `.describe()` on all fields
- [ ] System prompt under 500 tokens
- [ ] User prompt with structured sections
- [ ] API route with auth + rate limiting
- [ ] Error handling for ZodError, SyntaxError, API errors
- [ ] Mock fallback when ANTHROPIC_API_KEY not set
- [ ] Rate limit configured appropriately
