import { isTwilioConfigured, serverEnv } from "@/lib/env";
import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

type DialBody = { to?: string };

export async function POST(request: Request) {
  let body: DialBody;
  try {
    body = (await request.json()) as DialBody;
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const to = body.to?.trim();
  if (!to) {
    return NextResponse.json({ error: "Missing `to` number" }, { status: 400 });
  }

  if (!isTwilioConfigured()) {
    return NextResponse.json({
      demo: true,
      status: "simulated",
      message: `Demo dial to ${to} — set Twilio env vars for live outbound calls.`,
    });
  }

  const sid = serverEnv.twilioAccountSid!;
  const token = serverEnv.twilioAuthToken!;
  const from = serverEnv.twilioFromNumber!;
  const url =
    serverEnv.twilioVoiceWebhookUrl ??
    process.env.NEXT_PUBLIC_APP_URL ??
    "http://localhost:3000";

  const twimlUrl = serverEnv.twilioVoiceWebhookUrl ?? `${url}/api/showtime/twiml`;

  try {
    const auth = Buffer.from(`${sid}:${token}`).toString("base64");
    const params = new URLSearchParams({
      To: to,
      From: from,
      Url: twimlUrl,
    });
    const res = await fetch(
      `https://api.twilio.com/2010-04-01/Accounts/${sid}/Calls.json`,
      {
        method: "POST",
        headers: {
          Authorization: `Basic ${auth}`,
          "Content-Type": "application/x-www-form-urlencoded",
        },
        body: params.toString(),
      },
    );
    const data = await res.json();
    if (!res.ok) {
      return NextResponse.json(
        { demo: false, error: data.message ?? "Twilio error", detail: data },
        { status: res.status },
      );
    }
    return NextResponse.json({
      demo: false,
      status: "initiated",
      sid: (data as { sid?: string }).sid,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Twilio request failed";
    return NextResponse.json({ demo: false, error: message }, { status: 502 });
  }
}