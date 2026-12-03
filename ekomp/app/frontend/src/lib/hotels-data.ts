import { assetUrl, getHotelOverrides } from "./api";
import { HOTELS, type Hotel } from "./hotels";

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === "object" && !Array.isArray(v);

/**
 * Kodlardaki varsayılan otelin üstüne yönetim panelinde kaydedilen bilgiyi uygular.
 * Panelden gelen alan eksik ya da yanlış türdeyse o alan için varsayılan kullanılır (sayfa hiçbir zaman boş kalmaz).
 */
function merge(base: Hotel, o: unknown): Hotel {
  if (!isObj(o)) return base;
  const out: Record<string, unknown> = { ...base };
  for (const key of Object.keys(base) as (keyof Hotel)[]) {
    const v = o[key];
    if (v === undefined || v === null) continue;
    const def = base[key];
    if (Array.isArray(def)) {
      if (Array.isArray(v) && v.length > 0) out[key] = v;
    } else if (typeof def === "string") {
      if (typeof v === "string" && v.trim()) out[key] = v;
    } else if (isObj(def)) {
      if (isObj(v) && typeof v.tr === "string" && typeof v.en === "string") out[key] = v;
    }
  }
  // İsteğe bağlı alanlar (varsayılanda olmayabilir)
  for (const key of ["whatsapp", "email", "focus", "cover"] as const) {
    if (typeof o[key] === "string") out[key] = (o[key] as string).trim() || undefined;
  }
  if (o.category === "ski" || o.category === "camp" || o.category === "both") out.category = o.category;
  out.slug = base.slug;
  const hotel = out as unknown as Hotel;
  // Panelden yüklenen görseller (/uploads/...) backend adresinden servis edilir.
  const fix = (u: string) => assetUrl(u) ?? u;
  if (hotel.cover) hotel.cover = fix(hotel.cover);
  hotel.rooms = hotel.rooms.map((r) => ({ ...r, image: fix(r.image) }));
  hotel.gallery = hotel.gallery.map(fix);
  hotel.sections = hotel.sections.map((s) => (s.images ? { ...s, images: s.images.map(fix) } : s));
  return hotel;
}

export async function getHotels(): Promise<Hotel[]> {
  const overrides = await getHotelOverrides();
  return HOTELS.map((h) => merge(h, overrides[h.slug]));
}

export async function getHotelBySlug(slug: string): Promise<Hotel | undefined> {
  return (await getHotels()).find((h) => h.slug === slug);
}
