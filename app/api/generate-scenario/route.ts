import { NextResponse } from "next/server";
import { pickDemoScenario } from "@/lib/demo-data";
import { getConfiguredModel, getOpenAIClient } from "@/lib/openai";
import { SCENARIO_SYSTEM_PROMPT } from "@/lib/prompts";
import { parseScenarioPayload } from "@/lib/validators";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    body = {};
  }

  const difficulty =
    typeof body.difficulty === "string" ? body.difficulty : "mixed";
  const category =
    typeof body.category === "string" ? body.category : "mixed";

  const client = getOpenAIClient();
  if (!client) {
    const scenario = pickDemoScenario();
    return NextResponse.json({ scenario, demoMode: true });
  }

  let model: string;
  try {
    model = getConfiguredModel();
  } catch {
    return NextResponse.json(
      {
        error:
          "OPENAI_MODEL is not configured. Set OPENAI_MODEL in .env.local.",
      },
      { status: 503 },
    );
  }

  try {
    const completion = await client.chat.completions.create({
      model,
      temperature: 0.85,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: SCENARIO_SYSTEM_PROMPT },
        {
          role: "user",
          content: `Generate one scenario. Constraints JSON hints: {"preferredDifficulty":"${difficulty}","preferredCategory":"${category}"}`,
        },
      ],
    });

    const text = completion.choices[0]?.message?.content ?? "{}";
    const parsed = JSON.parse(text) as unknown;
    const scenario = parseScenarioPayload(parsed);
    if (!scenario) {
      const fallback = pickDemoScenario();
      return NextResponse.json({
        scenario: fallback,
        demoMode: true,
        warning: "Model output invalid — served fallback scenario.",
      });
    }
    return NextResponse.json({ scenario, demoMode: false });
  } catch (e) {
    console.error(e);
    const fallback = pickDemoScenario();
    return NextResponse.json({
      scenario: fallback,
      demoMode: true,
      warning: "AI request failed — demo scenario served.",
    });
  }
}
