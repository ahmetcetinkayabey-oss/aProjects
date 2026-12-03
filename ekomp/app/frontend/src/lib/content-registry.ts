import type { DictKey } from "./dictionary";
import { INLINE_TEXT_GROUPS } from "./inline-texts.generated";

/**
 * Yönetim panelinden değiştirilebilen site metinleri (tek kaynak).
 * - Siteyi gösteren bileşenler metni <C k="anahtar" /> ile alır; varsayılan değer burada tutulur.
 * - Panel "Sayfa İçerikleri" bu listeden oluşur. Yeni bir metin = buraya alan ekle + bileşende <C k="..." /> kullan.
 * - `dict` verilen alanlar sözlükteki (dictionary.ts) metni yönetir; varsayılanı oradan okunur.
 * - Yer tutucu: metinde {count} gibi ifadeler bileşenin verdiği değerle değiştirilir.
 */
export interface ContentField {
  key: string;
  label: string;
  /** Varsayılan Türkçe/İngilizce metin (dict verilmişse gerekmez). */
  tr?: string;
  en?: string;
  dict?: DictKey;
  multiline?: boolean;
  hint?: string;
}

export interface ContentGroup {
  id: string;
  title: string;
  description: string;
  /** Sayfada görüldüğü yer (panelde bağlantı olarak gösterilir). */
  path: string;
  fields: ContentField[];
}

const BASE_GROUPS: ContentGroup[] = [
  {
    id: "home-hero",
    title: "Ana sayfa · Üst görsel alanı",
    description: "Sayfanın en üstündeki büyük karşılama alanı.",
    path: "/",
    fields: [
      { key: "home.hero.badge", label: "Üst etiket", tr: "Palandöken, Erzurum", en: "Palandöken, Erzurum" },
      { key: "home.hero.title1", label: "Başlık (ilk bölüm)", tr: "Şampiyonların", en: "Home of", hint: "Başlık iki parçadır: ilk bölüm beyaz, ikinci bölüm vurgu renginde görünür." },
      { key: "home.hero.title2", label: "Başlık (vurgulu bölüm)", tr: "evi", en: "champions" },
      { key: "home.hero.text", label: "Alt metin", tr: "2.000 metrede, takımlar için yıl boyu açık çok branşlı kamp merkezi.", en: "A year-round, multi-sport camp centre for teams at 2,000 metres.", multiline: true },
      { key: "home.hero.btn1", label: "Birinci düğme", tr: "Kamp planla", en: "Plan your camp" },
      { key: "home.hero.btn2", label: "İkinci düğme", tr: "Tesisler", en: "Facilities" },
    ],
  },
  {
    id: "intro",
    title: "Hakkımızda bölümü",
    description: "Ana sayfada ve Hakkımızda sayfasında görünen tanıtım bölümü.",
    path: "/hakkimizda",
    fields: [
      { key: "intro.eyebrow", label: "Küçük başlık", tr: "Hakkımızda", en: "About us" },
      { key: "intro.title", label: "Başlık", tr: "Tek merkez, çok branş", en: "One centre, many sports" },
      {
        key: "intro.text",
        label: "Açıklama",
        tr: "Palandöken eteklerinde kurulu merkezimiz; kulüplere ve milli takımlara futbol, yüzme, atletizm, salon sporları, buz sporları, kış sporları ve dövüş sporlarında kamp imkânı sunar.",
        en: "Set on the slopes of Palandöken, our centre offers clubs and national teams camp facilities for football, swimming, athletics, indoor sports, ice sports, winter sports and combat sports.",
        multiline: true,
      },
      { key: "intro.button", label: "Düğme", tr: "Tesisleri gör", en: "View facilities" },
      { key: "intro.badge.value", label: "Fotoğraf üstü rozet (büyük)", tr: "2.000 m", en: "2,000 m" },
      { key: "intro.badge.label", label: "Fotoğraf üstü rozet (alt yazı)", tr: "Yüksek irtifa", en: "High altitude" },
    ],
  },
  {
    id: "facilities",
    title: "Tesisler bölümü",
    description: "Ana sayfa ve Tesisler sayfasındaki tesis listesinin başlığı. Tesislerin kendisi “Tesisler” menüsünden yönetilir.",
    path: "/tesisler",
    fields: [
      { key: "facilities.eyebrow", label: "Küçük başlık", tr: "Tesisler", en: "Facilities" },
      { key: "facilities.title", label: "Başlık", tr: "Her branşa bir tesis", en: "A facility for every discipline" },
      { key: "facilities.text", label: "Açıklama", tr: "Palandöken eteklerinde {count} ana tesis.", en: "{count} main facilities at the foot of Palandöken.", hint: "{count} yazan yer tesis sayısıyla otomatik değişir." },
      { key: "facilities.page.subtitle", label: "Tesisler sayfası alt başlığı", tr: "Branşlara göre kamp tesislerimiz.", en: "Our camp facilities by discipline." },
    ],
  },
  {
    id: "gallery",
    title: "Galeri bölümü",
    description: "Fotoğraf galerisinin başlığı.",
    path: "/#galeri",
    fields: [
      { key: "gallery.eyebrow", label: "Küçük başlık", tr: "Galeri", en: "Gallery" },
      { key: "gallery.title", label: "Başlık", tr: "Tesislerden kareler", en: "Moments from our facilities" },
    ],
  },
  {
    id: "forum",
    title: "Forum 2027 bölümü",
    description: "Ana sayfadaki forum tanıtım bölümü (forum sayfalarında da kullanılır).",
    path: "/#forum",
    fields: [
      { key: "forum.short", label: "Etiket", dict: "forum.short" },
      { key: "forum.name", label: "Forumun adı", dict: "forum.name" },
      { key: "forum.dates", label: "Tarih", dict: "forum.dates" },
      { key: "forum.about.text", label: "Tanıtım metni", dict: "forum.about.text", multiline: true },
      { key: "forum.register", label: "Kayıt düğmesi", dict: "forum.register" },
      { key: "forum.programme", label: "Program düğmesi", dict: "forum.programme" },
    ],
  },
  {
    id: "news",
    title: "Haberler bölümü",
    description: "Ana sayfadaki ve Haberler sayfasındaki haber listesinin başlığı. Haberlerin kendisi “Haberler” menüsünden yönetilir.",
    path: "/haberler",
    fields: [
      { key: "news.eyebrow", label: "Küçük başlık", tr: "Haberler", en: "News" },
      { key: "news.title", label: "Başlık", tr: "Güncel gelişmeler", en: "Latest developments" },
      {
        key: "news.text",
        label: "Açıklama",
        tr: "Kamp merkezinden, Erzurum'un kış ve yaz sporlarından haberler ve rehberler.",
        en: "News and guides from the camp centre and from winter and summer sports in Erzurum.",
        multiline: true,
      },
      { key: "news.all", label: "“Tümü” düğmesi", tr: "Tümü", en: "View all" },
      { key: "news.page.subtitle", label: "Haberler sayfası alt başlığı", tr: "Merkezimizden güncel gelişmeler.", en: "Latest developments from our centre." },
    ],
  },
  {
    id: "about-page",
    title: "Hakkımızda sayfası",
    description: "Hakkımızda sayfasının üst başlığı.",
    path: "/hakkimizda",
    fields: [{ key: "about.page.subtitle", label: "Alt başlık", tr: "Merkezimiz hakkında kısaca.", en: "A brief introduction to our centre." }],
  },
  {
    id: "stay",
    title: "Sayfa sonu çağrı alanı (Kampınızı planlayalım)",
    description: "Ana sayfa, Hakkımızda ve Tesisler sayfalarının altındaki koyu çağrı kutusu.",
    path: "/hakkimizda",
    fields: [
      { key: "stay.title1", label: "Başlık (ilk bölüm)", tr: "Kampınızı", en: "Let us" },
      { key: "stay.title2", label: "Başlık (vurgulu bölüm)", tr: "planlayalım", en: "plan" },
      { key: "stay.title3", label: "Başlık (son bölüm)", tr: "", en: "your camp", hint: "Türkçede genellikle boş kalır; İngilizce cümleyi tamamlamak içindir." },
      { key: "stay.text", label: "Açıklama", tr: "Tarih, branş ve kafile bilgisini iletin; ekibimiz size dönsün.", en: "Send us your dates, sport and group details, and our team will get back to you.", multiline: true },
      { key: "stay.button", label: "Düğme", tr: "Talep oluştur", en: "Submit a request" },
    ],
  },
  {
    id: "reservation-page",
    title: "Rezervasyon sayfası · Başlık ve bölümler",
    description: "Rezervasyon sayfasındaki bölüm başlıkları ve açıklamaları. Otel, mekân ve ekipman adları kodda tanımlıdır.",
    path: "/rezervasyon",
    fields: [
      { key: "rez.subtitle", label: "Sayfa alt başlığı", tr: "Konaklama, ekipman kiralama, branş kampı ve masa rezervasyonu için talebinizi iletin.", en: "Send your request for accommodation, equipment rental, sport camps and table bookings.", multiline: true },
      { key: "rez.hotels.title", label: "Oteller · başlık", tr: "Anlaşmalı oteller", en: "Partner hotels" },
      {
        key: "rez.hotels.text",
        label: "Oteller · açıklama",
        tr: "Palandöken'de bulunan anlaşmalı otellerimizde kafile büyüklüğüne ve branşa uygun konaklama için talep oluşturun. Fiyat ve doluluk bilgisi talebiniz üzerine ekibimiz tarafından size iletilir.",
        en: "Request accommodation suited to your group size and sport at our partner hotels in Palandöken. Our team will send you prices and availability on request.",
        multiline: true,
      },
      { key: "rez.equip.title", label: "Ekipman · başlık", tr: "Ekipman kiralama", en: "Equipment rental" },
      { key: "rez.equip.text", label: "Ekipman · açıklama", tr: "İhtiyaç duyduğunuz ekipmanı ve adedini iletin; fiyat, uygunluk ve koşullar hakkında size dönüş yapılır.", en: "Tell us which equipment you need and how many; we will get back to you on prices, availability and terms.", multiline: true },
      { key: "rez.branch.title", label: "Branş kampı · başlık", tr: "Hangi branş için kamp planlıyorsunuz?", en: "Which sport are you planning a camp for?" },
      { key: "rez.branch.text", label: "Branş kampı · açıklama", tr: "Branşınızı seçin; saha, salon ve fizyoterapi ihtiyaçlarınızı birlikte planlayalım.", en: "Choose your sport and we will plan the pitches, halls and physiotherapy you need together.", multiline: true },
      { key: "rez.tables.title", label: "Masa · başlık", tr: "Masa rezervasyonu", en: "Table bookings" },
      { key: "rez.tables.text", label: "Masa · açıklama", tr: "Kafileniz için yemek ve dinlenme alanlarında yer ayırtın.", en: "Reserve a place for your group in our dining and rest areas." },
    ],
  },
  {
    id: "reservation-test",
    title: "Rezervasyon sayfası · Performans testi",
    description: "Performans testi kutusu.",
    path: "/rezervasyon#test",
    fields: [
      { key: "rez.test.badge", label: "Etiket", tr: "Performans", en: "Performance" },
      { key: "rez.test.title", label: "Başlık", tr: "Yüksek İrtifa Performans Testleri", en: "High Altitude Performance Tests" },
      { key: "rez.test.text", label: "Açıklama", tr: "VO2 Max, laktat eşiği ve irtifaya uyum (aklimatizasyon) takibi için randevu talebi iletin; kapsam ve uygunluk hakkında size bilgi verilir.", en: "Request an appointment for VO2 max, lactate threshold and altitude acclimatisation monitoring; we will inform you about scope and availability.", multiline: true },
      { key: "rez.test.button", label: "Düğme", tr: "Test randevusu talep et", en: "Request a test appointment" },
    ],
  },
  {
    id: "reservation-faq",
    title: "Rezervasyon sayfası · Sık sorulan sorular",
    description: "Rezervasyon sayfasındaki açılır soru-cevap listesi. Soru ve cevapları ihtiyacınıza göre değiştirebilirsiniz.",
    path: "/rezervasyon#sss",
    fields: [
      { key: "rez.faq.title", label: "Bölüm başlığı", tr: "Sık sorulan sorular", en: "Frequently asked questions" },
      { key: "rez.faq.text", label: "Bölüm açıklaması", tr: "Talep göndermeden önce en çok merak edilenler.", en: "What people most often ask before sending a request." },
      { key: "rez.faq.1.q", label: "Soru 1", tr: "Fiyat ve doluluk bilgisini nasıl öğrenirim?", en: "How do I find out prices and availability?" },
      { key: "rez.faq.1.a", label: "Cevap 1", tr: "Fiyat ve doluluk tarihe, kafile büyüklüğüne ve branşa göre değişir. Formu doldurmanız yeterli; ekibimiz size güncel teklifi iletir.", en: "Prices and availability depend on the dates, group size and sport. Just fill in the form and our team will send you a current offer.", multiline: true },
      { key: "rez.faq.2.q", label: "Soru 2", tr: "Talep gönderdikten sonra ne olur?", en: "What happens after I send a request?" },
      { key: "rez.faq.2.a", label: "Cevap 2", tr: "Talebiniz ekibimize ulaşır. Yazdığınız telefon veya e-posta üzerinden size dönüş yapılır; talep, ekibimizce takip edilir.", en: "Your request reaches our team, who will get back to you by the phone number or e-mail you provided and follow your request up.", multiline: true },
      { key: "rez.faq.3.q", label: "Soru 3", tr: "Hangi kafile büyüklükleri için talep verebilirim?", en: "What group sizes can I request for?" },
      { key: "rez.faq.3.a", label: "Cevap 3", tr: "Kulüp, takım ve milli takım kafileleri için talep alıyoruz. Kişi sayısını ve tarihleri formda belirtmeniz planlama için yeterlidir.", en: "We take requests for clubs, teams and national-team groups. The number of people and the dates in the form are enough to start planning.", multiline: true },
      { key: "rez.faq.4.q", label: "Soru 4", tr: "Konaklama, tesis ve ekipmanı tek formdan isteyebilir miyim?", en: "Can I request accommodation, facilities and equipment in one form?" },
      { key: "rez.faq.4.a", label: "Cevap 4", tr: "Evet. Konu ve not alanına ihtiyaçlarınızı yazın: otel, saha veya salon kullanımı, ekipman kiralama ve yemek tek talepte birlikte planlanabilir.", en: "Yes. Describe what you need in the subject and notes: hotel, pitch or hall use, equipment rental and meals can be planned together in one request.", multiline: true },
      { key: "rez.faq.5.q", label: "Soru 5", tr: "Gönderdiğim talebi nasıl değiştirebilirim?", en: "How can I change a request I have sent?" },
      { key: "rez.faq.5.a", label: "Cevap 5", tr: "Değişiklik için formu güncel bilgilerinizle yeniden gönderin ve notlara önceki talebinizi belirtin; ekibimiz iki talebi birleştirir.", en: "To change it, send the form again with your updated details and mention your earlier request in the notes; our team will merge the two.", multiline: true },
    ],
  },
  {
    id: "request-form",
    title: "Talep formu (sayfa altı)",
    description: "Rezervasyon sayfasındaki kamp talep formunun sol paneli.",
    path: "/rezervasyon#rezervasyon",
    fields: [
      { key: "cta.badge", label: "Etiket", tr: "Kamp talebi", en: "Camp request" },
      { key: "cta.title", label: "Başlık", tr: "Kampınızı birlikte planlayalım", en: "Let us plan your camp together" },
      { key: "cta.text", label: "Açıklama", tr: "Formu doldurun, ekibimiz size dönüş yapsın.", en: "Fill in the form and our team will get back to you." },
      { key: "cta.success", label: "Gönderim sonrası mesaj", tr: "Talebiniz alındı. Ekibimiz en kısa sürede sizinle iletişime geçecek.", en: "Your request has been received. Our team will contact you shortly.", multiline: true },
    ],
  },
  {
    id: "map",
    title: "Konum (harita) bölümü",
    description: "Rezervasyon sayfasının altındaki harita bölümü.",
    path: "/rezervasyon#konum",
    fields: [
      { key: "map.eyebrow", label: "Küçük başlık", dict: "map.eyebrow" },
      { key: "map.title", label: "Başlık", dict: "map.title" },
      { key: "map.text", label: "Açıklama", dict: "map.text", multiline: true },
      { key: "map.directions", label: "Düğme", dict: "map.directions" },
    ],
  },
  {
    id: "feedback",
    title: "Dilek ve şikâyet formu",
    description: "Alt bilgi alanının üstündeki geri bildirim bölümü.",
    path: "/#geri-bildirim",
    fields: [
      { key: "feedback.eyebrow", label: "Küçük başlık", tr: "Geri bildirim", en: "Feedback" },
      { key: "feedback.title", label: "Başlık", tr: "Görüşünüz bizim için değerli", en: "Your opinion matters to us" },
      { key: "feedback.text", label: "Açıklama", tr: "Kamp deneyiminiz, önerileriniz veya sorunlarınız hakkında bize yazın. Mesajlarınızı yönetim ekibimiz okur.", en: "Write to us about your camp experience, suggestions or any problems. Our management team reads every message.", multiline: true },
      { key: "feedback.success", label: "Gönderim sonrası mesaj", tr: "Teşekkürler! Geri bildiriminiz bize ulaştı.", en: "Thank you! Your feedback has reached us." },
    ],
  },
  {
    id: "footer",
    title: "Alt bilgi (footer)",
    description: "Sitenin en altındaki alan.",
    path: "/#footer",
    fields: [
      { key: "footer.desc", label: "Kuruluş tanımı", tr: "Palandöken'de 2.000 metrede çok branşlı kamp merkezi.", en: "A multi-sport camp centre at 2,000 metres in Palandöken.", multiline: true },
      { key: "footer.cta", label: "Düğme", tr: "Kamp talebi oluştur", en: "Request a camp" },
      { key: "footer.help", label: "Yardım sütunu başlığı", tr: "Yardıma mı ihtiyacınız var?", en: "Need assistance?" },
    ],
  },
  {
    id: "site-settings",
    title: "Site ayarları · İletişim ve sosyal medya",
    description: "Alt bilgide ve arama motoru verisinde görünür. Boş bırakılan alan hiçbir yerde gösterilmez. Bağlantılar https:// ile başlamalıdır.",
    path: "/#footer",
    fields: [
      { key: "site.contact.email", label: "E-posta adresi", tr: "", hint: "Örn. info@alanadi.com" },
      { key: "site.contact.phone", label: "Telefon", tr: "", hint: "Örn. +90 442 000 00 00" },
      { key: "site.social.instagram", label: "Instagram bağlantısı", tr: "", hint: "https://instagram.com/..." },
      { key: "site.social.facebook", label: "Facebook bağlantısı", tr: "", hint: "https://facebook.com/..." },
      { key: "site.social.youtube", label: "YouTube bağlantısı", tr: "", hint: "https://youtube.com/..." },
      { key: "site.social.x", label: "X (Twitter) bağlantısı", tr: "", hint: "https://x.com/..." },
    ],
  },
  {
    id: "menu",
    title: "Menü",
    description: "Üst menü ve alt bilgideki sayfa bağlantılarının yazıları ve görünürlüğü.",
    path: "/",
    fields: [
      { key: "nav.home", label: "Ana Sayfa · menü yazısı", dict: "nav.home" },
      { key: "nav.about", label: "Hakkımızda · menü yazısı", dict: "nav.about" },
      { key: "nav.facilities", label: "Tesisler · menü yazısı", dict: "nav.facilities" },
      { key: "nav.news", label: "Haberler · menü yazısı", dict: "nav.news" },
      { key: "nav.forum", label: "Forum 2027 · menü yazısı", dict: "nav.forum" },
      { key: "nav.atf", label: "ATF World · menü yazısı", dict: "nav.atf" },
      { key: "nav.reserve", label: "Rezervasyon · menü yazısı", dict: "nav.reserve" },
      { key: "menu.hide.hakkimizda", label: "Hakkımızda · menüde gizle", tr: "", hint: "Gizlemek için 1 yazın; boş bırakırsanız görünür. Sayfa adresi çalışmaya devam eder." },
      { key: "menu.hide.tesisler", label: "Tesisler · menüde gizle", tr: "", hint: "Gizlemek için 1 yazın; boş bırakırsanız görünür. Sayfa adresi çalışmaya devam eder." },
      { key: "menu.hide.haberler", label: "Haberler · menüde gizle", tr: "", hint: "Gizlemek için 1 yazın; boş bırakırsanız görünür. Sayfa adresi çalışmaya devam eder." },
      { key: "menu.hide.forum", label: "Forum 2027 · menüde gizle", tr: "", hint: "Gizlemek için 1 yazın; boş bırakırsanız görünür. Sayfa adresi çalışmaya devam eder." },
      { key: "menu.hide.atf", label: "ATF World · menüde gizle", tr: "", hint: "Gizlemek için 1 yazın; boş bırakırsanız görünür. Sayfa adresi çalışmaya devam eder." },
      { key: "menu.hide.rezervasyon", label: "Rezervasyon · menüde gizle", tr: "", hint: "Gizlemek için 1 yazın; boş bırakırsanız görünür. Sayfa adresi çalışmaya devam eder." },
    ],
  },
  {
    id: "seo",
    title: "Arama motoru (SEO)",
    description: "Sayfaların Google ve paylaşım önizlemelerindeki başlık ve açıklamaları. Boş bırakılan alan koddaki varsayılanı kullanır.",
    path: "/",
    fields: [
      { key: "seo.home.title", label: "Ana sayfa · arama başlığı", tr: "", en: "", hint: "Google'da görünen başlık (50-60 karakter). Boşsa varsayılan kullanılır." },
      { key: "seo.home.desc", label: "Ana sayfa · arama açıklaması", tr: "", en: "", multiline: true, hint: "Google'da başlığın altında görünen açıklama (120-160 karakter). Boşsa varsayılan kullanılır." },
      { key: "seo.hakkimizda.title", label: "Hakkımızda · arama başlığı", tr: "", en: "", hint: "Google'da görünen başlık (50-60 karakter). Boşsa varsayılan kullanılır." },
      { key: "seo.hakkimizda.desc", label: "Hakkımızda · arama açıklaması", tr: "", en: "", multiline: true, hint: "Google'da başlığın altında görünen açıklama (120-160 karakter). Boşsa varsayılan kullanılır." },
      { key: "seo.tesisler.title", label: "Tesisler · arama başlığı", tr: "", en: "", hint: "Google'da görünen başlık (50-60 karakter). Boşsa varsayılan kullanılır." },
      { key: "seo.tesisler.desc", label: "Tesisler · arama açıklaması", tr: "", en: "", multiline: true, hint: "Google'da başlığın altında görünen açıklama (120-160 karakter). Boşsa varsayılan kullanılır." },
      { key: "seo.haberler.title", label: "Haberler · arama başlığı", tr: "", en: "", hint: "Google'da görünen başlık (50-60 karakter). Boşsa varsayılan kullanılır." },
      { key: "seo.haberler.desc", label: "Haberler · arama açıklaması", tr: "", en: "", multiline: true, hint: "Google'da başlığın altında görünen açıklama (120-160 karakter). Boşsa varsayılan kullanılır." },
      { key: "seo.atf.title", label: "ATF World · arama başlığı", tr: "", en: "", hint: "Google'da görünen başlık (50-60 karakter). Boşsa varsayılan kullanılır." },
      { key: "seo.atf.desc", label: "ATF World · arama açıklaması", tr: "", en: "", multiline: true, hint: "Google'da başlığın altında görünen açıklama (120-160 karakter). Boşsa varsayılan kullanılır." },
      { key: "seo.rezervasyon.title", label: "Rezervasyon · arama başlığı", tr: "", en: "", hint: "Google'da görünen başlık (50-60 karakter). Boşsa varsayılan kullanılır." },
      { key: "seo.rezervasyon.desc", label: "Rezervasyon · arama açıklaması", tr: "", en: "", multiline: true, hint: "Google'da başlığın altında görünen açıklama (120-160 karakter). Boşsa varsayılan kullanılır." },
    ],
  },
  {
    id: "home-slider",
    title: "Ana sayfa · Üst görsel slaytı",
    description: "Ana sayfanın en üstünde dönen görseller (6 yere kadar). Görsel yüklemek için önce Medya Kütüphanesi'ni kullanın.",
    path: "/",
    fields: [
      { key: "hero.slide.1.src", label: "1. görsel · adres", tr: "/images/hero-palandoken.jpg", hint: "Başka görsel için Medya Kütüphanesi'nden kopyaladığınız adresi yapıştırın. Görseli göstermemek için - yazın." },
      { key: "hero.slide.1.alt", label: "1. görsel · açıklama (erişilebilirlik)", tr: "Kamp merkezi ve Palandöken dağları", en: "The camp centre and the Palandöken mountains" },
      { key: "hero.slide.2.src", label: "2. görsel · adres", tr: "/images/gallery-drone-closeup.jpg", hint: "Başka görsel için Medya Kütüphanesi'nden kopyaladığınız adresi yapıştırın. Görseli göstermemek için - yazın." },
      { key: "hero.slide.2.alt", label: "2. görsel · açıklama (erişilebilirlik)", tr: "Kamp merkezinin futbol sahaları", en: "Football pitches at the camp centre" },
      { key: "hero.slide.3.src", label: "3. görsel · adres", tr: "/images/gallery-golden-hour-action.jpg", hint: "Başka görsel için Medya Kütüphanesi'nden kopyaladığınız adresi yapıştırın. Görseli göstermemek için - yazın." },
      { key: "hero.slide.3.alt", label: "3. görsel · açıklama (erişilebilirlik)", tr: "Gün batımında antrenman sahaları", en: "Training pitches at sunset" },
      { key: "hero.slide.4.src", label: "4. görsel · adres", tr: "/images/gallery-mountain-backdrop.jpg", hint: "Başka görsel için Medya Kütüphanesi'nden kopyaladığınız adresi yapıştırın. Görseli göstermemek için - yazın." },
      { key: "hero.slide.4.alt", label: "4. görsel · açıklama (erişilebilirlik)", tr: "Palandöken zirveleri", en: "Palandöken peaks" },
      { key: "hero.slide.5.src", label: "5. görsel · adres", tr: "/images/kayak-pist.jpg", hint: "Medya Kütüphanesi'nden kopyaladığınız adresi yapıştırın. Görseli göstermemek için - yazın." },
      { key: "hero.slide.5.alt", label: "5. görsel · açıklama (erişilebilirlik)", tr: "Karla kaplı Palandöken yamaçları", en: "Snow-covered Palandöken slopes" },
      { key: "hero.slide.6.src", label: "6. görsel · adres", tr: "/images/atlama-kuleleri-kis.jpg", hint: "Medya Kütüphanesi'nden kopyaladığınız adresi yapıştırın. Görseli göstermemek için - yazın." },
      { key: "hero.slide.6.alt", label: "6. görsel · açıklama (erişilebilirlik)", tr: "Karlı atlama kuleleri", en: "Snow-covered ski jumping towers" },
    ],
  },
  {
    id: "page-heroes",
    title: "Alt sayfa üst görselleri",
    description: "Her sayfanın en üstündeki geniş görsel. Tesis detay sayfaları kendi galerilerinden görsel seçer.",
    path: "/",
    fields: [
      { key: "hero.page.hakkimizda.src", label: "Hakkımızda · üst görsel adresi", tr: "/images/gallery-golden-hour-action.jpg", hint: "Sayfanın en üstündeki görsel. Medya Kütüphanesi'nden kopyaladığınız adresi yapıştırın." },
      { key: "hero.page.hakkimizda.alt", label: "Hakkımızda · üst görsel açıklaması", tr: "Gün batımında kamp merkezi antrenman sahaları", en: "Training pitches of the camp centre at sunset" },
      { key: "hero.page.tesisler.src", label: "Tesisler · üst görsel adresi", tr: "/images/yuzme-havuzu.jpg", hint: "Sayfanın en üstündeki görsel. Medya Kütüphanesi'nden kopyaladığınız adresi yapıştırın." },
      { key: "hero.page.tesisler.alt", label: "Tesisler · üst görsel açıklaması", tr: "Olimpik kapalı yüzme havuzu", en: "The Olympic indoor swimming pool" },
      { key: "hero.page.haberler.src", label: "Haberler · üst görsel adresi", tr: "/images/futbol-7.jpg", hint: "Sayfanın en üstündeki görsel. Medya Kütüphanesi'nden kopyaladığınız adresi yapıştırın." },
      { key: "hero.page.haberler.alt", label: "Haberler · üst görsel açıklaması", tr: "Karlı zirvelerin eteğinde futbol sahaları", en: "Football pitches below snow-capped peaks" },
      { key: "hero.page.rezervasyon.src", label: "Rezervasyon · üst görsel adresi", tr: "/images/kayak-merkezi.jpg", hint: "Sayfanın en üstündeki görsel. Medya Kütüphanesi'nden kopyaladığınız adresi yapıştırın." },
      { key: "hero.page.rezervasyon.alt", label: "Rezervasyon · üst görsel açıklaması", tr: "Palandöken kayak merkezi ve pist başı tesisleri", en: "Palandöken ski centre and base-area lodgings" },
      { key: "hero.page.atf.src", label: "ATF World · üst görsel adresi", tr: "/images/kayak-pist.jpg", hint: "Sayfanın en üstündeki görsel. Medya Kütüphanesi'nden kopyaladığınız adresi yapıştırın." },
      { key: "hero.page.atf.alt", label: "ATF World · üst görsel açıklaması", tr: "Karla kaplı Palandöken yamaçları", en: "Snow-covered Palandöken slopes" },
      { key: "hero.page.forum.src", label: "Forum 2027 · üst görsel adresi", tr: "/images/atlama-kuleleri-kis.jpg", hint: "Sayfanın en üstündeki görsel. Medya Kütüphanesi'nden kopyaladığınız adresi yapıştırın." },
      { key: "hero.page.forum.alt", label: "Forum 2027 · üst görsel açıklaması", tr: "Karlı atlama kuleleri", en: "Snow-covered ski jumping towers" },
    ],
  },
];

/** Elle tanımlı gruplar + koddaki sabit metinlerden otomatik üretilen gruplar. */
export const CONTENT_GROUPS: ContentGroup[] = [...BASE_GROUPS, ...INLINE_TEXT_GROUPS];

export const CONTENT_FIELDS: Record<string, ContentField> = Object.fromEntries(
  CONTENT_GROUPS.flatMap((g) => g.fields).map((f) => [f.key, f]),
);

export type ContentKey = string;
