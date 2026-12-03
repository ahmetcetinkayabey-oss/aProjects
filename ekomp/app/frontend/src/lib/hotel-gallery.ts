import type { GalleryImage } from "./facility-images";

/** Dosya adından galeri açıklaması üretir. Yeni fotoğraf eklerken buraya bir satır eklemek yeter. */
const CAPTIONS: Record<string, [string, string]> = {
  "dis-gorsel": ["Otelin dış görünümü", "Hotel exterior"],
  banyo: ["Banyo", "Bathroom"],
  "kapali-havuz": ["Kapalı havuz", "Indoor pool"],
  "havuz-cam-tavan": ["Cam tavanlı havuz", "Glass-roof pool"],
  fitness: ["Fitness salonu", "Fitness room"],
  sauna: ["Sauna", "Sauna"],
  hamam: ["Hamam", "Turkish bath"],
  masaj: ["Masaj", "Massage"],
  "kayak-odasi": ["Kayak odası", "Ski room"],
  lobi: ["Lobi", "Lobby"],
  bar: ["Bar", "Bar"],
  restoran: ["Restoran", "Restaurant"],
  "ana-restoran": ["Ana restoran", "Main restaurant"],
  "restoran-salon": ["Restoran salonu", "Restaurant hall"],
  kafe: ["Kafe", "Café"],
  "secret-bar": ["Secret Bar", "Secret Bar"],
  "kestane-restaurant": ["Kestane Restaurant", "Kestane Restaurant"],
  "spa-odasi": ["Spa odası", "Spa room"],
  "cocuk-kulubu": ["Çocuk kulübü", "Kids club"],
  "toplanti-salonu": ["Toplantı salonu", "Meeting hall"],
  "balo-salonu": ["Balo salonu", "Ballroom"],
  "cam-koridor": ["Cam koridor", "Glass corridor"],
  "kapsul-evler": ["Kapsül evler", "Capsule houses"],
  "bungalov-gece": ["Bungalovlar, gece", "Bungalows at night"],
  "deluxe-oda": ["Deluxe oda", "Deluxe room"],
  "standart-oda": ["Standart oda", "Standard room"],
  "king-yatak": ["King süit yatak odası", "King suite bedroom"],
  "king-salon": ["King süit oturma alanı", "King suite living area"],
  "dubleks-yatak": ["Dubleks süit yatak odası", "Duplex suite bedroom"],
  kestane: ["Kestane Restaurant", "Kestane Restaurant"],
  "bar-salon": ["Bar salonu", "Bar lounge"],
  lounge: ["Lounge", "Lounge"],
  "somine-lounge": ["Şömineli lounge", "Fireplace lounge"],
  "cocuk-oyun": ["Çocuk oyun alanı", "Kids play area"],
};

export function hotelGallery(srcs: string[]): GalleryImage[] {
  return srcs.map((src, i) => {
    const key = (src.split("/").pop() ?? "").replace(/\.[a-z]+$/i, "");
    const base = key.replace(/-\d+$/, "");
    const n = /-(\d+)$/.exec(key)?.[1];
    const hit = CAPTIONS[key] ?? CAPTIONS[base];
    if (!hit) return { src, tr: `Fotoğraf ${i + 1}`, en: `Photo ${i + 1}` };
    const sfx = n && !CAPTIONS[key] ? ` ${n}` : "";
    return { src, tr: hit[0] + sfx, en: hit[1] + sfx };
  });
}
