/**
 * Koddaki sabit (TR/EN) metinler için kararlı bir panel anahtarı üretir: "txt." + Türkçe metnin 32 bit FNV-1a özeti.
 * Hem tarayıcıda (L / useL) hem de metinleri tarayan betikte (scripts/extract-texts.mjs) aynı işlev kullanılır.
 */
export function textKey(tr: string): string {
  let h = 0x811c9dc5;
  for (let i = 0; i < tr.length; i++) {
    h ^= tr.charCodeAt(i);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return `txt.${h.toString(16).padStart(8, "0")}`;
}
