#!/usr/bin/env bash
# Start Ollama in Termux (foreground). Open another session for proot/ubuntu work.
set -euo pipefail
export PATH="${PREFIX:-}/bin:${HOME}/.local/bin:$PATH"

if ! command -v ollama >/dev/null 2>&1; then
  echo "ollama not found. Termux: pkg install ollama" >&2
  echo "Or use MSI: export ANTHROPIC_BASE_URL=http://msi-gpu:11434" >&2
  exit 1
fi

echo "Ollama listening (keep this tab open). Pull models in another tab: ollama pull qwen2.5:3b"
exec ollama serve