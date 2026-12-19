# Connect your agents to the Herdr command center

The app lives at `/herdr/` on the gateway. It shows every agent the relays report, on phone and desktop.
It is **read-only for now**: it can see agents, but cannot message them or answer them yet.

## 1. Gateway (one machine)

```bash
pip install -r gateway/requirements.txt
export STUDEX_RELAY_TOKENS="first-desk:$(openssl rand -hex 24)"
export STUDEX_AGENT_TOKEN="$(openssl rand -hex 24)"
python3 gateway/rooms_gateway.py          # listens on 127.0.0.1:8787 only
tailscale serve --bg 8787                 # private HTTPS address inside your tailnet
```

Use `tailscale serve`, never `tailscale funnel`: funnel puts it on the public internet.
Keep every token in a secret store. Never commit one.

## 2. Each machine: run the relay

```bash
export STUDEX_GATEWAY=https://<gateway-name>.<tailnet>.ts.net
export STUDEX_COMPUTER=first-desk
export STUDEX_RELAY_TOKEN=<this machine's token>
python3 relay/studex_relay.py --dry-run   # look first
python3 relay/studex_relay.py
```

Then open `https://<gateway-name>.<tailnet>.ts.net/herdr/` on any device signed in to Tailscale.

## 3. Google Antigravity

Merge this into `~/.gemini/config/mcp_config.json` (the global file, so the token stays out of the repo):

```json
{
  "mcpServers": {
    "studex-rooms": {
      "serverUrl": "https://<gateway-name>.<tailnet>.ts.net/mcp",
      "headers": { "Authorization": "Bearer <STUDEX_AGENT_TOKEN>" }
    }
  }
}
```

This lets Antigravity ask who is doing what, and report to StudBot with the `notify` tool. An agent that
notifies appears in the app as a pixel bot for 30 minutes. Add this to its rules so it does so on its own:

> When you finish a task, get stuck, or need a decision, call `notify` on studex-rooms with your name,
> app "antigravity" and one short sentence. Set needs_you to true when you are waiting on Tumelo.

To show it all the time, run its CLI inside a herdr pane on a machine that has the relay.

## 4. Orca

Add this repo in Orca, then start each agent in its own worktree. Orca runs on your computer, so it is
set up there; agents started only in Orca do not show in this app, because the relay reads herdr.

## Working on this app with several agents

- Pull before you start, work on your own branch, open a pull request.
- App: `web/herdr/index.html`. Do not edit `support.js`, it is the page runtime.
- This repo is public: no tokens, prices, client names, machine names or private links.

## Music

Open the playlist in the app and paste a YouTube or Spotify link (a song or a whole playlist), or add your own
audio files. YouTube and Spotify use their official visible players. Spotify may limit playback to previews
when you are not signed in.
