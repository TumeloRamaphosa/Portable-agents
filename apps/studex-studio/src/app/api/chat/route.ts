import { isAgentChatLive, serverEnv } from "@/lib/env";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type ChatBody = {
  messages?: { role: string; content: string }[];
};

function demoReply(userText: string): string {
  return (
    `[Demo agent] Received: “${userText.slice(0, 200)}”. ` +
    "Configure ANTHROPIC_API_KEY or AGENT_CHAT_URL in .env for live Claude / gateway responses."
  );
}

export async function POST(request: Request) {
  let body: ChatBody;
  try {
    body = (await request.json()) as ChatBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON body" }, { status: 400 });
  }

  const messages = body.messages ?? [];
  const lastUser = [...messages].reverse().find((m) => m.role === "user");
  const userText = lastUser?.content?.trim() ?? "";

  if (!userText) {
    return NextResponse.json({ error: "No user message" }, { status: 400 });
  }

  if (serverEnv.agentChatUrl) {
    try {
      const res = await fetch(serverEnv.agentChatUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages }),
      });
      if (res.ok) {
        const data = await res.json();
        return NextResponse.json({
          demo: false,
          message:
            (data as { content?: string; message?: string }).content ??
            (data as { message?: string }).message ??
            JSON.stringify(data),
        });
      }
    } catch {
      /* fall through to demo */
    }
  }

  if (serverEnv.anthropicApiKey && isAgentChatLive()) {
    try {
      const res = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-api-key": serverEnv.anthropicApiKey,
          "anthropic-version": "2023-06-01",
        },
        body: JSON.stringify({
          model: process.env.ANTHROPIC_MODEL ?? "claude-sonnet-4-20250514",
          max_tokens: 512,
          messages: messages
            .filter((m) => m.role === "user" || m.role === "assistant")
            .map((m) => ({ role: m.role, content: m.content })),
        }),
      });
      if (res.ok) {
        const data = (await res.json()) as {
          content?: { type: string; text?: string }[];
        };
        const text =
          data.content?.find((c) => c.type === "text")?.text ??
          "Empty response from Anthropic.";
        return NextResponse.json({ demo: false, message: text });
      }
    } catch {
      /* fall through */
    }
  }

  return NextResponse.json({
    demo: true,
    message: demoReply(userText),
  });
}