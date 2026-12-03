# Erzurum Yuksek Irtifa Kamp Merkezi - canliya cikis rehberi (GUNCEL MIMARI)
# Backend: Render (render.yaml, depo kokunde)   Frontend: Vercel (vercel.json, yalniz frontend)
# Veritabani + gorseller: Supabase
# <...> yerlerini kendi bilgilerinizle degistirmeden CALISTIRMAYIN.

# --- A) SUPABASE (tarayicidan) ---------------------------------------------
# 1) supabase.com -> yeni proje (bolge: Frankfurt)
# 2) Storage -> "uploads" adli PUBLIC kova olustur
# 3) Not al: DATABASE_URL (Settings > Database > Transaction pooler URI),
#    SUPABASE_URL, SUPABASE_SERVICE_KEY (Settings > API > service_role)

# --- B) RENDER (tarayicidan) -----------------------------------------------
# render.com -> New > Blueprint -> GitHub deposunu sec -> render.yaml okunur.
# Sorulan degerleri gir: DATABASE_URL, ADMIN_USERNAME, ADMIN_PASSWORD,
#   CORS_ORIGIN (= Vercel site adresi), FORUM_PUBLIC_URL (= Vercel site adresi),
#   SUPABASE_URL, SUPABASE_SERVICE_KEY (+ istege bagli SMTP_*, NOTIFY_*)
# Deploy bitince API adresini not al: https://<ad>.onrender.com
# Kontrol:  curl https://<ad>.onrender.com/api/health

# --- C) VERCEL (terminalden) -----------------------------------------------
cd C:\aProjects
vercel whoami

# Ortam degiskenleri (production)
"https://<ad>.onrender.com/api"  | vercel env add NEXT_PUBLIC_API_URL production
"https://<alan-adiniz>"           | vercel env add NEXT_PUBLIC_SITE_URL production
# Not: projede eski ADMIN_USERNAME/ADMIN_PASSWORD/TRUST_PROXY/NODE_ENV degiskenleri
# var; ayrik frontend icin gerekmez, istenirse silinebilir:
#   vercel env rm ADMIN_PASSWORD production -y

vercel --prod

# --- D) ICERIK YUKLEME (bir kez) -------------------------------------------
cd C:\aProjects\ekomp\app\backend
$env:API_URL = "https://<ad>.onrender.com/api"
$env:ADMIN_USERNAME = "<admin kullanici>"
$env:ADMIN_PASSWORD = "<yonetici sifresi>"
node scripts/content/apply.mjs

# --- E) ILK ACILIS SONRASI -------------------------------------------------
# Render panelinde DB_SYNCHRONIZE degiskenini sil/false yap (tablolar olustu).
# Kontrol: https://<alan-adiniz>/atf  ve  /admin giris
