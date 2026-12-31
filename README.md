# 2026 Ship Vault — Personal 2026 Builder Archive (`DEV New Year Challenge`)

- **Live Deployed App:** https://jokerzeng.github.io/archive-2026-vault/
- **Challenge:** [DEV New Year Challenge — Build Your 2026 Archive](https://dev.to/challenges/new-year-2026-12-30)
- **Prize Categories Targeted:** Overall + **Best use of Solana** + **Best use of Google AI**

## What It Does
1. **Interactive 2026 Shipping Timeline:** Defaults to `JokerZeng`'s verified 2026 public ships (and lets any visitor load their own live public GitHub archive via `api.github.com`).
2. **Solana On-Chain Time Capsule:** Connects directly to Solana Devnet JSON-RPC (`getEpochInfo`), hashes the canonical 2026 archive JSON using pure SHA-256, and constructs a verified `<=566`-byte payload for the official Solana Memo Program (`MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr`) with a 1-command Devnet anchor CLI snippet.
3. **Google Gemini 2027 Blueprint Synthesizer:** Integrates `gemini-2.5-flash` directly from the browser (BYOK—zero backend) to synthesize any user's 2026 repos into a 3-part retrospective + Q1 2027 bets, with an instant zero-key preview fallback.

## Local Development & Tests
```bash
npm install
npm test        # Vitest unit tests (NIST SHA-256, canonical hashing, Solana Memo bounds, Gemini prompts)
npm run build   # Strict TypeScript check + Vite static build
```
