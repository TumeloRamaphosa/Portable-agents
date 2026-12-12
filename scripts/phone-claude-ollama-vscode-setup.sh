#!/usr/bin/env bash
# Studex adapter for https://github.com/AbuZar-Ansarii/Claude-Ollama-VScode
# Usage: --termux (Ollama host) | --ubuntu (claude + code-server in proot)
set -uo pipefail
ROOT="$(cd "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
MODE=""
while [ $# -gt 0 ]; do
  case "$1" in
    --termux|--ubuntu|--all) MODE="$1"; shift ;;
    -h|--help)
      echo "usage: $0 --termux | --ubuntu | --all"
      exit 0
      ;;
    *) shift ;;
  esac
done

MARK_BEGIN="# studex-claude-ollama-vscode"
MARK_END="# end studex-claude-ollama-vscode"
OLLAMA_BLOCK='
# studex-claude-ollama-vscode
# Local Ollama for Claude Code (see docs/CLAUDE_OLLAMA_VSCODE_PHONE.md)
export STUDEX_OLLAMA_MODE=local
export ANTHROPIC_BASE_URL="${ANTHROPIC_BASE_URL:-http://127.0.0.1:11434}"
export ANTHROPIC_AUTH_TOKEN="${ANTHROPIC_AUTH_TOKEN:-ollama}"
export STUDEX_CLAUDE_MODEL="${STUDEX_CLAUDE_MODEL:-qwen2.5:3b}"
# Tailnet GPU: export ANTHROPIC_BASE_URL=http://msi-gpu:11434
# end studex-claude-ollama-vscode
'

append_bashrc_block() {
  local rc="${HOME}/.bashrc"
  touch "$rc"
  if grep -q "$MARK_BEGIN" "$rc" 2>/dev/null; then
    echo "PASS  Studex Ollama block already in $rc"
    return 0
  fi
  printf '%s\n' "$OLLAMA_BLOCK" >>"$rc"
  echo "PASS  appended Ollama env to $rc"
}

setup_termux() {
  echo "=== Termux: Ollama host ==="
  if [ -z "${TERMUX_VERSION:-}" ]; then
    echo "WARN  not Termux — skip or run on phone Termux" >&2
  else
    pkg update -y
    pkg install -y git curl proot-distro
    if pkg list-installed 2>/dev/null | grep -q '^ollama/'; then
      echo "PASS  ollama package installed"
    else
      pkg install -y ollama 2>/dev/null || echo "WARN  ollama pkg failed — try: pkg search ollama"
    fi
  fi
  if [ -d "$ROOT" ]; then
    echo "Repo: $ROOT"
  fi
  echo "Next: bash scripts/phone-ollama-serve.sh"
  echo "Then: proot-distro install ubuntu && proot-distro login ubuntu"
  echo "In ubuntu: bash scripts/phone-claude-ollama-vscode-setup.sh --ubuntu"
}

setup_ubuntu() {
  echo "=== Ubuntu (proot): Claude Code + code-server ==="
  if command -v apt-get >/dev/null 2>&1; then
    sudo apt-get update -y 2>/dev/null || apt-get update -y
    apt-get install -y curl wget git build-essential nodejs npm 2>/dev/null \
      || sudo apt-get install -y curl wget git build-essential nodejs npm
  fi
  bash "$ROOT/scripts/install-claude-cli.sh" 2>/dev/null || npm install -g @anthropic-ai/claude-code
  append_bashrc_block
  # shellcheck disable=SC1090
  source "${HOME}/.bashrc" 2>/dev/null || true

  if ! command -v code-server >/dev/null 2>&1; then
    if curl -fsSL https://code-server.dev/install.sh | sh; then
      echo "PASS  code-server installed"
    else
      echo "WARN  code-server install failed"
    fi
  else
    echo "PASS  code-server present"
  fi

  if command -v herdr >/dev/null 2>&1; then
    herdr integration install claude 2>/dev/null || true
  fi

  echo ""
  echo "Cloud Claude (optional): unset ANTHROPIC_BASE_URL && claude auth login"
  echo "Local Ollama: source ~/.bashrc && claude --model \${STUDEX_CLAUDE_MODEL:-qwen2.5:3b}"
  echo "VS Code: code-server --auth none --bind-addr 127.0.0.1:8080"
}

case "$MODE" in
  --termux) setup_termux ;;
  --ubuntu) setup_ubuntu ;;
  --all) setup_termux; echo "(now login ubuntu and re-run --ubuntu)" ;;
  *)
    echo "Pick --termux or --ubuntu. Doc: docs/CLAUDE_OLLAMA_VSCODE_PHONE.md"
    exit 1
    ;;
esac