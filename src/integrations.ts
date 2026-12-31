import {
  ArchiveData,
  GEMINI_MODEL,
  JOKERZENG_2026_SHIPS,
  ShippedProject,
  buildCuratedArchive,
  buildGeminiRetrospectivePrompt,
  computeLanguageBreakdown,
} from './archive';

export interface SolanaDevnetStatus {
  source: 'live-devnet' | 'offline-fallback';
  endpoint: string;
  slot: number;
  blockHeight: number;
  epoch: number;
}

export const SOLANA_DEVNET_RPC = 'https://api.devnet.solana.com';

export async function fetchSolanaDevnetStatus(): Promise<SolanaDevnetStatus> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);
  try {
    const res = await fetch(SOLANA_DEVNET_RPC, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ jsonrpc: '2.0', id: 1, method: 'getEpochInfo', params: [] }),
      signal: controller.signal,
    });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const data = (await res.json()) as {
      result?: { absoluteSlot: number; blockHeight: number; epoch: number };
    };
    if (!data.result) throw new Error('Missing Solana getEpochInfo result');
    return {
      source: 'live-devnet',
      endpoint: SOLANA_DEVNET_RPC,
      slot: data.result.absoluteSlot,
      blockHeight: data.result.blockHeight,
      epoch: data.result.epoch,
    };
  } catch {
    return {
      source: 'offline-fallback',
      endpoint: SOLANA_DEVNET_RPC,
      slot: 412890120,
      blockHeight: 398412055,
      epoch: 955,
    };
  } finally {
    clearTimeout(timer);
  }
}

interface GitHubRepoApi {
  name: string;
  description: string | null;
  language: string | null;
  html_url: string;
  homepage: string | null;
  stargazers_count: number;
  pushed_at: string;
  fork: boolean;
}

export async function fetchGitHubArchive(handle: string): Promise<ArchiveData> {
  const cleanHandle = handle.trim() || 'JokerZeng';
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(cleanHandle)}/repos?sort=updated&per_page=18`,
      { signal: controller.signal },
    );
    if (!res.ok) throw new Error(`GitHub API HTTP ${res.status}`);
    const repos = (await res.json()) as GitHubRepoApi[];
    const own = repos.filter((r) => !r.fork);
    const totalStars = own.reduce((sum, r) => sum + (r.stargazers_count || 0), 0);

    if (cleanHandle.toLowerCase() === 'jokerzeng') {
      return {
        handle: 'JokerZeng',
        year: 2026,
        location: 'Japan',
        source: 'curated+github',
        projects: JOKERZENG_2026_SHIPS,
        totalPublicRepos: Math.max(own.length, JOKERZENG_2026_SHIPS.length),
        totalStars,
        topLanguages: computeLanguageBreakdown(JOKERZENG_2026_SHIPS),
      };
    }

    const mapped: ShippedProject[] = own.slice(0, 8).map((r) => ({
      id: r.name.toLowerCase().replace(/[^a-z0-9-]/g, '-'),
      name: r.name,
      date: (r.pushed_at || '2026-12-31').slice(0, 10),
      category: 'AI & Agents',
      language: r.language || 'Code',
      summary: r.description || 'Public open-source repository shipped on GitHub.',
      lesson: `Updated ${(r.pushed_at || '2026-12-31').slice(0, 10)} · ${r.stargazers_count} stars.`,
      repoUrl: r.html_url,
      demoUrl: r.homepage || r.html_url,
      verifiedMetric: `★ ${r.stargazers_count} · ${r.language || 'Multi-lang'}`,
    }));

    return {
      handle: cleanHandle,
      year: 2026,
      location: 'Global',
      source: 'live-github',
      projects: mapped.length ? mapped : JOKERZENG_2026_SHIPS,
      totalPublicRepos: own.length,
      totalStars,
      topLanguages: computeLanguageBreakdown(mapped.length ? mapped : JOKERZENG_2026_SHIPS),
    };
  } catch {
    return buildCuratedArchive(cleanHandle);
  } finally {
    clearTimeout(timer);
  }
}

export async function runGeminiSynthesis(archive: ArchiveData, apiKey: string): Promise<string> {
  const prompt = buildGeminiRetrospectivePrompt(archive);
  const url = `https://generativelanguage.googleapis.com/v1beta/models/${GEMINI_MODEL}:generateContent?key=${encodeURIComponent(apiKey.trim())}`;
  const res = await fetch(url, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      contents: [{ parts: [{ text: prompt }] }],
      generationConfig: { temperature: 0.55, maxOutputTokens: 450 },
    }),
  });
  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Gemini API ${res.status}: ${errText.slice(0, 180)}`);
  }
  const json = (await res.json()) as {
    candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
  };
  const text = json.candidates?.[0]?.content?.parts?.[0]?.text?.trim();
  if (!text) throw new Error('Gemini returned empty response');
  return text;
}
