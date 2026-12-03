// Claude yazar, Gemini denetler. Kullanım:
//   node scripts/ai-review.mjs <dosya> [--out klasor]
// Sonuç scripts/ai-review-out/ altına yazılır; kaynak dosyaya DOKUNULMAZ.
// Gerekli: ANTHROPIC_API_KEY (zorunlu), GEMINI_API_KEY (ikinci aşama için).
// Dikkat: dosya içeriği Anthropic ve Google API'lerine gönderilir.
import 'dotenv/config';
import fs from 'node:fs';
import path from 'node:path';
import { GoogleGenAI } from '@google/genai';

const args = process.argv.slice(2);
const outIdx = args.indexOf('--out');
const outDir = path.resolve(outIdx >= 0 ? args.splice(outIdx, 2)[1] : 'scripts/ai-review-out');
const target = args[0];
if (!target) {
  console.error('Kullanım: node scripts/ai-review.mjs <dosya> [--out klasor]');
  process.exit(1);
}
const file = path.resolve(target);
const base = path.basename(file);
if (/^\.env/i.test(base) || /(secret|credential|\.pem|\.key)/i.test(base)) {
  console.error(`Güvenlik: ${base} gizli bilgi içerebilir, dış servise gönderilmez.`);
  process.exit(1);
}
if (!fs.existsSync(file) || !fs.statSync(file).isFile()) {
  console.error(`Dosya bulunamadı: ${file}`);
  process.exit(1);
}
if (!process.env.ANTHROPIC_API_KEY) {
  console.error('ANTHROPIC_API_KEY tanımlı değil (backend/.env).');
  process.exit(1);
}
const code = fs.readFileSync(file, 'utf8');
if (code.length > 200_000) {
  console.error('Dosya çok büyük (>200 KB); parçalara bölün.');
  process.exit(1);
}
fs.mkdirSync(outDir, { recursive: true });

console.log(`1. Aşama: Claude ${base} dosyasını inceliyor...`);
const claudeModel = process.env.CLAUDE_REVIEW_MODEL || 'claude-sonnet-5-5';
const res = await fetch('https://api.anthropic.com/v1/messages', {
  method: 'POST',
  headers: {
    'content-type': 'application/json',
    'x-api-key': process.env.ANTHROPIC_API_KEY,
    'anthropic-version': '2023-06-01',
  },
  body: JSON.stringify({
    model: claudeModel,
    max_tokens: 16000,
    messages: [
      {
        role: 'user',
        content:
          `Aşağıdaki dosyayı incele (${base}). Gerçek hataları, güvenlik ve performans sorunlarını bul; ` +
          `davranışı değiştirmeden gerekli düzeltmelerle dosyanın tam, güncel halini tek bir kod bloğunda ver. ` +
          `Önce kısa bir bulgu listesi yaz (dosya:satır ile), sonra kodu ver. Uydurma sorun ekleme.\n\n${code}`,
      },
    ],
  }),
});
const data = await res.json();
if (!res.ok) {
  console.error('Claude hatası:', res.status, JSON.stringify(data).slice(0, 400));
  process.exit(1);
}
const claudeText = data.content?.find((b) => b.type === 'text')?.text ?? '';
if (data.stop_reason === 'max_tokens') console.warn('UYARI: Claude çıktısı token sınırında kesildi.');
const claudeOut = path.join(outDir, `${base}.claude.md`);
fs.writeFileSync(claudeOut, claudeText, 'utf8');
console.log(`   Kaydedildi: ${claudeOut}`);

if (!process.env.GEMINI_API_KEY) {
  console.log('GEMINI_API_KEY yok, ikinci aşama atlandı.');
  process.exit(0);
}
console.log('2. Aşama: Gemini denetliyor...');
try {
  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });
  const g = await ai.models.generateContent({
    model: process.env.GEMINI_MODEL || 'gemini-3.8-flash',
    contents:
      `Kıdemli bir yazılım mimarısın. Aşağıda ORİJİNAL dosya ve Claude'un önerdiği inceleme/güncel sürüm var. ` +
      `Claude'un bulgularını tek tek doğrula (doğru mu, yanlış mı), kaçırdığı gerçek sorun varsa ekle. ` +
      `Yeni sorun uydurma. Sonunda "uygulanmalı / uygulanmamalı" kararını gerekçesiyle ver.\n\n` +
      `=== ORİJİNAL (${base}) ===\n${code}\n\n=== CLAUDE ===\n${claudeText}`,
  });
  const geminiOut = path.join(outDir, `${base}.gemini.md`);
  fs.writeFileSync(geminiOut, g.text ?? '', 'utf8');
  console.log(`   Kaydedildi: ${geminiOut}`);
} catch (e) {
  console.error('Gemini hatası (Claude çıktısı yine de kayıtlı):', String(e?.message ?? e).slice(0, 300));
  process.exit(2);
}
console.log('Bitti. Hiçbir kaynak dosya değiştirilmedi; çıktıları gözden geçirip elle uygulayın.');
