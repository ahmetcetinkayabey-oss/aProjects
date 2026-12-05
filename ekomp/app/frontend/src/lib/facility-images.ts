import { assetUrl } from "./api";
import type { Facility } from "./types";

/** Yönetim panelinden görsel yüklenmemiş tesisler için her tesisin branşına uygun varsayılan fotoğraflar. */
const IMAGE_BY_SLUG: Record<string, string> = {
  "yuzme-havuzu": "/images/yuzme-havuzu.jpg",
  "futbol-sahalari": "/images/facility-futbol.jpg",
  "buz-curling-arenasi": "/images/curling-salonu-ici-hd.jpg",
  "dovus-sporlari-tohm": "/images/guresler-minder.jpg",
  "atletizm-kros": "/images/atletizm-pist.jpg",
  "salon-sporlari": "/images/salon-erzurum.jpg",
  "judo-salonu": "/images/judo.jpg",
  "kayak-snowboard": "/images/kayak-gondol-manzara.jpg",
  "kayakla-atlama": "/images/atlama-kuleleri-kis.jpg",
  "buz-hokeyi-pateni": "/images/buz-arenasi-erzurum-hd.jpg",
};

export type GalleryImage = { src: string; tr: string; en: string };

/**
 * Tesis detay sayfasındaki galeriye eklenen ek fotoğraflar (ana görselden sonra).
 * Açıklamalar yalnızca fotoğrafta görünen şeyi anlatır; tesise dair iddia taşımaz.
 * Başka bir şehre/organizasyona ait yazı ve marka içeren fotoğraflar bu listeye alınmaz.
 */
const GALLERY_BY_SLUG: Record<string, GalleryImage[]> = {
  "yuzme-havuzu": [
    { src: "/images/yuzme-tabela.jpg", tr: "Erzurum-Palandöken Olimpik Yüzme Havuzu girişi", en: "Entrance of the Erzurum-Palandöken Olympic Swimming Pool" },
    { src: "/images/yuzme-kulvar.jpg", tr: "Kulvarlarda antrenman", en: "Training in the lanes" },
    { src: "/images/yuzme-start.jpg", tr: "Start bloklarından dalış", en: "Diving from the starting blocks" },
    { src: "/images/yuzme-dalis.jpg", tr: "Start bloğundan çıkış, çok kulvarlı havuz", en: "A start from the block in the multi-lane pool" },
    { src: "/images/yuzme-bina-giris.jpg", tr: "Havuz binasının girişi", en: "The entrance to the pool building" },
    { src: "/images/yuzme-havuzu-2.jpg", tr: "Olimpik yüzme havuzu kompleksinin dış görünümü", en: "Exterior of the Olympic swimming pool complex" },
  ],
  "futbol-sahalari": [
    { src: "/images/futbol-2.jpg", tr: "Saha ve çevresindeki dağ manzarası, drone görüntüsü", en: "Pitch and the surrounding mountains, drone view" },
    { src: "/images/futbol-3.jpg", tr: "Çim sahalar ve tesis binası, havadan görünüm", en: "Grass pitches and the facility building from above" },
    { src: "/images/futbol-4.jpg", tr: "Yan yana dizili antrenman sahaları", en: "Training pitches laid out side by side" },
    { src: "/images/futbol-5.jpg", tr: "Çok sahalı kampüs ve yerleşim alanına yakınlığı", en: "The multi-pitch campus and its closeness to the city" },
    { src: "/images/futbol-6.jpg", tr: "Yamaca kademeli yerleştirilmiş sahalar", en: "Pitches terraced into the slope" },
    { src: "/images/futbol-7.jpg", tr: "Karlı zirvelerin eteğinde futbol sahaları", en: "Football pitches below snow-capped peaks" },
  ],
  "buz-curling-arenasi": [
    { src: "/images/curling-salonu.jpg", tr: "Curling salonunun dış cephesi", en: "Exterior of the curling hall" },
    { src: "/images/curling-taslar.jpg", tr: "Curling taşları ve hedef alan", en: "Curling stones and the house" },
  ],
  "buz-hokeyi-pateni": [
    { src: "/images/buz-salonu-cephe.jpg", tr: "Buz salonunun dış cephesi", en: "Exterior of the ice hall" },
  ],
  "dovus-sporlari-tohm": [
    { src: "/images/judo.jpg", tr: "Judo müsabakasından bir an", en: "A moment from a judo match" },
  ],
  "atletizm-kros": [
    { src: "/images/atletizm-dag.jpg", tr: "Kros parkurlarının geçtiği yüksek rakımlı dağ yamaçları", en: "High-altitude mountain slopes used for cross-country running" },
  ],
  "judo-salonu": [
    { src: "/images/guresler-minder.jpg", tr: "Minder üzerinde güreş müsabakası", en: "A wrestling bout on the mat" },
  ],
  "kayak-snowboard": [
    { src: "/images/kayak-teleferik-merkez.jpg", tr: "Telesiyej hattı ve pist başındaki tesisler", en: "The chairlift line and facilities at the foot of the slopes" },
    { src: "/images/kayak-kayakcilar.jpg", tr: "Kayakçılarla dolu pistler", en: "Slopes full of skiers" },
    { src: "/images/kayak-iki-kayakci.jpg", tr: "Geniş ve açık pistlerde kayak", en: "Skiing on wide, open slopes" },
    { src: "/images/kayak-hava-gorunumu.jpg", tr: "Palandöken kayak alanının havadan görünümü", en: "Aerial view of the Palandöken ski area" },
    { src: "/images/kayak-gece.jpg", tr: "Gece aydınlatmalı pistler ve konaklama tesisleri", en: "Floodlit slopes and lodging at night" },
    { src: "/images/kayak-otel-kar.jpg", tr: "Karla kaplı yamaçta pist başı tesisi", en: "A lodge on the snow-covered slope" },
    { src: "/images/kayak-pist.jpg", tr: "Karla kaplı yamaçlar ve çam ağaçları", en: "Snow-covered slopes and pine trees" },
    { src: "/images/palandoken-yaz-teleferik.jpg", tr: "Yazın Palandöken: teleferik hattı ve vadi", en: "Palandöken in summer: the gondola line and valley" },
  ],
  "kayakla-atlama": [
    { src: "/images/atlama-kuleleri-kiremitlik.jpg", tr: "Atlama kuleleri ve rampa, yaz görünümü", en: "Ski jumping towers and in-run, summer view" },
    { src: "/images/kayakla-atlama.jpg", tr: "Atlama kulesi, rampa ve gözetleme platformları", en: "Jumping hill, in-run and viewing platforms" },
    { src: "/images/atlama-kule-cikis.jpg", tr: "Kuleden aşağıya bakış: rampa ve iniş alanı", en: "Looking down from the tower: in-run and landing area" },
    { src: "/images/haber-atlama-kuleleri.jpg", tr: "Atlama tesisi, yüksek noktadan genel görünüm", en: "Ski jumping complex seen from a high vantage point" },
    { src: "/images/atlama-manzara.jpg", tr: "Karlı parkın ardında atlama kuleleri", en: "Ski jumping towers beyond the snowy park" },
  ],
};

export function facilityImage(facility: Facility): string | undefined {
  return assetUrl(facility.imageUrl) ?? IMAGE_BY_SLUG[facility.slug];
}

/** Ana görsel hariç, tesisin ek fotoğrafları (aynı görsel iki kez gösterilmez). */
export function facilityGallery(facility: Facility): GalleryImage[] {
  const hero = facilityImage(facility);
  return (GALLERY_BY_SLUG[facility.slug] ?? []).filter((g) => g.src !== hero);
}

/**
 * Tesis sayfasının üst bandında gösterilecek görsel: ana görselden farklı olması için galerinin ilk fotoğrafı,
 * yoksa ana görsel. (Üst band istemci tarafında tesis kaydını bilmez, bu yüzden yalnızca varsayılan görsellerden seçer.)
 */
export function facilityBannerImage(slug: string): string | undefined {
  const hero = IMAGE_BY_SLUG[slug];
  return (GALLERY_BY_SLUG[slug] ?? []).find((g) => g.src !== hero)?.src ?? hero;
}

/** Ana görselin altına yazılacak kısa açıklama (yalnızca varsayılan fotoğraflar için). */
const HERO_CAPTION: Record<string, { tr: string; en: string }> = {
  "yuzme-havuzu": { tr: "Çok kulvarlı olimpik yüzme havuzu", en: "Multi-lane Olympic swimming pool" },
  "futbol-sahalari": { tr: "Futbol sahalarının havadan görünümü", en: "Aerial view of the football pitches" },
  "buz-curling-arenasi": { tr: "Curling salonu: buz pistleri ve tribünler", en: "The curling hall: ice sheets and stands" },
  "dovus-sporlari-tohm": { tr: "Minder üzerinde güreş müsabakası", en: "A wrestling bout on the mat" },
  "atletizm-kros": { tr: "Kırmızı tartan atletizm pisti", en: "Red-surface athletics track" },
  "salon-sporlari": { tr: "Çok amaçlı spor salonu", en: "Multi-purpose sports hall" },
  "judo-salonu": { tr: "Judo müsabakasından bir an", en: "A moment from a judo match" },
  "kayak-snowboard": { tr: "Palandöken'de teleferik hattı ve pistler", en: "Gondola line and slopes at Palandöken" },
  "kayakla-atlama": { tr: "Karla kaplı Kiremitliktepe kayakla atlama kuleleri", en: "Snow-covered Kiremitliktepe ski jumping towers" },
  "buz-hokeyi-pateni": { tr: "Buz pateni ve hokey arenasının içi", en: "Inside the ice skating and hockey arena" },
};

export function facilityHeroCaption(facility: Facility): { tr: string; en: string } | undefined {
  if (assetUrl(facility.imageUrl)) return undefined;
  return HERO_CAPTION[facility.slug];
}
