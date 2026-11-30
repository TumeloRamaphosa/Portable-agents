import { NextResponse } from "next/server";

export async function GET() {
  const twiml = `<?xml version="1.0" encoding="UTF-8"?>
<Response>
  <Say voice="alice">Studex Studio showtime line. Connect ElevenLabs or your webhook for a custom agent.</Say>
  <Pause length="1"/>
</Response>`;
  return new NextResponse(twiml, {
    headers: { "Content-Type": "text/xml" },
  });
}