"use client";

import { useState, type FormEvent } from "react";
import { Field, Notice, PageHeading, btnPrimary, inputClass } from "@/components/admin/admin-ui";
import { adminFetch } from "@/lib/admin-api";

interface ReviewResult {
  claude: string;
  gemini: string | null;
  geminiError: string | null;
}

const MAX = 60000;

function Panel({ title, text }: { title: string; text: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    } catch {
      /* pano erişimi yoksa metin zaten seçilebilir */
    }
  }
  return (
    <section className="border border-surface-container-highest bg-white">
      <header className="flex items-center justify-between border-b border-surface-container-highest px-space-md py-space-sm">
        <h2 className="font-label-caps text-label-caps text-on-surface uppercase">{title}</h2>
        <button type="button" onClick={copy} className="text-sm text-primary underline">
          {copied ? "Kopyalandı" : "Kopyala"}
        </button>
      </header>
      <pre className="max-h-[60vh] overflow-auto p-space-md text-sm leading-relaxed whitespace-pre-wrap text-on-surface">
        {text}
      </pre>
    </section>
  );
}

/** Claude kodu inceler, Gemini bulguları doğrular. Hiçbir dosya değiştirilmez; sonuç yalnızca ekranda gösterilir. */
export default function CodeReviewPage() {
  const [name, setName] = useState("");
  const [code, setCode] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<ReviewResult | null>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    if (!code.trim()) {
      setError("İncelenecek kodu yapıştırın.");
      return;
    }
    setBusy(true);
    setError("");
    setResult(null);
    try {
      setResult(
        await adminFetch<ReviewResult>("/admin/ai/review", {
          method: "POST",
          body: JSON.stringify({ name: name.trim() || "kod.txt", code }),
        }),
      );
    } catch (err) {
      setError(err instanceof Error ? err.message : "İnceleme başarısız.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div>
      <PageHeading
        title="Kod İnceleme"
        subtitle="Claude kodu inceler ve düzeltir, Gemini bulguları doğrular. Dosyalar değiştirilmez."
      />
      <form onSubmit={onSubmit} className="space-y-space-md">
        <Field label="Dosya adı" hint="Yalnızca bağlam içindir, örneğin app.service.ts">
          <input className={inputClass} value={name} maxLength={200} onChange={(e) => setName(e.target.value)} />
        </Field>
        <Field label="Kod" hint={`${code.length.toLocaleString("tr-TR")} / ${MAX.toLocaleString("tr-TR")} karakter`}>
          <textarea
            className={`${inputClass} min-h-72 font-mono text-sm`}
            value={code}
            maxLength={MAX}
            onChange={(e) => setCode(e.target.value)}
            spellCheck={false}
          />
        </Field>
        <p className="text-sm text-on-surface-variant">
          Gizli bilgi (şifre, API anahtarı) içeren kodu yapıştırmayın: içerik Anthropic ve Google servislerine gönderilir.
        </p>
        {error ? <Notice kind="error">{error}</Notice> : null}
        <button type="submit" disabled={busy} className={btnPrimary}>
          {busy ? "İnceleniyor… (bir dakika sürebilir)" : "İncele"}
        </button>
      </form>

      {result ? (
        <div className="mt-space-lg grid gap-space-md lg:grid-cols-2">
          <Panel title="Claude: bulgular ve düzeltilmiş kod" text={result.claude} />
          {result.gemini ? (
            <Panel title="Gemini: denetim ve karar" text={result.gemini} />
          ) : (
            <Notice kind="error">Gemini denetimi alınamadı: {result.geminiError}</Notice>
          )}
        </div>
      ) : null}
    </div>
  );
}
