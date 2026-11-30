/**
 * Server-side environment configuration for Studex Studio integrations.
 * Client components should use `/api/services/status` instead of reading these directly.
 */

function trimUrl(value: string | undefined): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed.replace(/\/$/, "") : undefined;
}

export const serverEnv = {
  ollamaBaseUrl: trimUrl(process.env.OLLAMA_BASE_URL) ?? "http://127.0.0.1:11434",
  openHiggsfieldBaseUrl: trimUrl(process.env.OPEN_HIGGSFIELD_BASE_URL),
  higgsfieldApiKey: process.env.HIGGSFIELD_API_KEY,
  magnificSpacesUrl: trimUrl(process.env.MAGNIFIC_SPACES_URL),
  screeningRoomUrl: trimUrl(process.env.SCREENING_ROOM_URL),
  blotatoApiUrl: trimUrl(process.env.BLOTATO_API_URL),
  blotatoApiKey: process.env.BLOTATO_API_KEY,
  twilioAccountSid: process.env.TWILIO_ACCOUNT_SID,
  twilioAuthToken: process.env.TWILIO_AUTH_TOKEN,
  twilioFromNumber: process.env.TWILIO_FROM_NUMBER,
  twilioVoiceWebhookUrl: trimUrl(process.env.TWILIO_VOICE_WEBHOOK_URL),
  elevenLabsApiKey: process.env.ELEVENLABS_API_KEY,
  elevenLabsAgentId: process.env.ELEVENLABS_AGENT_ID,
  openClawGatewayUrl: trimUrl(process.env.OPENCLAW_GATEWAY_URL),
  openClawToken: process.env.OPENCLAW_GATEWAY_TOKEN,
  copilotKitOpenBotUrl: trimUrl(process.env.COPILOTKIT_OPENBOT_URL),
  copilotKitPublicApiKey: process.env.NEXT_PUBLIC_COPILOTKIT_PUBLIC_API_KEY,
  anthropicApiKey: process.env.ANTHROPIC_API_KEY,
  agentChatUrl: trimUrl(process.env.AGENT_CHAT_URL),
  defaultRepoPath: process.env.STUDEX_DEFAULT_REPO ?? "Portable-agents",
} as const;

export function isOpenHiggsfieldConfigured(): boolean {
  return Boolean(serverEnv.openHiggsfieldBaseUrl && serverEnv.higgsfieldApiKey);
}

export function isMagnificConfigured(): boolean {
  return Boolean(serverEnv.magnificSpacesUrl);
}

export function isScreeningRoomConfigured(): boolean {
  return Boolean(serverEnv.screeningRoomUrl);
}

export function isBlotatoConfigured(): boolean {
  return Boolean(serverEnv.blotatoApiUrl && serverEnv.blotatoApiKey);
}

export function isTwilioConfigured(): boolean {
  return Boolean(
    serverEnv.twilioAccountSid &&
      serverEnv.twilioAuthToken &&
      serverEnv.twilioFromNumber,
  );
}

export function isElevenLabsConfigured(): boolean {
  return Boolean(serverEnv.elevenLabsApiKey);
}

export function isOpenClawConfigured(): boolean {
  return Boolean(serverEnv.openClawGatewayUrl);
}

export function isCopilotKitConfigured(): boolean {
  return Boolean(serverEnv.copilotKitOpenBotUrl);
}

export function isAgentChatLive(): boolean {
  return Boolean(serverEnv.anthropicApiKey || serverEnv.agentChatUrl);
}