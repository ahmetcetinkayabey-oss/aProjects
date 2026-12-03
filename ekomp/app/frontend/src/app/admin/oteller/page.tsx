"use client";

import { useCallback, useEffect, useState, type ReactNode } from "react";
import { Field, ImageField, Notice, PageHeading, btnDanger, btnGhost, btnPrimary, inputClass } from "@/components/admin/admin-ui";
import { adminFetch, getToken } from "@/lib/admin-api";
import { HOTELS, type Bi, type Hotel, type HotelRoom, type HotelSection } from "@/lib/hotels";
import { SUPPORTED_ICONS } from "@/lib/icons";

const clone = <T,>(v: T): T => JSON.parse(JSON.stringify(v)) as T;
const emptyBi = (): Bi => ({ tr: "", en: "" });
const same = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);

function Card({ title, hint, children }: { title: string; hint?: string; children: ReactNode }) {
  return (
    <section className="space-y-space-md border border-surface-container-highest bg-white p-space-lg">
      <div>
        <h2 className="font-headline-md text-xl font-extrabold text-on-surface">{title}</h2>
        {hint ? <p className="mt-1 text-sm text-on-surface-variant">{hint}</p> : null}
      </div>
      {children}
    </section>
  );
}

function BiInput({ label, value, onChange, multiline }: { label: string; value: Bi; onChange: (v: Bi) => void; multiline?: boolean }) {
  const Tag = multiline ? "textarea" : "input";
  return (
    <div className="grid gap-space-sm md:grid-cols-2">
      {(["tr", "en"] as const).map((lng) => (
        <Field key={lng} label={`${label} · ${lng === "tr" ? "Türkçe" : "English"}`}>
          <Tag
            className={inputClass}
            value={value[lng]}
            rows={multiline ? 3 : undefined}
            onChange={(e) => onChange({ ...value, [lng]: e.target.value })}
          />
        </Field>
      ))}
    </div>
  );
}

function IconInput({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const unknown = value !== "" && !(SUPPORTED_ICONS as readonly string[]).includes(value);
  return (
    <Field label="Simge" hint={unknown ? "Bu simge sitede yüklü değil; listeden seçin." : "Listeden seçin."}>
      <input className={inputClass} list="icon-list" value={value} onChange={(e) => onChange(e.target.value)} />
    </Field>
  );
}

function ListHeader({ onAdd, addLabel }: { onAdd: () => void; addLabel: string }) {
  return (
    <button type="button" className={btnGhost} onClick={onAdd}>
      + {addLabel}
    </button>
  );
}

function Row({ children, onRemove }: { children: ReactNode; onRemove: () => void }) {
  return (
    <div className="space-y-space-sm border border-surface-container-high bg-surface-container-low p-space-md">
      {children}
      <button type="button" className={btnDanger} onClick={onRemove}>
        Sil
      </button>
    </div>
  );
}

/** Satır başına bir madde: Türkçe ve İngilizce kutular aynı sırada eşleşir. */
function LinesInput({ label, items, onChange }: { label: string; items: Bi[]; onChange: (v: Bi[]) => void }) {
  const toText = (lng: "tr" | "en") => items.map((i) => i[lng]).join("\n");
  function set(lng: "tr" | "en", text: string) {
    const lines = text.split("\n");
    const other = lng === "tr" ? "en" : "tr";
    onChange(lines.map((line, idx) => ({ [lng]: line, [other]: items[idx]?.[other] ?? "" }) as unknown as Bi));
  }
  return (
    <div className="grid gap-space-sm md:grid-cols-2">
      {(["tr", "en"] as const).map((lng) => (
        <Field key={lng} label={`${label} · ${lng === "tr" ? "Türkçe" : "English"}`} hint="Her satır bir madde. İki dilde aynı sırada yazın.">
          <textarea className={inputClass} rows={4} value={toText(lng)} onChange={(e) => set(lng, e.target.value)} />
        </Field>
      ))}
    </div>
  );
}

export default function HotelsAdminPage() {
  const [overrides, setOverrides] = useState<Record<string, Hotel>>({});
  const [slug, setSlug] = useState(HOTELS[0].slug);
  const [draft, setDraft] = useState<Hotel>(clone(HOTELS[0]));
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  const base = HOTELS.find((h) => h.slug === slug) ?? HOTELS[0];
  const saved: Hotel = overrides[slug] ?? base;
  const dirty = !same(draft, saved);
  const customized = !!overrides[slug];

  const load = useCallback(() => {
    adminFetch<Record<string, Hotel>>("/admin/hotels")
      .then((o) => {
        setOverrides(o);
        setDraft(clone(o[HOTELS[0].slug] ?? HOTELS[0]));
      })
      .catch((e: Error) => setError(e.message))
      .finally(() => setLoading(false));
  }, []);
  useEffect(load, [load]);

  function selectHotel(next: string) {
    if (next === slug) return;
    if (dirty && !window.confirm("Kaydedilmemiş değişiklikler var, atılsın mı?")) return;
    setSlug(next);
    setDraft(clone(overrides[next] ?? HOTELS.find((h) => h.slug === next) ?? HOTELS[0]));
    setMessage("");
    setError("");
  }

  function patch(p: Partial<Hotel>) {
    setMessage("");
    setDraft((d) => ({ ...d, ...p }));
  }

  async function refreshSite() {
    await fetch("/api/revalidate-content", { method: "POST", headers: { Authorization: `Bearer ${getToken() ?? ""}` } }).catch(() => undefined);
  }

  async function save() {
    setSaving(true);
    setError("");
    try {
      await adminFetch(`/admin/hotels/${slug}`, { method: "PUT", body: JSON.stringify(draft) });
      await refreshSite();
      setOverrides((o) => ({ ...o, [slug]: clone(draft) }));
      setMessage("Otel bilgisi kaydedildi. Değişiklik sitede birkaç saniye içinde görünür.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Kaydedilemedi.");
    } finally {
      setSaving(false);
    }
  }

  async function resetToDefault() {
    if (!window.confirm("Bu otelin panelde yaptığınız tüm değişiklikleri silinsin ve varsayılan bilgi geri gelsin mi?")) return;
    setSaving(true);
    setError("");
    try {
      await adminFetch(`/admin/hotels/${slug}`, { method: "DELETE" });
      await refreshSite();
      setOverrides((o) => {
        const next = { ...o };
        delete next[slug];
        return next;
      });
      setDraft(clone(base));
      setMessage("Varsayılan bilgiye dönüldü.");
    } catch (e) {
      setError(e instanceof Error ? e.message : "İşlem başarısız.");
    } finally {
      setSaving(false);
    }
  }

  const setRoom = (i: number, p: Partial<HotelRoom>) => patch({ rooms: draft.rooms.map((r, k) => (k === i ? { ...r, ...p } : r)) });
  const setSection = (i: number, p: Partial<HotelSection>) => patch({ sections: draft.sections.map((s, k) => (k === i ? { ...s, ...p } : s)) });

  return (
    <div className="space-y-space-lg pb-24">
      <PageHeading
        title="Anlaşmalı Oteller"
        subtitle="Otellerin sitedeki kartlarını ve detay sayfalarını buradan düzenleyin: tanıtım, iletişim, oda tipleri, olanaklar, fotoğraflar."
      />
      <datalist id="icon-list">
        {SUPPORTED_ICONS.map((i) => (
          <option key={i} value={i} />
        ))}
      </datalist>

      {error ? <Notice kind="error">{error}</Notice> : null}
      {message ? <Notice kind="success">{message}</Notice> : null}

      <div className="flex flex-wrap gap-2">
        {HOTELS.map((h) => (
          <button
            key={h.slug}
            type="button"
            onClick={() => selectHotel(h.slug)}
            className={`border px-space-md py-space-sm text-sm font-bold ${h.slug === slug ? "border-primary bg-primary-container text-on-primary-container" : "border-surface-container-highest bg-white"}`}
          >
            {h.name}
            {overrides[h.slug] ? <span className="ml-2 text-xs opacity-70">(düzenlendi)</span> : null}
          </button>
        ))}
      </div>

      {loading ? (
        <p className="text-on-surface-variant">Yükleniyor…</p>
      ) : (
        <>
          <Card title="Temel bilgiler">
            <div className="grid gap-space-sm md:grid-cols-2">
              <Field label="Otel adı">
                <input className={inputClass} value={draft.name} onChange={(e) => patch({ name: e.target.value })} />
              </Field>
              <Field label="Resmî web sitesi">
                <input className={inputClass} value={draft.url} onChange={(e) => patch({ url: e.target.value })} />
              </Field>
              <Field label="Telefon (tel: için, örn. +904423170699)">
                <input className={inputClass} value={draft.phone} onChange={(e) => patch({ phone: e.target.value })} />
              </Field>
              <Field label="Telefon (görünen)">
                <input className={inputClass} value={draft.phoneDisplay} onChange={(e) => patch({ phoneDisplay: e.target.value })} />
              </Field>
              <Field label="WhatsApp (ülke koduyla, boşluksuz)" hint="Boş bırakılırsa düğme görünmez.">
                <input className={inputClass} value={draft.whatsapp ?? ""} onChange={(e) => patch({ whatsapp: e.target.value })} />
              </Field>
              <Field label="E-posta" hint="Boş bırakılırsa gösterilmez.">
                <input className={inputClass} value={draft.email ?? ""} onChange={(e) => patch({ email: e.target.value })} />
              </Field>
              <Field label="ATF sayfası kategorisi" hint="ATF sayfasındaki filtrede hangi başlık altında görüneceği.">
                <select className={inputClass} value={draft.category ?? "ski"} onChange={(e) => patch({ category: e.target.value as "ski" | "camp" | "both" })}>
                  <option value="ski">Pist ve kış oteli</option>
                  <option value="camp">Yüksek irtifa / spor kampı</option>
                  <option value="both">Her ikisi</option>
                </select>
              </Field>
              <Field label="Harita arama metni" hint="Google Haritalar'da aranacak ifade.">
                <input className={inputClass} value={draft.mapQuery} onChange={(e) => patch({ mapQuery: e.target.value })} />
              </Field>
            </div>
            <BiInput label="Adres" value={draft.address} onChange={(address) => patch({ address })} multiline />
            <BiInput label="Kısa tanıtım (kart ve kapak altı)" value={draft.tagline} onChange={(tagline) => patch({ tagline })} multiline />
            <ImageField value={draft.cover ?? ""} onChange={(cover) => patch({ cover })} />
            <p className="text-xs text-on-surface-variant">Kapak boşsa otelin varsayılan fotoğrafı kullanılır.</p>
          </Card>

          <Card title="Otel hakkında" hint="Detay sayfasındaki tanıtım paragrafları.">
            {draft.about.map((p, i) => (
              <Row key={i} onRemove={() => patch({ about: draft.about.filter((_, k) => k !== i) })}>
                <BiInput label={`${i + 1}. paragraf`} value={p} multiline onChange={(v) => patch({ about: draft.about.map((x, k) => (k === i ? v : x)) })} />
              </Row>
            ))}
            <ListHeader addLabel="Paragraf ekle" onAdd={() => patch({ about: [...draft.about, emptyBi()] })} />
          </Card>

          <Card title="Öne çıkan bilgiler" hint="Detay sayfasındaki küçük kutular (oda sayısı, pist mesafesi, giriş/çıkış saati…).">
            {draft.facts.map((f, i) => (
              <Row key={i} onRemove={() => patch({ facts: draft.facts.filter((_, k) => k !== i) })}>
                <IconInput value={f.icon} onChange={(icon) => patch({ facts: draft.facts.map((x, k) => (k === i ? { ...x, icon } : x)) })} />
                <BiInput label="Başlık" value={f.label} onChange={(label) => patch({ facts: draft.facts.map((x, k) => (k === i ? { ...x, label } : x)) })} />
                <BiInput label="Değer" value={f.value} onChange={(value) => patch({ facts: draft.facts.map((x, k) => (k === i ? { ...x, value } : x)) })} />
              </Row>
            ))}
            <ListHeader addLabel="Bilgi ekle" onAdd={() => patch({ facts: [...draft.facts, { icon: "info", label: emptyBi(), value: emptyBi() }] })} />
          </Card>

          <Card title="Otel olanakları">
            {draft.amenities.map((a, i) => (
              <Row key={i} onRemove={() => patch({ amenities: draft.amenities.filter((_, k) => k !== i) })}>
                <IconInput value={a.icon} onChange={(icon) => patch({ amenities: draft.amenities.map((x, k) => (k === i ? { ...x, icon } : x)) })} />
                <BiInput label="Olanak" value={a.label} onChange={(label) => patch({ amenities: draft.amenities.map((x, k) => (k === i ? { ...x, label } : x)) })} />
              </Row>
            ))}
            <ListHeader addLabel="Olanak ekle" onAdd={() => patch({ amenities: [...draft.amenities, { icon: "check_circle", label: emptyBi() }] })} />
          </Card>

          <Card title="Odalar ve süitler">
            {draft.rooms.map((r, i) => (
              <Row key={i} onRemove={() => patch({ rooms: draft.rooms.filter((_, k) => k !== i) })}>
                <BiInput label="Oda adı" value={r.name} onChange={(name) => setRoom(i, { name })} />
                <div className="grid gap-space-sm md:grid-cols-2">
                  <Field label="Büyüklük (örn. 32 m²)">
                    <input className={inputClass} value={r.size ?? ""} onChange={(e) => setRoom(i, { size: e.target.value })} />
                  </Field>
                </div>
                <BiInput label="Kapasite (örn. 2+1 kişi)" value={r.capacity ?? emptyBi()} onChange={(capacity) => setRoom(i, { capacity })} />
                <BiInput label="Açıklama" value={r.text} multiline onChange={(text) => setRoom(i, { text })} />
                <LinesInput label="Oda özellikleri" items={r.features ?? []} onChange={(features) => setRoom(i, { features })} />
                <ImageField value={r.image} onChange={(image) => setRoom(i, { image })} />
              </Row>
            ))}
            <ListHeader
              addLabel="Oda ekle"
              onAdd={() => patch({ rooms: [...draft.rooms, { name: emptyBi(), text: emptyBi(), features: [], image: draft.cover ?? `/images/oteller/${slug}.jpg` }] })}
            />
          </Card>

          <Card title="Ek bölümler" hint="Restoran, spa, kayak, toplantı gibi bölümler. Bölümün adresi (kimliği) ve fotoğrafları sabit kalır.">
            {draft.sections.map((s, i) => (
              <Row key={s.id} onRemove={() => patch({ sections: draft.sections.filter((_, k) => k !== i) })}>
                <p className="text-xs text-on-surface-variant">Bölüm kimliği: {s.id}</p>
                <IconInput value={s.icon} onChange={(icon) => setSection(i, { icon })} />
                <BiInput label="Başlık" value={s.title} onChange={(title) => setSection(i, { title })} />
                <BiInput label="Açıklama" value={s.text} multiline onChange={(text) => setSection(i, { text })} />
                <LinesInput label="Etiketler" items={s.items ?? []} onChange={(items) => setSection(i, { items })} />
              </Row>
            ))}
          </Card>

          <Card title="Fotoğraf galerisi" hint="Her fotoğrafın adresini yazın ya da yükleyin.">
            {draft.gallery.map((g, i) => (
              <Row key={i} onRemove={() => patch({ gallery: draft.gallery.filter((_, k) => k !== i) })}>
                <ImageField value={g} onChange={(url) => patch({ gallery: draft.gallery.map((x, k) => (k === i ? url : x)) })} />
              </Row>
            ))}
            <ListHeader addLabel="Fotoğraf ekle" onAdd={() => patch({ gallery: [...draft.gallery, ""] })} />
          </Card>

          <div className="fixed inset-x-0 bottom-0 z-40 flex flex-wrap items-center justify-end gap-space-sm border-t bg-white/95 px-space-lg py-space-sm backdrop-blur md:left-[260px]">
            <span className="mr-auto text-sm text-on-surface-variant">{dirty ? "Kaydedilmemiş değişiklik var." : customized ? "Panelde düzenlenmiş." : "Varsayılan bilgi gösteriliyor."}</span>
            {customized ? (
              <button type="button" className={btnDanger} disabled={saving} onClick={resetToDefault}>
                Varsayılana dön
              </button>
            ) : null}
            <button type="button" className={btnGhost} disabled={!dirty || saving} onClick={() => setDraft(clone(saved))}>
              Değişiklikleri at
            </button>
            <button type="button" className={btnPrimary} disabled={!dirty || saving} onClick={save}>
              {saving ? "Kaydediliyor…" : "Kaydet"}
            </button>
          </div>
        </>
      )}
    </div>
  );
}
