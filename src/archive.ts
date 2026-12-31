/**
 * Core deterministic archive model, canonical SHA-256 capsule hashing,
 * Solana Memo Program payload builder, and Google Gemini prompt synthesizer.
 */

export const SOLANA_MEMO_PROGRAM_ID = 'MemoSq4gqABAXKb96qnH8TysNcWxMyWCqXgDLGmfcHr';
export const SOLANA_MEMO_MAX_BYTES = 566;
export const GEMINI_MODEL = 'gemini-2.5-flash';

export interface ShippedProject {
  id: string;
  name: string;
  date: string; // YYYY-MM-DD
  category: 'AI & Agents' | 'Web3 & Finance' | 'Games & Creative' | 'Web & Design';
  language: string;
  summary: string;
  lesson: string;
  repoUrl: string;
  demoUrl: string;
  verifiedMetric: string;
}

export interface ArchiveData {
  handle: string;
  year: number;
  location: string;
  source: 'curated+github' | 'live-github' | 'curated-offline';
  projects: ShippedProject[];
  totalPublicRepos: number;
  totalStars: number;
  topLanguages: Array<{ lang: string; count: number; pct: number }>;
}

export const JOKERZENG_2026_SHIPS: ShippedProject[] = [
  {
    id: 'traceguard',
    name: 'TraceGuard — Sentry AI Agent Tracing',
    date: '2026-12-27',
    category: 'AI & Agents',
    language: 'TypeScript',
    summary:
      'Instrumented an autonomous refund agent with Sentry custom AI spans to catch a silent retry bug that paid $480 twice while every HTTP span stayed 200 OK.',
    lesson: 'Green HTTP status codes hide financial agent bugs unless tool-call idempotency is traced at the span level.',
    repoUrl: 'https://github.com/JokerZeng/traceguard-sentry-agent-demo',
    demoUrl: 'https://jokerzeng.github.io/traceguard-sentry-agent-demo/',
    verifiedMetric: 'Published DEV deep-dive · Live interactive span debugger',
  },
  {
    id: 'veriops',
    name: 'VeriOps — Zero-Hallucination B2B O2C Agent',
    date: '2026-12-28',
    category: 'AI & Agents',
    language: 'Python',
    summary:
      'Hardened an Order-to-Cash AI agent using Future AGI LocalEvaluator, inline GUARDRAIL spans, and 139 traceAI OpenTelemetry spans across 24 red-team scenarios.',
    lesson: 'Happy-path tests (4/4 pass) can mask $182,275 in prompt-injection, phantom-SKU, and PII failures.',
    repoUrl: 'https://github.com/JokerZeng/veriops-futureagi-agent',
    demoUrl: 'https://jokerzeng.github.io/veriops-futureagi-agent/',
    verifiedMetric: '16.7% → 100.0% pass rate · $182,275 → $0.00 exposure · -59.9% tokens',
  },
  {
    id: 'skyline-blitz',
    name: 'Skyline Blitz — Cloud9 Esports Arena Mini-Game',
    date: '2026-12-28',
    category: 'Games & Creative',
    language: 'TypeScript',
    summary:
      'Built a browser-native 60fps tactical arena mini-game with synced HUD cooldown telemetry, wave scoring, and zero-dependency Canvas rendering.',
    lesson: 'Deterministic simulation state separated from Canvas rendering makes automated gameplay testing trivial.',
    repoUrl: 'https://github.com/JokerZeng/skyline-blitz-c9-arena',
    demoUrl: 'https://jokerzeng.github.io/skyline-blitz-c9-arena/',
    verifiedMetric: '7/7 Vitest passing · Zero-backend GitHub Pages deploy',
  },
  {
    id: 'echo-weaver',
    name: 'Echo Weaver — Acoustic Prism Observatory',
    date: '2026-12-29',
    category: 'Games & Creative',
    language: 'TypeScript',
    summary:
      'Created a 10-chamber audiovisual light-refraction puzzle game with WebAudio cathedral synthesis, an in-game Resonance Oracle hint solver, and 1-click WebM recording.',
    lesson: 'Writing a mathematical level solver before launch catches subtle mirror-loop bugs humans miss.',
    repoUrl: 'https://github.com/JokerZeng/echo-weaver-chroma',
    demoUrl: 'https://jokerzeng.github.io/echo-weaver-chroma/',
    verifiedMetric: '13/13 Vitest solver checks passing · 10 playable chambers',
  },
  {
    id: 'reth-clarity',
    name: 'rETH Clarity — Trilingual Rocket Pool Saturn Simulator',
    date: '2026-12-30',
    category: 'Web3 & Finance',
    language: 'TypeScript',
    summary:
      'Shipped an EN / JA / ZH interactive Rocket Pool rETH & Saturn 1 (4-ETH Megapool UARS) risk/yield simulator with direct browser read-only Ethereum mainnet RPC calls.',
    lesson: 'Reading live mainnet protocol parameters beats stale blog docs every single time.',
    repoUrl: 'https://github.com/JokerZeng/reth-clarity',
    demoUrl: 'https://jokerzeng.github.io/reth-clarity/',
    verifiedMetric: '10/10 Vitest passing · Live Mainnet RPC · 15 kB gzipped',
  },
  {
    id: 'portfolio-editorial',
    name: 'Editorial Portfolio Studio — Zero-Bloat Interactive Spec',
    date: '2026-12-31',
    category: 'Web & Design',
    language: 'HTML/CSS/JS',
    summary:
      'Crafted a warm editorial 5-section portfolio architecture with interactive case-study modals and an inline live content editor for non-technical creators.',
    lesson: 'Showing a working interactive prototype closes conversations 10x faster than sending a static slide deck.',
    repoUrl: 'https://github.com/JokerZeng/design-mgmt-portfolio-demo',
    demoUrl: 'https://jokerzeng.github.io/design-mgmt-portfolio-demo/',
    verifiedMetric: 'Zero runtime deps · Full mobile + desktop responsive',
  },
];

export function computeLanguageBreakdown(projects: ShippedProject[]): Array<{ lang: string; count: number; pct: number }> {
  const counts = new Map<string, number>();
  for (const p of projects) {
    const key = p.language || 'Other';
    counts.set(key, (counts.get(key) ?? 0) + 1);
  }
  const total = Math.max(1, projects.length);
  return Array.from(counts.entries())
    .map(([lang, count]) => ({ lang, count, pct: Math.round((count / total) * 100) }))
    .sort((a, b) => b.count - a.count || a.lang.localeCompare(b.lang));
}

export function buildCuratedArchive(handle = 'JokerZeng'): ArchiveData {
  return {
    handle,
    year: 2026,
    location: 'Japan',
    source: 'curated-offline',
    projects: JOKERZENG_2026_SHIPS,
    totalPublicRepos: JOKERZENG_2026_SHIPS.length,
    totalStars: 0,
    topLanguages: computeLanguageBreakdown(JOKERZENG_2026_SHIPS),
  };
}

/**
 * Canonical deterministic JSON string for cryptographic hashing of the 2026 archive.
 */
export function canonicalizeArchive(archive: ArchiveData): string {
  const normalized = {
    handle: archive.handle.trim(),
    year: archive.year,
    ships: archive.projects
      .map((p) => ({ id: p.id, name: p.name, date: p.date, repo: p.repoUrl }))
      .sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id)),
  };
  return JSON.stringify(normalized);
}

/**
 * Pure TypeScript SHA-256 (works identically in browser, Node, and Vitest without external crypto deps).
 */
export function sha256Hex(message: string): string {
  const K = [
    0x428a2f98, 0x71374491, 0xb5c0fbcf, 0xe9b5dba5, 0x3956c25b, 0x59f111f1, 0x923f82a4, 0xab1c5ed5,
    0xd807aa98, 0x12835b01, 0x243185be, 0x550c7dc3, 0x72be5d74, 0x80deb1fe, 0x9bdc06a7, 0xc19bf174,
    0xe49b69c1, 0xefbe4786, 0x0fc19dc6, 0x240ca1cc, 0x2de92c6f, 0x4a7484aa, 0x5cb0a9dc, 0x76f988da,
    0x983e5152, 0xa831c66d, 0xb00327c8, 0xbf597fc7, 0xc6e00bf3, 0xd5a79147, 0x06ca6351, 0x14292967,
    0x27b70a85, 0x2e1b2138, 0x4d2c6dfc, 0x53380d13, 0x650a7354, 0x766a0abb, 0x81c2c92e, 0x92722c85,
    0xa2bfe8a1, 0xa81a664b, 0xc24b8b70, 0xc76c51a3, 0xd192e819, 0xd6990624, 0xf40e3585, 0x106aa070,
    0x19a4c116, 0x1e376c08, 0x2748774c, 0x34b0bcb5, 0x391c0cb3, 0x4ed8aa4a, 0x5b9cca4f, 0x682e6ff3,
    0x748f82ee, 0x78a5636f, 0x84c87814, 0x8cc70208, 0x90befffa, 0xa4506ceb, 0xbef9a3f7, 0xc67178f2,
  ];
  const bytes = new TextEncoder().encode(message);
  const bitLen = bytes.length * 8;
  const paddedLen = Math.ceil((bytes.length + 9) / 64) * 64;
  const buf = new Uint8Array(paddedLen);
  buf.set(bytes);
  buf[bytes.length] = 0x80;
  const view = new DataView(buf.buffer);
  view.setUint32(paddedLen - 8, Math.floor(bitLen / 0x100000000), false);
  view.setUint32(paddedLen - 4, bitLen >>> 0, false);

  let h0 = 0x6a09e667;
  let h1 = 0xbb67ae85;
  let h2 = 0x3c6ef372;
  let h3 = 0xa54ff53a;
  let h4 = 0x510e527f;
  let h5 = 0x9b05688c;
  let h6 = 0x1f83d9ab;
  let h7 = 0x5be0cd19;
  const w = new Uint32Array(64);

  const rotr = (x: number, n: number) => (x >>> n) | (x << (32 - n));

  for (let i = 0; i < paddedLen; i += 64) {
    for (let t = 0; t < 16; t++) w[t] = view.getUint32(i + t * 4, false);
    for (let t = 16; t < 64; t++) {
      const s0 = rotr(w[t - 15], 7) ^ rotr(w[t - 15], 18) ^ (w[t - 15] >>> 3);
      const s1 = rotr(w[t - 2], 17) ^ rotr(w[t - 2], 19) ^ (w[t - 2] >>> 10);
      w[t] = (w[t - 16] + s0 + w[t - 7] + s1) >>> 0;
    }
    let a = h0, b = h1, c = h2, d = h3, e = h4, f = h5, g = h6, h = h7;
    for (let t = 0; t < 64; t++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const temp1 = (h + S1 + ch + K[t] + w[t]) >>> 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) >>> 0;
      h = g; g = f; f = e; e = (d + temp1) >>> 0;
      d = c; c = b; b = a; a = (temp1 + temp2) >>> 0;
    }
    h0 = (h0 + a) >>> 0; h1 = (h1 + b) >>> 0; h2 = (h2 + c) >>> 0; h3 = (h3 + d) >>> 0;
    h4 = (h4 + e) >>> 0; h5 = (h5 + f) >>> 0; h6 = (h6 + g) >>> 0; h7 = (h7 + h) >>> 0;
  }
  return [h0, h1, h2, h3, h4, h5, h6, h7].map((v) => v.toString(16).padStart(8, '0')).join('');
}

export interface SolanaCapsulePayload {
  programId: string;
  digestSha256: string;
  memoText: string;
  byteLength: number;
  withinLimit: boolean;
  cliCommand: string;
}

/**
 * Builds a deterministic, verifiable Solana Memo Program payload anchoring a 2026 developer archive.
 */
export function buildSolanaMemoCapsule(archive: ArchiveData, note = ''): SolanaCapsulePayload {
  const canonical = canonicalizeArchive(archive);
  const digestSha256 = sha256Hex(canonical);
  const safeHandle = archive.handle.replace(/[^a-zA-Z0-9_-]/g, '').slice(0, 32) || 'dev';
  const cleanNote = note.replace(/[\r\n|]/g, ' ').trim().slice(0, 120);
  const base = `DEV2026|user=${safeHandle}|ships=${archive.projects.length}|sha256=${digestSha256}`;
  const memoText = cleanNote ? `${base}|note=${cleanNote}` : base;
  const byteLength = new TextEncoder().encode(memoText).length;
  const cliCommand = `solana transfer --url devnet --allow-unfunded-recipient --with-memo "${memoText.replace(/"/g, '\\"')}" 11111111111111111111111111111111 0`;

  return {
    programId: SOLANA_MEMO_PROGRAM_ID,
    digestSha256,
    memoText,
    byteLength,
    withinLimit: byteLength <= SOLANA_MEMO_MAX_BYTES,
    cliCommand,
  };
}

/**
 * Builds a structured Google Gemini prompt synthesizing the user's 2026 archive into actionable 2027 goals.
 */
export function buildGeminiRetrospectivePrompt(archive: ArchiveData): string {
  const lines = archive.projects
    .map((p) => `- [${p.date}] ${p.name} (${p.category}, ${p.language}): ${p.summary} | Lesson: ${p.lesson}`)
    .join('\n');
  return [
    `You are an incisive staff engineering mentor reviewing ${archive.handle}'s ${archive.year} shipping archive.`,
    `Projects shipped (${archive.projects.length} total):`,
    lines,
    '',
    'Write a crisp, honest 3-part retrospective in plain Markdown (under 220 words):',
    '1. **2026 Builder DNA** (1-2 sentences capturing the real pattern across these ships).',
    '2. **Hardest Blind Spot to Fix** (1 honest observation).',
    '3. **Three Concrete Q1 2027 Bets** (3 measurable bullet goals tied directly to these repos).',
  ].join('\n');
}

export function buildDeterministicPreviewSynthesis(archive: ArchiveData): string {
  const topLang = archive.topLanguages[0]?.lang ?? 'TypeScript';
  const count = archive.projects.length;
  return [
    `### 1. 2026 Builder DNA (${archive.handle})`,
    `Across **${count} public ships** (anchored in **${topLang}**), your unmistakable superpower is turning complex systems—AI tracing spans, Saturn 1 staking math, and acoustic optical physics—into **zero-backend, test-verified interactive tools** anyone can click in a browser.`,
    '',
    '### 2. Hardest Blind Spot to Fix',
    'High shipping velocity creates a portfolio of strong standalone demos, but standalone prototypes rarely compound audience or recurring revenue unless they share a single distribution home and continuous post-launch iteration.',
    '',
    '### 3. Three Concrete Q1 2027 Bets',
    `- **Deepen 2 Flagships:** Turn \`VeriOps\` and \`rETH Clarity\` from hackathon/grant builds into community-maintained v1.0 releases with live telemetry & user feedback loops.`,
    `- **One Public Ship Log per Month:** Pair every repo milestone with a short engineering postmortem on DEV showing real numbers (including failures).`,
    `- **Anchor Every Release:** Seal quarterly engineering snapshots via Solana Memo hashes so your shipping record stays publicly verifiable years from now.`,
  ].join('\n');
}
