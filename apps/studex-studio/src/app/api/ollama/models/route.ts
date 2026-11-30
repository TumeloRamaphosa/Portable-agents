import { serverEnv } from "@/lib/env";
import { demoOllamaModels } from "@/lib/demo-data";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function GET() {
  const base = serverEnv.ollamaBaseUrl;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`${base}/api/tags`, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) {
      return NextResponse.json({
        demo: true,
        models: demoOllamaModels,
        message: `Ollama unreachable (${res.status}) — demo weights shown.`,
      });
    }
    const data = (await res.json()) as {
      models?: { name: string; size?: number }[];
    };
    const models =
      data.models?.map((m) => ({
        name: m.name,
        size: m.size ? `${(m.size / 1e9).toFixed(1)} GB` : "—",
        demo: false,
      })) ?? [];
    return NextResponse.json({ demo: false, models, baseUrl: base });
  } catch {
    return NextResponse.json({
      demo: true,
      models: demoOllamaModels,
      message: `No Ollama at ${base} — demo weights shown.`,
      baseUrl: base,
    });
  }
}