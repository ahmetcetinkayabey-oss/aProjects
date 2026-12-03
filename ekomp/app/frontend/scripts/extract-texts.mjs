// Koddaki sabit TR/EN metin çiftlerini tarar ve yönetim panelinde düzenlenebilmeleri için
// src/lib/inline-texts.generated.ts dosyasını üretir. `npm run build` öncesinde otomatik çalışır.
// Kapsam: <L tr="…" en="…" />, l("…", "…") ve nesne alanlarındaki tr/en (labelTr/labelEn, trTitle/enTitle…) çiftleri.
import { readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";
import { textKey } from "../src/lib/text-key.ts";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(root, "src");

const TITLES = {
  "app/page.tsx": "Ana sayfa",
  "app/atf/page.tsx": "ATF World sayfası",
  "app/rezervasyon/page.tsx": "Rezervasyon sayfası",
  "app/rezervasyon/oteller/[slug]/page.tsx": "Otel detay sayfası",
  "app/tesisler/[slug]/page.tsx": "Tesis detay sayfası",
  "app/tesisler/page.tsx": "Tesisler sayfası",
  "app/haberler/[slug]/page.tsx": "Haber detay sayfası",
  "app/hakkimizda/page.tsx": "Hakkımızda sayfası",
  "app/gizlilik/page.tsx": "Gizlilik ve KVKK sayfası",
  "app/not-found.tsx": "Sayfa bulunamadı (404)",
  "app/error.tsx": "Hata sayfası",
  "components/news-list.tsx": "Haberler listesi",
  "components/site-footer.tsx": "Alt bilgi (footer)",
  "components/reservation-cta.tsx": "Ana sayfa · Rezervasyon bölümü",
  "components/feedback-section.tsx": "Geri bildirim formu",
  "components/facilities-showcase.tsx": "Tesis vitrini",
  "components/facts-band.tsx": "Rakamlarla şerit",
  "components/weather-strip.tsx": "Hava durumu şeridi",
  "components/stay-cta.tsx": "Konaklama bölümü",
  "components/intro-section.tsx": "Tanıtım bölümü",
  "components/best-section.tsx": "Öne çıkanlar bölümü",
  "components/atf-countdown.tsx": "ATF geri sayım",
  "components/site-nav-bar.tsx": "Üst menü",
  "components/top-banner.tsx": "Üst görsel alanı",
  "components/forum-section.tsx": "Ana sayfa · Forum bölümü",
  "components/chat-widget.tsx": "Sohbet asistanı",
  "components/atf-hotel-filter.tsx": "ATF otel filtresi",
};

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) {
      if (name === "admin") continue; // yönetim paneli metinleri site metni değildir
      walk(p, out);
    } else if (/\.tsx$/.test(name)) out.push(p);
  }
  return out;
}

const D = String.raw`"((?:[^"\\\n]|\\.)*)"`; // çift tırnaklı metin
const jsStr = (raw) => JSON.parse(`"${raw}"`);
const usable = (s) => s.length > 0 && /\p{L}/u.test(s) && !s.includes("&") && !s.includes("\\");

const found = new Map(); // key -> { key, file, tr, en }
function add(file, tr, en) {
  if (!usable(tr) || en == null) return;
  const key = textKey(tr);
  if (!found.has(key)) found.set(key, { key, file, tr, en });
}

for (const abs of [...walk(join(src, "app")), ...walk(join(src, "components"))]) {
  const file = relative(src, abs).replaceAll("\\", "/");
  const text = readFileSync(abs, "utf8");
  let m;
  // <L tr="…" en="…" />  (JSX metinleri ters eğik çizgi içermez)
  const reL = /<L\s+tr="([^"]*)"\s+en="([^"]*)"/g;
  while ((m = reL.exec(text))) add(file, m[1], m[2]);
  // l("…", "…")
  const reF = new RegExp(String.raw`\bl\(\s*${D}\s*,\s*${D}\s*\)`, "g");
  while ((m = reF.exec(text))) add(file, jsStr(m[1]), jsStr(m[2]));
  // nesne alanları: tr/en, labelTr/labelEn, trTitle/enTitle …
  const reP = new RegExp(String.raw`\b(\w*(?:tr|Tr)\w*)\s*:\s*${D}`, "g");
  while ((m = reP.exec(text))) {
    const name = m[1];
    if (!/(^tr|Tr)/.test(name) && !/tr$/.test(name) && !/Tr/.test(name) && name !== "tr") continue;
    const enName = name.replace(/Tr/, "En").replace(/^tr/, "en").replace(/tr$/, "en");
    if (enName === name) continue;
    const rest = text.slice(reP.lastIndex, reP.lastIndex + 700);
    const e = new RegExp(String.raw`\b${enName}\s*:\s*${D}`).exec(rest);
    if (e) add(file, jsStr(m[2]), jsStr(e[1]));
  }
}

const byFile = new Map();
for (const item of found.values()) {
  if (!byFile.has(item.file)) byFile.set(item.file, []);
  byFile.get(item.file).push(item);
}

const groups = [...byFile.entries()]
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([file, items]) => ({
    id: "txt-" + file.replace(/[^a-z0-9]+/gi, "-").replace(/^-|-$/g, "").toLowerCase(),
    title: "Metinler · " + (TITLES[file] ?? file),
    description: "Bu sayfa veya bölümdeki diğer sabit yazılar. Değiştirdiğiniz metin aynı yazının geçtiği her yerde güncellenir.",
    path: file.startsWith("app/") ? ("/" + file.replace(/^app\//, "").replace(/\/?page\.tsx$/, "").replace(/\[slug\].*$/, "")).replace(/\/$/, "") || "/" : "/",
    fields: items.map((i) => ({
      key: i.key,
      label: i.tr.length > 70 ? i.tr.slice(0, 67) + "…" : i.tr,
      tr: i.tr,
      ...(i.en ? { en: i.en } : {}),
      multiline: i.tr.length > 90 || i.en.length > 90,
    })),
  }));

const out =
  `// OTOMATİK ÜRETİLİR: scripts/extract-texts.mjs (npm run build öncesi çalışır). Elle düzenlemeyin.\n` +
  `import type { ContentGroup } from "./content-registry";\n\n` +
  `export const INLINE_TEXT_GROUPS: ContentGroup[] = ${JSON.stringify(groups, null, 2)};\n`;
writeFileSync(join(src, "lib", "inline-texts.generated.ts"), out);
console.log(`${found.size} sabit metin, ${groups.length} grup`);
