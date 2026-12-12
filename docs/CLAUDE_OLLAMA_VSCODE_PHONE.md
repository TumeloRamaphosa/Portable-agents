# Claude + Ollama + VS Code on Android (Studex)

Adapted from **[AbuZar-Ansarii/Claude-Ollama-VScode](https://github.com/AbuZar-Ansarii/Claude-Ollama-VScode)** (guide-only upstream) and wired into Studex: **Tailscale**, **Herdr**, **Portable-agents**, optional **MSI GPU** Ollama.

## Architecture

```
Termux (host)
 ├── ollama serve :11434     ← local model OR proxy to msi-gpu via tailnet
 └── proot-distro ubuntu
      ├── claude → Ollama (ANTHROPIC_BASE_URL)
      ├── code-server :8080  ← VS Code in phone browser
      └── Portable-agents + herdr (optional)
```

| Layer | Tool |
|-------|------|
| LLM | **Ollama** (Termux or `http://msi-gpu:11434`) |
| AI CLI | **Claude Code** pointing at Ollama API |
| Editor | **code-server** |
| Studex | **Herdr**, Paperclip over Tailscale, Jarvis APK |

**Two Claude modes (pick per session):**

| Mode | Env | Use |
|------|-----|-----|
| **Local Ollama** | `ANTHROPIC_BASE_URL=http://127.0.0.1:11434` `ANTHROPIC_AUTH_TOKEN=ollama` | Free local models on phone |
| **Anthropic cloud** | `unset ANTHROPIC_BASE_URL` · `claude auth login` | Paid / subscription |

---

## Automated setup (recommended)

**Termux (F-Droid)** — run in two phases.

### Phase A — Termux host (Ollama)

```bash
cd ~/studex/Portable-agents   # or ~/Portable-agents
git pull
bash scripts/phone-claude-ollama-vscode-setup.sh --termux
```

Start Ollama when you work:

```bash
bash scripts/phone-ollama-serve.sh
# other tab: ollama pull qwen2.5:3b   # pick size for your phone
```

### Phase B — Ubuntu proot (Claude + VS Code)

```bash
proot-distro login ubuntu
cd /path/to/Portable-agents   # clone repo inside ubuntu if needed
bash scripts/phone-claude-ollama-vscode-setup.sh --ubuntu
source ~/.bashrc
```

Daily:

```bash
# Termux tab 1
bash scripts/phone-ollama-serve.sh

# Ubuntu
proot-distro login ubuntu
code-server --auth none --bind-addr 127.0.0.1:8080 &
export ANTHROPIC_BASE_URL=http://127.0.0.1:11434 ANTHROPIC_AUTH_TOKEN=ollama
claude --model qwen2.5:3b
```

Browser on phone: `http://127.0.0.1:8080`

---

## MSI GPU instead of phone Ollama (better for coding)

On hub `docs/lab-mesh.env`:

```bash
LAB_HOST_MSI=msi-gpu
OLLAMA_URL=http://msi-gpu:11434
```

In **Ubuntu proot** `~/.bashrc` (Studex block):

```bash
export ANTHROPIC_BASE_URL="http://msi-gpu:11434"
export ANTHROPIC_AUTH_TOKEN="ollama"
```

Requires Tailscale on phone + `ollama serve` on MSI listening on tailnet (see [LLM_MESH_BRIDGE.md](./LLM_MESH_BRIDGE.md)).

---

## Herdr + Obsidian

After `termux-agent-stack-setup.sh` (Termux or Ubuntu where `herdr` builds):

- Vault: `integrations/obsidian-herdr/claude-ollama-vscode-phone.md.example` → `herdr/phone-dev.md`
- **▶** checklist runs `claude` in pane; Ollama must be up first.

---

## Verify (ZTE-017)

| Check | How |
|-------|-----|
| Ollama | `curl -s http://127.0.0.1:11434/api/tags` |
| Claude → Ollama | `claude -p "say ok" --model <your-model>` with Ollama env set |
| VS Code | `http://127.0.0.1:8080` loads |
| Studex mesh | `phone-termux-bootstrap.sh` PASS |

---

## Related

- [PHONE_OS_TAILSCALE.md](./PHONE_OS_TAILSCALE.md)
- [TERMUX_HERMES_HERDR.md](./TERMUX_HERMES_HERDR.md)
- [LLM_MESH_BRIDGE.md](./LLM_MESH_BRIDGE.md)
- Upstream: [Claude-Ollama-VScode](https://github.com/AbuZar-Ansarii/Claude-Ollama-VScode)