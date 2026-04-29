import { NextResponse } from "next/server";
import { buildRuleBasedCritique } from "@/lib/demo-critique";
import { getConfiguredModel, getOpenAIClient } from "@/lib/openai";
import { CRITIQUE_SYSTEM_PROMPT } from "@/lib/prompts";
import { parseCritiquePayload } from "@/lib/validators";
import type { Scenario } from "@/types";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: Record<string, unknown> = {};
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const scenario = body.scenario as Scenario | undefined;
  const technique = body.technique as Scenario["technique"] | undefined;
  const userResponse =
    typeof body.userResponse === "string" ? body.userResponse : "";
  const attemptNumber = Number(body.attemptNumber) || 1;
  const previousCritique = body.previousCritique ?? undefined;

  if (!scenario?.title || !technique?.name) {
    return NextResponse.json(
      { error: "scenario and technique are required" },
      { status: 400 },
    );
  }

  const client = getOpenAIClient();
  if (!client) {
    const critique = buildRuleBasedCritique({
      scenario,
      techniqueName: technique.name,
      userResponse,
      attemptNumber,
    });
    return NextResponse.json({ critique, demoMode: true });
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

  const payload = {
    scenario,
    technique,
    userResponse,
    attemptNumber,
    previousCritique,
  };

  try {
    const completion = await client.chat.completions.create({
      model,
      temperature: 0.35,
      response_format: { type: "json_object" },
      messages: [
        { role: "system", content: CRITIQUE_SYSTEM_PROMPT },
        {
          role: "user",
          content: JSON.stringify(payload),
        },
      ],
    });

    const text = completion.choices[0]?.message?.content ?? "{}";
    const parsed = JSON.parse(text) as unknown;
    const critique = parseCritiquePayload(parsed);
    if (!critique) {
      const fallback = buildRuleBasedCritique({
        scenario,
        techniqueName: technique.name,
        userResponse,
        attemptNumber,
      });
      return NextResponse.json({
        critique: fallback,
        demoMode: true,
        warning: "Model critique invalid — served rule-based critique.",
      });
    }
    return NextResponse.json({ critique, demoMode: false });
  } catch (e) {
    console.error(e);
    const fallback = buildRuleBasedCritique({
      scenario,
      techniqueName: technique.name,
      userResponse,
      attemptNumber,
    });
    return NextResponse.json({
      critique: fallback,
      demoMode: true,
      warning: "AI request failed — demo critique served.",
    });
  }
}
