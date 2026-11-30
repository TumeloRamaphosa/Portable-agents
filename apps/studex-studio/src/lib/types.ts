export type ConnectionState = "live" | "configured" | "demo" | "offline" | "error";

export type ServiceId =
  | "ollama"
  | "open-higgsfield"
  | "magnific-spaces"
  | "screening-room"
  | "blotato"
  | "twilio"
  | "elevenlabs"
  | "openclaw"
  | "copilotkit-openbot"
  | "agent-chat";

export interface ServiceStatus {
  id: ServiceId;
  label: string;
  state: ConnectionState;
  message: string;
  endpoint?: string;
  demo?: boolean;
  checkedAt: string;
}

export type MainView = "content" | "code" | "showtime";

export type ContentRoomId =
  | "ollama"
  | "open-higgsfield"
  | "magnific-spaces"
  | "screening-room"
  | "blotato";

export interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "system";
  content: string;
  demo?: boolean;
}

export interface PipelineDraft {
  id: string;
  title: string;
  channel: string;
  scheduledAt: string;
  status: "draft" | "scheduled" | "published";
  demo: boolean;
}

export interface RepoTask {
  id: string;
  repo: string;
  title: string;
  status: "open" | "in_progress" | "done";
  demo: boolean;
}