import type { Metadata } from "next";
import type { CSSProperties } from "react";
import { AtfCountdown } from "@/components/atf-countdown";
import { AtfHotelFilter } from "@/components/atf-hotel-filter";
import Link from "@/components/locale-link";
import { OptImg } from "@/components/opt-img";
import { PageTitle } from "@/components/page-title";
import { L } from "@/components/t";
import { getHotels } from "@/lib/hotels-data";
import { hotelCover } from "@/lib/hotels";
import { pageMeta } from "@/lib/page-meta";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta(
    {
      title: "Antalya Turizm Fuarı (ATF) ve Spor Turizmi",
      description:
        "Antalya Turizm Fuarı (ATF) hakkında doğrulanmış bilgiler ve Palandöken'in kış ve yüksek irtifa spor turizmi sunumu.",
    },
    {
      title: "Antalya Tourism Fair (ATF) and Sports Tourism",
      description:
        "Verified facts about the Antalya Tourism Fair (ATF) and what Palandöken offers for winter and high-altitude sports tourism.",
    },
    "atf",
  );

const FACTS = [
  { icon: "event", tr: "2019", en: "2019", labelTr: "İlk düzenlenme yılı", labelEn: "First edition" },
  { icon: "groups", tr: "42.758", en: "42,758", labelTr: "ATF25 profesyonel ziyaretçi", labelEn: "ATF25 professional visitors" },
  { icon: "storefront", tr: "1.018", en: "1,018", labelTr: "ATF25 toplam katılımcı", labelEn: "ATF25 total participants" },
  { icon: "public", tr: "109", en: "109", labelTr: "Ülkeden erişim", labelEn: "Countries reached" },
] as const;

const ADVANTAGES = [
  {
    icon: "ac_unit",
    img: "/images/kayak-merkezi.jpg",
    trTitle: "Palandöken kış sporları",
    enTitle: "Palandöken winter sports",
    tr: "Erzurum'un kayak merkezi, kayak ve snowboard için uzun sezon ve geniş pist çeşitliliği sunar. Kayak merkezi bilgileri Tesisler sayfasındaki güncel metinlerle aynıdır.",
    en: "Erzurum's ski centre offers a long season and a wide range of runs for skiing and snowboarding. Details match the current text on the Facilities page.",
  },
  {
    icon: "hotel",
    img: "/images/oteller/snowdora-hotel/kapsul-evler.jpg",
    trTitle: "Snowdora ve anlaşmalı oteller",
    enTitle: "Snowdora and partner hotels",
    tr: "Kamp ekipleri için konaklama, Palan, Sway, Polat Palandöken ve Snowdora otelleriyle talep üzerinden planlanır. Fiyat ve doluluk bilgisi için talep formu kullanılır.",
    en: "Accommodation for camp teams is arranged on request with Palan, Sway, Polat Palandöken and Snowdora hotels. Use the request form for prices and availability.",
  },
  {
    icon: "stadium",
    img: "/images/yuzme-havuzu.jpg",
    trTitle: "Çok branşlı tesisler",
    enTitle: "Multi-sport facilities",
    tr: "Atletizm, yüzme, futbol, buz sporları, salon sporları ve dövüş sporları tesisleri bir arada anılır. Tesis sayfalarında branş bazında ayrıntı bulunur.",
    en: "Athletics, swimming, football, ice sports, indoor sports and combat sports facilities sit in one destination. See the facility pages for each discipline.",
  },
] as const;

/** Yalnızca kaynaklarda doğrulanan edisyon bilgileri. 2027 tarihi açıklanınca buraya eklenir. */
const EDITIONS = [
  {
    trWhen: "2019",
    enWhen: "2019",
    trTitle: "İlk ATF",
    enTitle: "First ATF",
    tr: "GMT Fuarcılık fuarı Antalya'da başlattı.",
    en: "GMT Fairs launched the fair in Antalya.",
  },
  {
    trWhen: "Ekim 2024",
    enWhen: "October 2024",
    trTitle: "ATF24",
    enTitle: "ATF24",
    tr: "Basın, fuarın rekor ziyaretçiyle tamamlandığını bildirdi. Spor ve sağlık turizmi katılımcıları için ayrı bilgilendirme yapıldı.",
    en: "The press reported record attendance. Sports and health tourism exhibitors received separate guidance.",
  },
  {
    trWhen: "22–24 Ekim 2025",
    enWhen: "22–24 October 2025",
    trTitle: "ATF25",
    enTitle: "ATF25",
    tr: "42.758 profesyonel ziyaretçi, 1.018 katılımcı, 109 ülke. UFI üyeliği ve bakanlık desteği öne çıktı.",
    en: "42,758 professional visitors, 1,018 participants, 109 countries. UFI membership and ministerial support stood out.",
  },
  {
    trWhen: "26–28 Ekim 2026",
    enWhen: "26–28 October 2026",
    trTitle: "ATF26 (8. edisyon)",
    enTitle: "ATF26 (8th edition)",
    tr: "ANFAŞ'ta düzenlendi. Kesinleşmiş sonuç raporu henüz bulunamadı.",
    en: "Held at ANFAŞ. A final results report has not been found yet.",
  },
  {
    trWhen: "26 Ekim 2027",
    enWhen: "26 October 2027",
    trTitle: "ATF27",
    enTitle: "ATF27",
    tr: "Bir sonraki fuar. Tarih, fuarın resmî sitesindeki geri sayıma göredir; ayrıntılar için resmî siteye bakın.",
    en: "The next fair. The date follows the countdown on the fair's official website; see the official site for details.",
  },
] as const;

const PURPOSE = [
  {
    icon: "topic",
    trLabel: "Konu",
    enLabel: "Topic",
    trTitle: "Fuarda spor ve kış turizmi",
    enTitle: "Sports and winter tourism at the fair",
    tr: "ATF, turizm profesyonellerini buluşturan bir iş fuarıdır ve spor ile sağlık turizmine ayrı bir bölüm ayırır. Bu sayfa, fuarın spor turizmi tarafını ve Palandöken'in bu alandaki sunumunu bir araya getirir.",
    en: "ATF is a trade fair for tourism professionals and gives sports and health tourism a section of its own. This page brings together the fair's sports tourism side and Palandöken's offer in that field.",
  },
  {
    icon: "help",
    trLabel: "Neden",
    enLabel: "Why",
    trTitle: "Alıcılar fuarda bir arada",
    enTitle: "Buyers meet in one place",
    tr: "Kamp ve takım turizmi, acentelerin ve tur operatörlerinin paketlerinden de beslenir. Fuar bu karar vericilerle tek yerde tanışma fırsatı sunar; yüksek irtifa ve kış sporları da bu kitleye anlatılmaya değer bir konudur.",
    en: "Camp and team tourism also feeds on agency and tour-operator packages. The fair offers a chance to meet these decision-makers in one place, and high altitude and winter sports are worth explaining to that audience.",
  },
  {
    icon: "flag",
    trLabel: "Amaç",
    enLabel: "Purpose",
    trTitle: "Hızlı bilgi, doğrudan görüşme",
    enTitle: "Quick facts, direct contact",
    tr: "Bu sayfanın amacı; fuarla ilgilenen kulüp, federasyon, acente ve operatörlere doğrulanmış bilgiyi hızla vermek ve kamp, konaklama ve tesis talepleri için onları doğrudan ekibimizle görüştürmektir.",
    en: "The aim of this page is to give clubs, federations, agencies and operators interested in the fair verified facts quickly, and to put them in direct contact with our team for camp, accommodation and facility requests.",
  },
] as const;

const GALLERY = [
  { src: "/images/kayak-pist.jpg", tr: "Palandöken pistleri", en: "Palandöken slopes" },
  { src: "/images/facility-futbol.jpg", tr: "Futbol sahaları", en: "Football pitches" },
  { src: "/images/atletizm-dag.jpg", tr: "Atletizm ve dağ", en: "Athletics and mountains" },
  { src: "/images/yuzme-havuzu-2.jpg", tr: "Yüzme tesisi", en: "Swimming facility" },
  { src: "/images/oteller/snowdora-hotel/bungalov-gece.jpg", tr: "Snowdora bungalovları", en: "Snowdora bungalows" },
] as const;

const PRESS = [
  {
    source: "FTN News",
    title: "Antalya Tourism Fair 2025 sets record attendance and global reach",
    href: "https://ftnnews.com/travel-news/news-from-turkey/antalya-tourism-fair-2025-sets-record-attendance-and-global-reach/",
    tr: "ATF25'in ziyaretçi ve erişim rekoru.",
    en: "ATF25's attendance and reach record.",
  },
  {
    source: "GM Tourism",
    title: "ATF25 consolidates its global power with ministerial support and UFI membership",
    href: "https://gmtourism.com/en/atf25-consolidates-its-global-power-with-ministerial-support-and-ufi-membership",
    tr: "Bakanlık desteği ve UFI üyeliği.",
    en: "Ministerial support and UFI membership.",
  },
  {
    source: "Otel Gazetesi",
    title: "Antalya Turizm Fuarı (ATF), Sektörün Devleriyle Yoğun İlgi Gördü",
    href: "https://otelgazetesi.com/2024/10/30/turizm-sektorunun-kalbi-antalyada-atti-atf24-rekor-ziyaretciyle-tamamlandi",
    tr: "ATF24'ün tamamlanışı.",
    en: "The close of ATF24.",
  },
  {
    source: "Hürriyet Daily News",
    title: "Türkiye seeks to expand sports tourism beyond football",
    href: "https://www.hurriyetdailynews.com/turkiye-seeks-to-expand-sports-tourism-beyond-football-219027",
    tr: "Spor turizmi (ATF'ye özel değil).",
    en: "Sports tourism (not specific to ATF).",
  },
] as const;

/**
 * Bu sayfaya özel renk teması: ATF'nin kırmızı-siyah-beyaz paleti (antalyaturizmfuari.com'dan: #FF0007, #0D0D0D).
 * Sitenin renk jetonları yalnızca bu sarmalayıcının içinde değişir; diğer sayfalar etkilenmez.
 * Açık zeminde küçük kırmızı metin okunaklı kalsın diye --color-primary biraz koyudur.
 */
const ATF_THEME = {
  "--color-ink": "#0D0D0D",
  "--color-ink-soft": "#1A1A1A",
  "--color-primary": "#E10008",
  "--color-on-primary": "#FFFFFF",
  "--color-primary-container": "#FF0007",
  "--color-on-primary-container": "#FFFFFF",
  "--color-on-surface": "#0D0D0D",
  "--color-on-surface-variant": "#4A4A4A",
  "--color-surface-container": "#F4F4F4",
} as CSSProperties;

export default async function AtfPage() {
  const HOTELS = await getHotels();
  return (
    <main className="w-full bg-surface" style={ATF_THEME}>
      {/* ATF kimliğinde açılış alanı: siyah zemin, kırmızı vurgu, ATF27 logosu ve Palandöken görseli */}
      <section className="relative overflow-hidden bg-ink px-margin-mobile py-14 text-white md:px-margin md:py-20">
        <OptImg
          src="/images/hero-palandoken.jpg"
          alt=""
          aria-hidden
          sizes="100vw"
          className="absolute inset-0 h-full w-full object-cover opacity-30"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/85 to-ink/30" />
        <div className="relative mx-auto grid max-w-[1400px] gap-10 lg:grid-cols-[1.3fr_1fr] lg:items-center">
          <div>
            <p className="font-label-caps text-label-caps text-primary-container uppercase">
              <L tr="Antalya · 26 Ekim 2027" en="Antalya · 26 October 2027" />
            </p>
            <h2 className="mt-4 text-4xl leading-[1.05] font-extrabold tracking-tight uppercase md:text-6xl">
              <L tr="Uluslararası " en="International " />
              <span className="text-primary-container">
                <L tr="Antalya" en="Antalya" />
              </span>
              <br />
              <L tr="Turizm Fuarı" en="Tourism Fair" />
            </h2>
            <p className="mt-5 max-w-2xl text-lg text-white/80">
              <L
                tr="Turizm profesyonellerinin buluştuğu fuarda spor turizminin yeri ve Palandöken'in kış ve yüksek irtifa sunumu."
                en="The place of sports tourism at the fair where tourism professionals meet, and Palandöken's winter and high-altitude offer."
              />
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="https://antalyaturizmfuari.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center rounded-sm bg-primary-container px-8 py-4 font-label-caps text-label-caps text-on-primary-container uppercase"
              >
                <L tr="ATF'ye kayıt ol" en="Register for ATF" />
              </a>
              <a
                href="#kayit"
                className="inline-flex items-center rounded-sm border border-white/50 px-8 py-4 font-label-caps text-label-caps text-white uppercase transition-colors hover:bg-white hover:text-ink"
              >
                <L tr="Palandöken ile görüş" en="Talk to Palandöken" />
              </a>
            </div>
          </div>
          <div className="flex flex-col items-start gap-6 lg:items-end">
            <p className="font-headline-lg text-5xl font-extrabold tracking-tight text-white md:text-6xl">ATF27</p>
            <AtfCountdown />
            <div className="flex items-center gap-4 text-white/70">
              <span className="h-px w-10 bg-primary-container" aria-hidden />
              <OptImg src="/logo-light.png" alt="Erzurum Yüksek İrtifa Kamp Merkezi" altEn="Erzurum High Altitude Camp Centre" widths={[256, 384]} sizes="160px" className="h-auto w-[120px] md:w-[150px]" />
            </div>
          </div>
        </div>
      </section>

      <PageTitle
        title={<L tr="Antalya Turizm Fuarı (ATF)" en="Antalya Tourism Fair (ATF)" />}
        subtitle={
          <L
            tr="ATF World, fuarın resmî mobil uygulamasıdır. Uygulama ve katılım ayrıntıları için fuarın resmî sitesine bakın."
            en="ATF World is the fair's official mobile app. For app and participation details, see the fair's official website."
          />
        }
      />

      <section className="px-margin-mobile py-10 md:px-margin md:py-14">
        <div className="mx-auto grid max-w-[1400px] gap-8 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div>
            <h2 className="font-headline-lg text-3xl font-extrabold tracking-tight">
              <L tr="ATF nedir?" en="What is ATF?" />
            </h2>
            <div className="mt-5 space-y-4 font-body-lg text-lg text-on-surface-variant">
              <p>
                <L
                  tr="Antalya Turizm Fuarı (ATF), 2019'dan beri GMT Fuarcılık tarafından Antalya'da, ANFAŞ Fuar Merkezi'nde düzenlenen bir turizm iş fuarıdır. Seyahat acentelerini, otelleri, destinasyon yönetimlerini ve tur operatörlerini aynı çatı altında buluşturur."
                  en="The Antalya Tourism Fair (ATF) is a tourism trade fair held since 2019 by GMT Fairs at the ANFAŞ Fair Centre in Antalya. It brings travel agencies, hotels, destination bodies and tour operators together under one roof."
                />
              </p>
              <p>
                <L
                  tr="Fuarın spor ve sağlık turizmine ayrılmış bir bölümü ve ayrı bir sahnesi bulunur. Ticaret Bakanlığı, ATF25'te sağlık ve spor turizmi firmaları için stant katılımına %60 destek verilen etkinlikler listesine fuarı almıştır."
                  en="The fair has a section and a stage dedicated to sports and health tourism. For ATF25 the Ministry of Trade listed it among supported events, with 60% booth support for health and sports tourism companies."
                />
              </p>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden rounded-md bg-ink">
            <OptImg
              src="/images/hero-palandoken.jpg"
              alt="Palandöken kayak merkezi"
              altEn="Palandöken ski centre"
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-primary-container px-margin-mobile py-12 text-white md:px-margin md:py-16">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="font-headline-lg text-3xl font-extrabold tracking-tight">
            <L tr="Rakamlarla ATF" en="ATF in numbers" />
          </h2>
          <dl className="mt-8 grid grid-cols-2 gap-6 lg:grid-cols-4">
            {FACTS.map((f) => (
              <div key={f.labelTr} className="rounded-md bg-black/15 p-6">
                <span className="material-symbols-outlined text-white" aria-hidden>
                  {f.icon}
                </span>
                <dd className="mt-3 text-4xl font-extrabold">
                  <L tr={f.tr} en={f.en} />
                </dd>
                <dt className="mt-1 text-sm text-white/90">
                  <L tr={f.labelTr} en={f.labelEn} />
                </dt>
              </div>
            ))}
          </dl>
          <p className="mt-6 text-sm text-white/85">
            <L
              tr="Rakamlar organizatörün ve basının açıkladığı ATF25 verileridir. 2026 edisyonu 26–28 Ekim 2026'da yapıldı; kesinleşmiş sonuç raporu bu sayfa hazırlanırken bulunamadı, bu yüzden yazılmadı."
              en="Figures are the ATF25 data published by the organiser and the press. The 2026 edition ran on 26–28 October 2026; no final results report was found when this page was prepared, so none is quoted."
            />
          </p>
        </div>
      </section>

      <section className="px-margin-mobile py-12 md:px-margin md:py-16">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="font-headline-lg text-3xl font-extrabold tracking-tight">
            <L tr="Spor turizminde Palandöken" en="Palandöken in sports tourism" />
          </h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {ADVANTAGES.map((a) => (
              <article key={a.trTitle} className="overflow-hidden rounded-md bg-surface-container">
                <div className="aspect-[16/10] overflow-hidden bg-ink">
                  <OptImg src={a.img} alt={a.trTitle} altEn={a.enTitle} sizes="(min-width: 768px) 33vw, 100vw" className="h-full w-full object-cover" />
                </div>
                <div className="p-6">
                  <span className="material-symbols-outlined text-primary" aria-hidden>
                    {a.icon}
                  </span>
                  <h3 className="mt-2 text-xl font-extrabold">
                    <L tr={a.trTitle} en={a.enTitle} />
                  </h3>
                  <p className="mt-3 text-on-surface-variant">
                    <L tr={a.tr} en={a.en} />
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="px-margin-mobile pb-12 md:px-margin md:pb-16">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="font-headline-lg text-3xl font-extrabold tracking-tight">
            <L tr="Konu, neden, amaç" en="Topic, reason, purpose" />
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-3">
            {PURPOSE.map((p) => (
              <article key={p.trLabel} className="rounded-md border-t-4 border-primary-container bg-surface-container p-6">
                <span className="material-symbols-outlined text-primary" aria-hidden>
                  {p.icon}
                </span>
                <h3 className="mt-2 font-label-caps text-label-caps text-primary uppercase">
                  <L tr={p.trLabel} en={p.enLabel} />
                </h3>
                <h4 className="mt-1 text-xl font-extrabold">
                  <L tr={p.trTitle} en={p.enTitle} />
                </h4>
                <p className="mt-3 text-on-surface-variant">
                  <L tr={p.tr} en={p.en} />
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink px-margin-mobile py-12 text-white md:px-margin md:py-16">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="font-headline-lg text-3xl font-extrabold tracking-tight">
            <L tr="Palandöken'den kareler" en="Scenes from Palandöken" />
          </h2>
          <ul className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-5">
            {GALLERY.map((g) => (
              <li key={g.src} className="group relative aspect-[3/4] overflow-hidden rounded-md bg-ink-soft">
                <OptImg src={g.src} alt={g.tr} altEn={g.en} sizes="(min-width: 768px) 20vw, 50vw" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <p className="absolute right-3 bottom-3 left-3 text-sm font-bold">
                  <L tr={g.tr} en={g.en} />
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="oteller" className="scroll-mt-6 px-margin-mobile py-12 md:px-margin md:py-16">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="font-headline-lg text-3xl font-extrabold tracking-tight">
            <L tr="Anlaşmalı Erzurum otelleri" en="Partner hotels in Erzurum" />
          </h2>
          <p className="mt-3 max-w-3xl text-on-surface-variant">
            <L
              tr="ATF 2027 kapsamında tur operatörleri, acenteler ve kulüp/milli takımlar için pistlere yakın dört otelle grup konaklaması ve kamp kontenjanı talep üzerinden planlanır. Kontenjan ve fiyat için karttaki düğmeyi kullanın; otelin adı talep formunun konu alanına otomatik yazılır."
              en="For ATF 2027, group accommodation and camp allotments for tour operators, agencies and club/national teams are arranged on request with four hotels close to the slopes. Use the button on each card for allotment and prices; the hotel name is filled into the request form's subject automatically."
            />
          </p>
          <AtfHotelFilter>
            {HOTELS.map((h) => (
              <article key={h.slug} data-cat={h.category === "both" ? "ski camp" : (h.category ?? "ski")} className="flex flex-col overflow-hidden rounded-md border border-surface-container-high bg-white shadow-sm">
                <Link href={`/rezervasyon/oteller/${h.slug}`} aria-label={h.name} className="relative block h-48 overflow-hidden bg-surface-container">
                  <OptImg
                    src={hotelCover(h.slug, h.cover)}
                    alt={h.name}
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="h-full w-full object-cover"
                    style={h.focus ? { objectPosition: h.focus } : undefined}
                  />
                  <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-sm bg-primary-container px-3 py-1 font-label-caps text-label-caps text-on-primary-container uppercase">
                    <span className="material-symbols-outlined text-[14px]" aria-hidden>
                      verified
                    </span>
                    <L tr="Anlaşmalı" en="Partner" />
                  </span>
                </Link>
                <div className="flex flex-1 flex-col gap-3 p-5">
                  <h3 className="text-lg leading-tight font-extrabold">{h.name}</h3>
                  <p className="text-sm text-on-surface-variant">
                    <L tr={h.tagline.tr} en={h.tagline.en} />
                  </p>
                  <ul className="grid grid-cols-2 gap-2 text-xs">
                    {h.facts.slice(0, 4).map((f) => (
                      <li key={f.value.tr} className="flex items-start gap-1.5 rounded-sm bg-surface-container px-2 py-1.5">
                        <span className="material-symbols-outlined text-[16px] text-primary" aria-hidden>
                          {f.icon}
                        </span>
                        <span className="leading-tight">
                          <span className="block text-on-surface-variant">
                            <L tr={f.label.tr} en={f.label.en} />
                          </span>
                          <span className="font-bold">
                            <L tr={f.value.tr} en={f.value.en} />
                          </span>
                        </span>
                      </li>
                    ))}
                  </ul>
                  <ul className="flex flex-wrap gap-1.5">
                    {h.amenities.slice(0, 4).map((a) => (
                      <li key={a.label.tr} className="rounded-full border border-surface-container-high px-2.5 py-1 text-xs font-semibold text-on-surface-variant">
                        <L tr={a.label.tr} en={a.label.en} />
                      </li>
                    ))}
                  </ul>
                  <a href={`tel:${h.phone}`} className="inline-flex items-center gap-1.5 text-sm font-bold text-on-surface hover:text-primary">
                    <span className="material-symbols-outlined text-[18px] text-primary" aria-hidden>
                      call
                    </span>
                    {h.phoneDisplay}
                  </a>
                  <div className="mt-auto flex flex-col gap-2">
                    <Link
                      href={`/rezervasyon/oteller/${h.slug}`}
                      className="inline-flex items-center justify-center gap-2 rounded-sm bg-ink px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary-container"
                    >
                      <L tr="Otel detayı" en="Hotel details" />
                    </Link>
                    <Link
                      href={`/rezervasyon?${new URLSearchParams({ brans: "Konaklama", konu: `ATF 2027 – ${h.name} kontenjan ve fiyat talebi` }).toString()}#rezervasyon`}
                      className="inline-flex items-center justify-center gap-2 rounded-sm border border-on-surface px-5 py-3 text-sm font-bold transition-colors hover:bg-on-surface hover:text-white"
                    >
                      <L tr="Kontenjan & fiyat iste" en="Request allotment & prices" />
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </AtfHotelFilter>
        </div>
      </section>

      <section className="px-margin-mobile pb-12 md:px-margin md:pb-16">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="font-headline-lg text-3xl font-extrabold tracking-tight">
            <L tr="ATF basında" en="ATF in the press" />
          </h2>
          <p className="mt-3 max-w-3xl text-on-surface-variant">
            <L
              tr="Aşağıdaki haberler ilgili yayınların kendi sitelerinde, kendi başlıklarıyla açılır."
              en="The stories below open on the publishers' own websites under their own headlines."
            />
          </p>
          <ul className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
            {PRESS.map((n) => (
              <li key={n.href}>
                <a
                  href={n.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex h-full flex-col rounded-md border border-surface-container-high bg-white p-5 transition-shadow hover:shadow-lg"
                >
                  <span className="font-label-caps text-label-caps text-primary uppercase">{n.source}</span>
                  <span className="mt-2 text-lg leading-snug font-extrabold">{n.title}</span>
                  <span className="mt-2 text-sm text-on-surface-variant">
                    <L tr={n.tr} en={n.en} />
                  </span>
                  <span className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-bold text-primary">
                    <L tr="Haberi aç" en="Open story" />
                    <span className="material-symbols-outlined text-[18px]" aria-hidden>
                      arrow_forward
                    </span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-margin-mobile pb-12 md:px-margin md:pb-16">
        <div className="mx-auto max-w-[1400px]">
          <h2 className="font-headline-lg text-3xl font-extrabold tracking-tight">
            <L tr="ATF geçmişi" en="ATF timeline" />
          </h2>
          <ol className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {EDITIONS.map((e) => (
              <li key={e.trWhen} className="rounded-md border-t-4 border-primary-container bg-surface-container p-6">
                <p className="font-label-caps text-label-caps text-primary uppercase">
                  <L tr={e.trWhen} en={e.enWhen} />
                </p>
                <h3 className="mt-2 text-lg font-extrabold">
                  <L tr={e.trTitle} en={e.enTitle} />
                </h3>
                <p className="mt-2 text-sm text-on-surface-variant">
                  <L tr={e.tr} en={e.en} />
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section id="kayit" className="scroll-mt-6 px-margin-mobile pb-12 md:px-margin md:pb-16">
        <div className="mx-auto grid max-w-[1400px] gap-6 md:grid-cols-2">
          <div className="rounded-md bg-ink p-8 text-white md:p-10">
            <span className="material-symbols-outlined text-primary-container" aria-hidden>
              edit_calendar
            </span>
            <h2 className="mt-3 text-2xl font-extrabold">
              <L tr="Ön görüşme ve kayıt" en="Pre-meeting and registration" />
            </h2>
            <p className="mt-3 text-white/80">
              <L
                tr="Fuar kapsamında kamp, konaklama ve tesis kullanımı hakkında görüşmek isteyen kurumlar için talep formunu kullanın. Talebiniz yönetim paneline düşer ve ekibimiz e-postayla dönüş yapar."
                en="If you want to discuss camps, accommodation and facility use in the context of the fair, use the request form. Your request goes to our admin panel and our team replies by email."
              />
            </p>
            <Link
              href={`/rezervasyon?${new URLSearchParams({ konu: "ATF – ön görüşme / kamp talebi" }).toString()}#rezervasyon`}
              className="mt-6 inline-flex items-center gap-2 rounded-sm bg-primary-container px-8 py-4 font-label-caps text-label-caps text-on-primary-container uppercase"
            >
              <L tr="Talep formuna git" en="Go to the request form" />
              <span className="material-symbols-outlined text-[18px]" aria-hidden>
                arrow_forward
              </span>
            </Link>
          </div>
          <div className="rounded-md bg-surface-container p-8 md:p-10">
            <span className="material-symbols-outlined text-primary" aria-hidden>
              how_to_reg
            </span>
            <h2 className="mt-3 text-2xl font-extrabold">
              <L tr="Forum 2027 kaydı ve görüşleriniz" en="Forum 2027 registration and your feedback" />
            </h2>
            <p className="mt-3 text-on-surface-variant">
              <L
                tr="Palandöken Uluslararası Yüksek İrtifa ve Kış Turizmi Forumu 16–17 Nisan 2027'de yapılır. Foruma kayıt olabilir, sayfa altındaki formla ATF ve fuarlarla ilgili görüş ve önerilerinizi iletebilirsiniz."
                en="The Palandöken International High Altitude & Winter Tourism Forum takes place on 16–17 April 2027. You can register for the forum and send your views and suggestions about ATF and trade fairs using the form at the bottom of the page."
              />
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                href="/forum/kayit"
                className="inline-flex items-center rounded-sm bg-ink px-8 py-4 font-label-caps text-label-caps text-white uppercase"
              >
                <L tr="Foruma kayıt ol" en="Register for the forum" />
              </Link>
              <a
                href="#geri-bildirim"
                className="inline-flex items-center rounded-sm border border-ink px-8 py-4 font-label-caps text-label-caps uppercase"
              >
                <L tr="Görüş bildir" en="Send feedback" />
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="px-margin-mobile pb-12 md:px-margin md:pb-20">
        <div className="mx-auto max-w-[1400px] rounded-md bg-surface-container p-8 md:p-12">
          <h2 className="font-headline-lg text-3xl font-extrabold tracking-tight">
            <L tr="Bir sonraki ATF: 26 Ekim 2027" en="The next ATF: 26 October 2027" />
          </h2>
          <p className="mt-4 max-w-3xl font-body-lg text-lg text-on-surface-variant">
            <L
              tr="ATF27, 26 Ekim 2027 için duyuruldu. Güncel tarih, stant ve katılım koşulları için fuarın resmî sitesine bakın."
              en="ATF27 has been announced for 26 October 2027. For current dates, booths and participation terms, see the fair's official website."
            />
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href="https://antalyaturizmfuari.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-sm bg-ink px-8 py-4 font-label-caps text-label-caps text-white uppercase"
            >
              <L tr="ATF resmî sitesi" en="Official ATF website" />
              <span className="material-symbols-outlined text-[18px]" aria-hidden>
                arrow_forward
              </span>
            </a>
            <Link
              href="/rezervasyon"
              className="inline-flex items-center rounded-sm border border-ink px-8 py-4 font-label-caps text-label-caps uppercase"
            >
              <L tr="Kamp talebi oluştur" en="Request a camp" />
            </Link>
          </div>
        </div>
      </section>
      <p className="px-margin-mobile pb-10 text-center text-xs text-on-surface-variant md:px-margin">
        <L
          tr="ATF adı ve logosu Antalya Turizm Fuarı organizatörüne aittir. Bu sayfa bilgilendirme amaçlıdır; resmî bir ortaklık veya katılım anlamına gelmez."
          en="The ATF name and logo belong to the Antalya Tourism Fair organiser. This page is for information only and does not imply an official partnership or participation."
        />
      </p>
    </main>
  );
}
