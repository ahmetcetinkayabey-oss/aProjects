import { afterEach, describe, expect, it, vi } from 'vitest';
import { BadGatewayException, ServiceUnavailableException } from '@nestjs/common';
import { ReviewService } from './review.service.js';
import type { AiService } from './ai.service.js';

const ai = (over: Partial<AiService> = {}) =>
  ({ enabled: true, generate: vi.fn(async () => 'gemini ok'), ...over }) as unknown as AiService;
const claudeReply = (text: string, ok = true, status = 200) =>
  vi.fn(async () => ({ ok, status, json: async () => ({ content: [{ type: 'text', text }] }) }) as unknown as Response);

describe('ReviewService', () => {
  const saved = process.env.ANTHROPIC_API_KEY;
  afterEach(() => {
    vi.unstubAllGlobals();
    if (saved === undefined) delete process.env.ANTHROPIC_API_KEY;
    else process.env.ANTHROPIC_API_KEY = saved;
  });

  it('Claude anahtarı yoksa açık bir hata verir', async () => {
    delete process.env.ANTHROPIC_API_KEY;
    await expect(new ReviewService(ai()).review('a.ts', 'x')).rejects.toBeInstanceOf(ServiceUnavailableException);
  });

  it('iki modelin cevabını birlikte döndürür', async () => {
    process.env.ANTHROPIC_API_KEY = 'k';
    vi.stubGlobal('fetch', claudeReply('claude ok'));
    const r = await new ReviewService(ai()).review('a.ts', 'x');
    expect(r).toEqual({ claude: 'claude ok', gemini: 'gemini ok', geminiError: null });
  });

  it('Gemini düşerse Claude sonucunu yine verir', async () => {
    process.env.ANTHROPIC_API_KEY = 'k';
    vi.stubGlobal('fetch', claudeReply('claude ok'));
    const failing = ai({
      generate: vi.fn(async () => {
        throw new Error('kota');
      }),
    });
    const r = await new ReviewService(failing).review('a.ts', 'x');
    expect(r.claude).toBe('claude ok');
    expect(r.gemini).toBeNull();
    expect(r.geminiError).toBe('kota');
  });

  it('Claude kotası dolarsa 503, diğer hatalarda 502 verir', async () => {
    process.env.ANTHROPIC_API_KEY = 'k';
    vi.stubGlobal('fetch', claudeReply('', false, 429));
    await expect(new ReviewService(ai()).review('a.ts', 'x')).rejects.toBeInstanceOf(ServiceUnavailableException);
    vi.stubGlobal('fetch', claudeReply('', false, 500));
    await expect(new ReviewService(ai()).review('a.ts', 'x')).rejects.toBeInstanceOf(BadGatewayException);
  });
});
