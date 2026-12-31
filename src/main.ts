import './style.css';
import {
  ArchiveData,
  GEMINI_MODEL,
  buildCuratedArchive,
  buildDeterministicPreviewSynthesis,
  buildSolanaMemoCapsule,
} from './archive';
import {
  SolanaDevnetStatus,
  fetchGitHubArchive,
  fetchSolanaDevnetStatus,
  runGeminiSynthesis,
} from './integrations';

interface VaultState {
  handleInput: string;
  archive: ArchiveData;
  loadingGithub: boolean;
  categoryFilter: string;
  solana: SolanaDevnetStatus;
  capsuleNote: string;
  geminiKey: string;
  geminiStatus: 'preview' | 'loading' | 'live' | 'error';
  geminiOutput: string;
  geminiError: string;
}

const initialArchive = buildCuratedArchive('JokerZeng');

const state: VaultState = {
  handleInput: 'JokerZeng',
  archive: initialArchive,
  loadingGithub: true,
  categoryFilter: 'All',
  solana: {
    source: 'offline-fallback',
    endpoint: 'https://api.devnet.solana.com',
    slot: 412890120,
    blockHeight: 398412055,
    epoch: 955,
  },
  capsuleNote: 'Shipped 6 verified open-source tools in Dec 2026 from Japan.',
  geminiKey: '',
  geminiStatus: 'preview',
  geminiOutput: buildDeterministicPreviewSynthesis(initialArchive),
  geminiError: '',
};

function renderMarkdownLite(md: string): string {
  return md
    .split('\n')
    .map((line) => {
      const esc = line.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
      const bold = esc
        .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
        .replace(/`([^`]+)`/g, '<code>$1</code>');
      if (bold.startsWith('### ')) return `<h3>${bold.slice(4)}</h3>`;
      if (bold.startsWith('- ')) return `<div style="margin:4px 0 4px 10px;">• ${bold.slice(2)}</div>`;
      if (!bold.trim()) return '<div style="height:6px;"></div>';
      return `<p style="margin:4px 0;">${bold}</p>`;
    })
    .join('');
}

async function hydrateAll(handle: string) {
  state.loadingGithub = true;
  render();
  const [arch, sol] = await Promise.all([
    fetchGitHubArchive(handle),
    fetchSolanaDevnetStatus(),
  ]);
  state.archive = arch;
  state.solana = sol;
  state.loadingGithub = false;
  if (state.geminiStatus === 'preview') {
    state.geminiOutput = buildDeterministicPreviewSynthesis(arch);
  }
  render();
}

function render() {
  const { archive, solana } = state;
  const capsule = buildSolanaMemoCapsule(archive, state.capsuleNote);
  const categories = ['All', ...Array.from(new Set(archive.projects.map((p) => p.category)))];
  const visible =
    state.categoryFilter === 'All'
      ? archive.projects
      : archive.projects.filter((p) => p.category === state.categoryFilter);

  const app = document.getElementById('app')!;
  app.innerHTML = `
    <div class="wrap">
      <header class="hero">
        <div class="badges">
          <span class="pill pill-dev">#newyearchallenge · 2026 ARCHIVE</span>
          <span class="pill pill-sol">◎ SOLANA MEMO TIME CAPSULE</span>
          <span class="pill pill-gem">✦ GOOGLE GEMINI (${GEMINI_MODEL})</span>
        </div>
        <h1>2026 Ship Vault — ${archive.handle}</h1>
        <p class="sub">
          An interactive 2026 engineering archive pulling live GitHub milestones, anchoring a deterministic SHA-256 time capsule for the <strong>Solana Memo Program</strong>, and synthesizing 2027 goals with <strong>Google Gemini</strong>. Try any GitHub username below.
        </p>
        <div class="handle-bar">
          <input type="text" id="handleInput" value="${state.handleInput.replace(/"/g, '&quot;')}" placeholder="GitHub username (e.g. JokerZeng)" style="width:230px;" />
          <button class="btn" id="loadHandleBtn">${state.loadingGithub ? 'Syncing GitHub…' : 'Load 2026 Archive'}</button>
          <a class="btn btn-ghost" href="https://github.com/JokerZeng/archive-2026-vault" target="_blank" rel="noopener">Source Repo ↗</a>
          <span style="font-family:var(--mono); font-size:11.5px; color:var(--muted); margin-left:auto;">
            Source: ${archive.source} · Solana Devnet: ${solana.source === 'live-devnet' ? `Slot #${solana.slot.toLocaleString('en-US')}` : 'Snapshot Fallback'}
          </span>
        </div>
      </header>

      <section class="kpi-grid">
        <div class="kpi">
          <div class="kpi-k">2026 Verified Ships</div>
          <div class="kpi-v">${archive.projects.length}</div>
          <div class="kpi-s">Public repos & live demos</div>
        </div>
        <div class="kpi">
          <div class="kpi-k">Public GitHub Repos</div>
          <div class="kpi-v">${archive.totalPublicRepos}</div>
          <div class="kpi-s">★ ${archive.totalStars} stars · ${archive.location}</div>
        </div>
        <div class="kpi">
          <div class="kpi-k">Solana Devnet Epoch</div>
          <div class="kpi-v">#${solana.epoch}</div>
          <div class="kpi-s">Block ${solana.blockHeight.toLocaleString('en-US')}</div>
        </div>
        <div class="kpi">
          <div class="kpi-k">Capsule Hash Size</div>
          <div class="kpi-v">${capsule.byteLength} B</div>
          <div class="kpi-s">Fits 566-byte SPL Memo limit ✓</div>
        </div>
      </section>

      <!-- TIMELINE -->
      <section class="section">
        <h2>01 · Interactive 2026 Shipping Timeline</h2>
        <p class="sec-sub">Filter milestones by craft area—every card links to real deployed demos and public repositories.</p>

        <div class="filters">
          ${categories
            .map(
              (c) =>
                `<button class="chip ${state.categoryFilter === c ? 'active' : ''}" data-cat="${c}">${c}</button>`,
            )
            .join('')}
        </div>

        <div class="timeline">
          ${visible
            .map(
              (p) => `
              <article class="ship-card">
                <div class="ship-top">
                  <span>${p.date} · ${p.category}</span>
                  <span>${p.language}</span>
                </div>
                <h3>${p.name}</h3>
                <p>${p.summary}</p>
                <div class="lesson"><strong>2026 Lesson:</strong> ${p.lesson}</div>
                <div class="metric">${p.verifiedMetric}</div>
                <div class="ship-links">
                  <a class="btn" href="${p.demoUrl}" target="_blank" rel="noopener">Live Demo ↗</a>
                  <a class="btn btn-ghost" href="${p.repoUrl}" target="_blank" rel="noopener">GitHub ↗</a>
                </div>
              </article>
            `,
            )
            .join('')}
        </div>

        <div class="lang-bars" style="margin-top:20px;">
          ${archive.topLanguages
            .map(
              (l) => `
              <div class="lrow">
                <span>${l.lang}</span>
                <div class="ltrack"><div class="lfill" style="width:${l.pct}%"></div></div>
                <span>${l.pct}%</span>
              </div>
            `,
            )
            .join('')}
        </div>
      </section>

      <!-- SOLANA + GOOGLE AI -->
      <div class="grid-2">
        <section class="section">
          <h2>02 · ◎ Solana On-Chain Time Capsule</h2>
          <p class="sec-sub">
            Hashes your canonical 2026 archive into an immutable SHA-256 fingerprint encoded for the official Solana Memo Program (<code>MemoSq4g…mfcHr</code>) on Devnet.
          </p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <input type="text" id="capsuleNote" value="${state.capsuleNote.replace(/"/g, '&quot;')}" placeholder="Personal 2026 reflection note (optional)" style="flex:1; min-width:220px;" />
            <button class="btn" id="copyCliBtn">Copy Solana CLI</button>
          </div>
          <pre class="code"><strong>Program ID:</strong> ${capsule.programId}
<strong>SHA-256 Digest:</strong> ${capsule.digestSha256}
<strong>Memo Payload (${capsule.byteLength}/566 bytes):</strong>
${capsule.memoText}

<strong>1-Command Devnet Anchor:</strong>
${capsule.cliCommand}</pre>
          <div style="margin-top:12px; display:flex; gap:10px; flex-wrap:wrap;">
            <a class="btn btn-ghost" href="https://explorer.solana.com/address/${capsule.programId}?cluster=devnet" target="_blank" rel="noopener">Inspect Memo Program on Solana Explorer ↗</a>
          </div>
        </section>

        <section class="section">
          <h2>03 · ✦ Google Gemini 2027 Blueprint</h2>
          <p class="sec-sub">
            Calls <code>${GEMINI_MODEL}</code> directly from your browser (BYOK—your key stays local in memory) to synthesize your 2026 archive into three Q1 2027 bets.
          </p>
          <div style="display:flex; gap:8px; flex-wrap:wrap;">
            <input type="password" id="geminiKey" value="${state.geminiKey.replace(/"/g, '&quot;')}" placeholder="Optional Google AI Studio API key..." style="flex:1; min-width:200px;" />
            <button class="btn btn-gem" id="runGeminiBtn">${state.geminiStatus === 'loading' ? 'Synthesizing…' : 'Synthesize with Gemini'}</button>
          </div>
          ${state.geminiError ? `<div style="color:#fda4af; font-size:12px; margin-top:8px;">${state.geminiError}</div>` : ''}
          <div class="ai-out">
            <div style="font-family:var(--mono); font-size:11px; color:var(--gem-blue); margin-bottom:8px;">
              MODE: ${state.geminiStatus === 'live' ? `LIVE ${GEMINI_MODEL}` : 'ZERO-KEY PREVIEW (Enter Gemini API key above for live call)'}
            </div>
            ${renderMarkdownLite(state.geminiOutput)}
          </div>
        </section>
      </div>

      <footer>
        Built by ${archive.handle} for the DEV New Year Challenge (#newyearchallenge) · MIT License · Zero backend, $0 hosting
      </footer>
    </div>
  `;

  document.getElementById('loadHandleBtn')!.onclick = () => {
    const val = (document.getElementById('handleInput') as HTMLInputElement).value.trim() || 'JokerZeng';
    state.handleInput = val;
    state.categoryFilter = 'All';
    void hydrateAll(val);
  };

  app.querySelectorAll<HTMLButtonElement>('[data-cat]').forEach((btn) => {
    btn.onclick = () => {
      state.categoryFilter = btn.dataset.cat!;
      render();
    };
  });

  const noteEl = document.getElementById('capsuleNote') as HTMLInputElement;
  noteEl.oninput = () => {
    state.capsuleNote = noteEl.value;
    render();
  };

  document.getElementById('copyCliBtn')!.onclick = async () => {
    const btn = document.getElementById('copyCliBtn')!;
    try { await navigator.clipboard.writeText(capsule.cliCommand); } catch {}
    btn.textContent = 'Copied ✓';
    setTimeout(() => (btn.textContent = 'Copy Solana CLI'), 1600);
  };

  const keyEl = document.getElementById('geminiKey') as HTMLInputElement;
  keyEl.oninput = () => { state.geminiKey = keyEl.value; };

  document.getElementById('runGeminiBtn')!.onclick = async () => {
    const key = keyEl.value.trim();
    if (!key) {
      state.geminiStatus = 'preview';
      state.geminiError = '';
      state.geminiOutput = buildDeterministicPreviewSynthesis(state.archive);
      render();
      return;
    }
    state.geminiStatus = 'loading';
    state.geminiError = '';
    render();
    try {
      state.geminiOutput = await runGeminiSynthesis(state.archive, key);
      state.geminiStatus = 'live';
    } catch (err) {
      state.geminiStatus = 'error';
      state.geminiError = err instanceof Error ? err.message : 'Gemini request failed';
    }
    render();
  };
}

render();
void hydrateAll('JokerZeng');
