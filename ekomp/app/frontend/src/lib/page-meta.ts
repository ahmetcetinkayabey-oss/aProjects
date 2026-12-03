import type { Metadata } from "next";
import { getContent } from "./api";
import { getRequestLocale } from "./server-locale";
import { SITE_NAME, SITE_NAME_EN } from "./site-url";

interface Text {
  title: string;
  description?: string;
}

/**
 * Sabit sayfalar için dile göre başlık ve açıklama. Canonical/hreflang kök düzende üretilir.
 * `id` verilirse yönetim panelindeki "Arama motoru (SEO)" alanları (seo.<id>.title / seo.<id>.desc) koddaki varsayılanın önüne geçer.
 */
export async function pageMeta(tr: Text, en: Text, id?: string): Promise<Metadata> {
  const isEn = (await getRequestLocale()) === "en";
  const base = isEn ? en : tr;
  let { title, description } = base;
  if (id) {
    const content = await getContent();
    const pick = (key: string) => {
      const o = content[`seo.${id}.${key}`];
      const v = (isEn ? o?.en : o?.tr)?.trim();
      return v || undefined;
    };
    title = pick("title") ?? title;
    description = pick("desc") ?? description;
  }
  return { title: `${title} | ${isEn ? SITE_NAME_EN : SITE_NAME}`, description };
}
