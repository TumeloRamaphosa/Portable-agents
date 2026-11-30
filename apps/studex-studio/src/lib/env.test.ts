import { afterEach, describe, expect, it, vi } from "vitest";

afterEach(() => {
  vi.unstubAllEnvs();
  vi.resetModules();
});

describe("isTwilioConfigured", () => {
  it("returns false when credentials missing", async () => {
    vi.stubEnv("TWILIO_ACCOUNT_SID", "");
    vi.stubEnv("TWILIO_AUTH_TOKEN", "");
    vi.stubEnv("TWILIO_FROM_NUMBER", "");
    const { isTwilioConfigured } = await import("./env");
    expect(isTwilioConfigured()).toBe(false);
  });

  it("returns true when all required vars set", async () => {
    vi.stubEnv("TWILIO_ACCOUNT_SID", "AC123");
    vi.stubEnv("TWILIO_AUTH_TOKEN", "secret");
    vi.stubEnv("TWILIO_FROM_NUMBER", "+10000000000");
    const { isTwilioConfigured } = await import("./env");
    expect(isTwilioConfigured()).toBe(true);
  });
});

describe("isBlotatoConfigured", () => {
  it("requires url and key", async () => {
    vi.stubEnv("BLOTATO_API_URL", "https://api.example");
    vi.stubEnv("BLOTATO_API_KEY", "");
    const { isBlotatoConfigured } = await import("./env");
    expect(isBlotatoConfigured()).toBe(false);
  });
});