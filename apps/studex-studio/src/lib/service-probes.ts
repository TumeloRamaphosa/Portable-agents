import {
  isAgentChatLive,
  isBlotatoConfigured,
  isCopilotKitConfigured,
  isElevenLabsConfigured,
  isMagnificConfigured,
  isOpenClawConfigured,
  isOpenHiggsfieldConfigured,
  isScreeningRoomConfigured,
  isTwilioConfigured,
  serverEnv,
} from "./env";
import type { ConnectionState, ServiceId, ServiceStatus } from "./types";

const PROBE_TIMEOUT_MS = 3500;

async function probeUrl(
  url: string,
  init?: RequestInit,
): Promise<{ ok: boolean; detail: string }> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), PROBE_TIMEOUT_MS);
  try {
    const res = await fetch(url, { ...init, signal: controller.signal });
    if (res.ok) {
      return { ok: true, detail: `HTTP ${res.status}` };
    }
    return { ok: false, detail: `HTTP ${res.status}` };
  } catch (err) {
    const message = err instanceof Error ? err.message : "unreachable";
    return { ok: false, detail: message };
  } finally {
    clearTimeout(timer);
  }
}

function statusBase(
  id: ServiceId,
  label: string,
  state: ConnectionState,
  message: string,
  opts?: { endpoint?: string; demo?: boolean },
): ServiceStatus {
  return {
    id,
    label,
    state,
    message,
    endpoint: opts?.endpoint,
    demo: opts?.demo,
    checkedAt: new Date().toISOString(),
  };
}

export async function probeOllama(): Promise<ServiceStatus> {
  const endpoint = serverEnv.ollamaBaseUrl;
  const explicit = Boolean(process.env.OLLAMA_BASE_URL?.trim());
  const result = await probeUrl(`${endpoint}/api/tags`);
  if (result.ok) {
    return statusBase("ollama", "Ollama", "live", result.detail, { endpoint });
  }
  if (!explicit) {
    return statusBase(
      "ollama",
      "Ollama",
      "demo",
      `No local Ollama at ${endpoint} — showing sample weights. Set OLLAMA_BASE_URL to probe elsewhere.`,
      { endpoint, demo: true },
    );
  }
  return statusBase("ollama", "Ollama", "offline", result.detail, { endpoint });
}

export async function probeOpenHiggsfield(): Promise<ServiceStatus> {
  if (!isOpenHiggsfieldConfigured()) {
    return statusBase(
      "open-higgsfield",
      "Open Higgsfield",
      "demo",
      "Sample generation queue. Set OPEN_HIGGSFIELD_BASE_URL and HIGGSFIELD_API_KEY.",
      { demo: true },
    );
  }
  const endpoint = serverEnv.openHiggsfieldBaseUrl!;
  const result = await probeUrl(`${endpoint}/health`, {
    headers: { Authorization: `Bearer ${serverEnv.higgsfieldApiKey}` },
  });
  const state: ConnectionState = result.ok ? "live" : "error";
  return statusBase(
    "open-higgsfield",
    "Open Higgsfield",
    state,
    result.detail,
    { endpoint },
  );
}

export async function probeMagnific(): Promise<ServiceStatus> {
  if (!isMagnificConfigured()) {
    return statusBase(
      "magnific-spaces",
      "Magnific Spaces",
      "demo",
      "Sample spaces list. Set MAGNIFIC_SPACES_URL.",
      { demo: true },
    );
  }
  const endpoint = serverEnv.magnificSpacesUrl!;
  const result = await probeUrl(endpoint);
  const state: ConnectionState = result.ok ? "live" : "offline";
  return statusBase("magnific-spaces", "Magnific Spaces", state, result.detail, {
    endpoint,
  });
}

export async function probeScreeningRoom(): Promise<ServiceStatus> {
  if (!isScreeningRoomConfigured()) {
    return statusBase(
      "screening-room",
      "Screening Room",
      "demo",
      "Sample review queue. Set SCREENING_ROOM_URL.",
      { demo: true },
    );
  }
  const endpoint = serverEnv.screeningRoomUrl!;
  const result = await probeUrl(endpoint);
  const state: ConnectionState = result.ok ? "live" : "offline";
  return statusBase("screening-room", "Screening Room", state, result.detail, {
    endpoint,
  });
}

export async function probeBlotato(): Promise<ServiceStatus> {
  if (!isBlotatoConfigured()) {
    return statusBase(
      "blotato",
      "Blotato pipeline",
      "demo",
      "Sample drafts calendar. Set BLOTATO_API_URL and BLOTATO_API_KEY.",
      { demo: true },
    );
  }
  const endpoint = serverEnv.blotatoApiUrl!;
  const result = await probeUrl(`${endpoint}/v1/health`, {
    headers: { "X-Api-Key": serverEnv.blotatoApiKey! },
  });
  const state: ConnectionState = result.ok ? "live" : "error";
  return statusBase("blotato", "Blotato pipeline", state, result.detail, {
    endpoint,
  });
}

export function probeTwilio(): ServiceStatus {
  if (!isTwilioConfigured()) {
    return statusBase(
      "twilio",
      "Twilio Voice",
      "demo",
      "Outbound calling UI only. Set TWILIO_ACCOUNT_SID, TWILIO_AUTH_TOKEN, TWILIO_FROM_NUMBER.",
      { demo: true },
    );
  }
  return statusBase(
    "twilio",
    "Twilio Voice",
    "configured",
    "Credentials present — place calls from Showtime when webhooks are ready.",
    {
      endpoint: serverEnv.twilioVoiceWebhookUrl,
    },
  );
}

export async function probeElevenLabs(): Promise<ServiceStatus> {
  if (!isElevenLabsConfigured()) {
    return statusBase(
      "elevenlabs",
      "ElevenLabs",
      "demo",
      "Sample voice agent card. Set ELEVENLABS_API_KEY (and optional ELEVENLABS_AGENT_ID).",
      { demo: true },
    );
  }
  const result = await probeUrl("https://api.elevenlabs.io/v1/user", {
    headers: { "xi-api-key": serverEnv.elevenLabsApiKey! },
  });
  const state: ConnectionState = result.ok ? "live" : "error";
  return statusBase("elevenlabs", "ElevenLabs", state, result.detail);
}

export async function probeOpenClaw(): Promise<ServiceStatus> {
  if (!isOpenClawConfigured()) {
    return statusBase(
      "openclaw",
      "OpenClaw gateway",
      "demo",
      "Agent dispatch preview. Set OPENCLAW_GATEWAY_URL (optional OPENCLAW_GATEWAY_TOKEN).",
      { demo: true },
    );
  }
  const endpoint = serverEnv.openClawGatewayUrl!;
  const headers: HeadersInit = {};
  if (serverEnv.openClawToken) {
    headers.Authorization = `Bearer ${serverEnv.openClawToken}`;
  }
  const result = await probeUrl(`${endpoint}/health`, { headers });
  const state: ConnectionState = result.ok ? "live" : "offline";
  return statusBase("openclaw", "OpenClaw gateway", state, result.detail, {
    endpoint,
  });
}

export async function probeCopilotKit(): Promise<ServiceStatus> {
  if (!isCopilotKitConfigured()) {
    return statusBase(
      "copilotkit-openbot",
      "CopilotKit OpenBot",
      "demo",
      "OpenBot panel preview. Set COPILOTKIT_OPENBOT_URL and NEXT_PUBLIC_COPILOTKIT_PUBLIC_API_KEY for embeds.",
      { demo: true },
    );
  }
  const endpoint = serverEnv.copilotKitOpenBotUrl!;
  const result = await probeUrl(endpoint);
  const state: ConnectionState = result.ok ? "live" : "offline";
  return statusBase(
    "copilotkit-openbot",
    "CopilotKit OpenBot",
    state,
    result.detail,
    { endpoint },
  );
}

export function probeAgentChat(): ServiceStatus {
  if (!isAgentChatLive()) {
    return statusBase(
      "agent-chat",
      "Agent chat",
      "demo",
      "Demo replies until ANTHROPIC_API_KEY or AGENT_CHAT_URL is configured.",
      { demo: true },
    );
  }
  if (serverEnv.agentChatUrl) {
    return statusBase("agent-chat", "Agent chat", "configured", "Proxy URL set.", {
      endpoint: serverEnv.agentChatUrl,
    });
  }
  return statusBase(
    "agent-chat",
    "Agent chat",
    "configured",
    "Anthropic API key present.",
  );
}

export async function collectAllServiceStatuses(): Promise<ServiceStatus[]> {
  return Promise.all([
    probeOllama(),
    probeOpenHiggsfield(),
    probeMagnific(),
    probeScreeningRoom(),
    probeBlotato(),
    Promise.resolve(probeTwilio()),
    probeElevenLabs(),
    probeOpenClaw(),
    probeCopilotKit(),
    Promise.resolve(probeAgentChat()),
  ]);
}