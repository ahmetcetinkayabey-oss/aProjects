"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Notice, PageHeading, btnDanger, btnGhost, btnPrimary } from "@/components/admin/admin-ui";
import { adminFetch, uploadImage } from "@/lib/admin-api";
import { assetUrl } from "@/lib/api";

interface MediaItem {
  id: string;
  url: string;
  name: string;
  mimeType: string;
  size: number;
  createdAt: string;
}

const fmtSize = (n: number) =>
  n >= 1024 * 1024 ? `${(n / 1024 / 1024).toFixed(1)} MB` : `${Math.max(1, Math.round(n / 1024))} KB`;

export default function MediaPage() {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [query, setQuery] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  const load = useCallback(() => {
    adminFetch<MediaItem[]>("/admin/media")
      .then(setItems)
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);
  useEffect(load, [load]);

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setError("");
    setMessage("");
    let ok = 0;
    const failed: string[] = [];
    for (const file of Array.from(files)) {
      try {
        await uploadImage(file);
        ok += 1;
      } catch (e) {
        failed.push(`${file.name}: ${e instanceof Error ? e.message : "yüklenemedi"}`);
      }
    }
    if (failed.length) setError(failed.join(" · "));
    if (ok) setMessage(`${ok} görsel yüklendi.`);
    setBusy(false);
    if (fileRef.current) fileRef.current.value = "";
    load();
  }

  async function copy(item: MediaItem) {
    try {
      await navigator.clipboard.writeText(item.url);
      setMessage("Adres panoya kopyalandı. Tesis, haber veya otel formundaki görsel adresine yapıştırabilirsiniz.");
    } catch {
      setError("Adres kopyalanamadı; görsele sağ tıklayıp adresi kopyalayın.");
    }
  }

  async function remove(item: MediaItem) {
    if (!window.confirm(`"${item.name}" silinsin mi? Bu görseli kullanan sayfalarda görsel kaybolur.`)) return;
    setError("");
    try {
      await adminFetch(`/admin/media/${item.id}`, { method: "DELETE" });
      setMessage("Görsel silindi.");
      load();
    } catch (e) {
      setError(e instanceof Error ? e.message : "Silinemedi.");
    }
  }

  const q = query.trim().toLocaleLowerCase("tr");
  const shown = q ? items.filter((i) => i.name.toLocaleLowerCase("tr").includes(q)) : items;

  return (
    <>
      <PageHeading
        title="Medya Kütüphanesi"
        subtitle="Yüklenen tüm görseller burada. JPG, PNG veya WebP; dosya başına en fazla 8 MB."
      />
      {error ? <Notice kind="error">{error}</Notice> : null}
      {message ? <Notice kind="success">{message}</Notice> : null}

      <div className="mb-space-md flex flex-wrap items-center gap-space-sm">
        <input
          ref={fileRef}
          type="file"
          accept="image/jpeg,image/png,image/webp"
          multiple
          className="hidden"
          onChange={(e) => onFiles(e.target.files)}
        />
        <button type="button" className={btnPrimary} onClick={() => fileRef.current?.click()} disabled={busy}>
          {busy ? "Yükleniyor..." : "Görsel yükle"}
        </button>
        <input
          className="w-full max-w-xs border border-surface-container-highest bg-white px-3 py-2 text-sm"
          placeholder="Dosya adı ara..."
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <span className="text-sm text-on-surface-variant">{items.length} görsel</span>
      </div>

      {loading ? <p className="text-on-surface-variant">Yükleniyor...</p> : null}
      {!loading && shown.length === 0 ? (
        <p className="text-on-surface-variant">
          {items.length === 0
            ? "Henüz görsel yüklenmedi. Bu sayfadan veya tesis, haber, otel formlarından yüklenen görseller burada listelenir."
            : "Aramayla eşleşen görsel yok."}
        </p>
      ) : null}

      <ul className="grid grid-cols-2 gap-space-md md:grid-cols-3 xl:grid-cols-4">
        {shown.map((item) => (
          <li key={item.id} className="flex flex-col border border-surface-container-highest bg-white">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={assetUrl(item.url)} alt={item.name} loading="lazy" className="aspect-[4/3] w-full object-cover" />
            <div className="flex flex-1 flex-col gap-1 p-space-sm">
              <p className="truncate text-sm font-semibold text-on-surface" title={item.name}>
                {item.name}
              </p>
              <p className="text-xs text-on-surface-variant">
                {fmtSize(item.size)} · {new Date(item.createdAt).toLocaleDateString("tr-TR")}
              </p>
              <div className="mt-auto flex gap-space-xs pt-space-xs">
                <button type="button" className={`${btnGhost} flex-1`} onClick={() => copy(item)}>
                  Adresi kopyala
                </button>
                <button type="button" className={btnDanger} onClick={() => remove(item)} aria-label={`${item.name} sil`}>
                  Sil
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
