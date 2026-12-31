import { describe, expect, it } from 'vitest';
import {
  SOLANA_MEMO_MAX_BYTES,
  SOLANA_MEMO_PROGRAM_ID,
  buildCuratedArchive,
  buildDeterministicPreviewSynthesis,
  buildGeminiRetrospectivePrompt,
  buildSolanaMemoCapsule,
  canonicalizeArchive,
  sha256Hex,
} from './archive';

describe('2026 Ship Vault archive hashing & Solana Memo capsule', () => {
  it('computes RFC/NIST-exact SHA-256 hex digest', () => {
    expect(sha256Hex('abc')).toBe(
      'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad',
    );
    expect(sha256Hex('')).toBe(
      'e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
    );
  });

  it('produces deterministic canonical JSON regardless of input project order', () => {
    const a = buildCuratedArchive('JokerZeng');
    const b = { ...a, projects: [...a.projects].reverse() };
    expect(canonicalizeArchive(a)).toBe(canonicalizeArchive(b));
    expect(buildSolanaMemoCapsule(a).digestSha256).toBe(buildSolanaMemoCapsule(b).digestSha256);
  });

  it('encodes a valid Solana Memo Program payload under 566 UTF-8 bytes', () => {
    const archive = buildCuratedArchive('JokerZeng');
    const capsule = buildSolanaMemoCapsule(archive, 'Shipped from Japan in Dec 2026!');
    expect(capsule.programId).toBe(SOLANA_MEMO_PROGRAM_ID);
    expect(capsule.withinLimit).toBe(true);
    expect(capsule.byteLength).toBeLessThanOrEqual(SOLANA_MEMO_MAX_BYTES);
    expect(capsule.memoText).toContain('DEV2026|user=JokerZeng|ships=6|sha256=');
    expect(capsule.cliCommand).toContain('solana transfer --url devnet');
  });

  it('builds structured Google Gemini retrospective prompt and offline preview', () => {
    const archive = buildCuratedArchive('JokerZeng');
    const prompt = buildGeminiRetrospectivePrompt(archive);
    expect(prompt).toContain('JokerZeng');
    expect(prompt).toContain('VeriOps');
    expect(prompt).toContain('rETH Clarity');

    const preview = buildDeterministicPreviewSynthesis(archive);
    expect(preview).toContain('2026 Builder DNA');
    expect(preview).toContain('Q1 2027');
  });
});
