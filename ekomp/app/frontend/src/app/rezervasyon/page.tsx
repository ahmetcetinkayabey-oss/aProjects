import type { ReactNode } from "react";
import type { Metadata } from "next";
import { pageMeta } from "@/lib/page-meta";
import Link from "@/components/locale-link";
import { FaqList } from "@/components/faq-list";
import { OptImg } from "@/components/opt-img";
import { PageTitle } from "@/components/page-title";
import { LocationSection } from "@/components/location-section";
import { ReservationCta } from "@/components/reservation-cta";
import { C, L } from "@/components/t";
import { getHotels } from "@/lib/hotels-data";
import { hotelCover } from "@/lib/hotels";

export const generateMetadata = (): Promise<Metadata> =>
  pageMeta(
    { title: "Rezervasyon", description: "Anlaşmalı otel, ekipman kiralama, branş bazlı kamp ve masa rezervasyonu için talep oluşturun." },
    { title: "Reservation", description: "Request accommodation at partner hotels, equipment rental, sport-specific camps and table bookings." },
    "rezervasyon",
  );


const EQUIPMENT = [
  { icon: "downhill_skiing", tr: "Kayak takımı", en: "Ski set" },
  { icon: "snowboarding", tr: "Snowboard takımı", en: "Snowboard set" },
  { icon: "sports_motorsports", tr: "Kask ve koruyucu ekipman", en: "Helmet and protective gear" },
  { icon: "fitness_center", tr: "Antrenman ekipmanı", en: "Training equipment" },
];

const BRANCHES = [
  { icon: "sports_soccer", value: "Futbol", tr: "Futbol", en: "Football" },
  { icon: "directions_run", value: "Atletizm", tr: "Atletizm", en: "Athletics" },
  { icon: "pool", value: "Yüzme", tr: "Yüzme", en: "Swimming" },
  { icon: "sports_martial_arts", value: "Dövüş Sporları", tr: "Dövüş sporları", en: "Combat sports" },
  { icon: "downhill_skiing", value: "Kış Sporları & Curling", tr: "Kış sporları ve curling", en: "Winter sports and curling" },
  { icon: "sports_volleyball", value: "Salon Sporları", tr: "Salon sporları", en: "Indoor sports" },
];

const DINING = [
  {
    icon: "restaurant",
    tr: "Palandöken Restoran",
    en: "Palandöken Restaurant",
    trText: "Kafileniz için toplu yemek ve masa ayırtma; sporcu beslenmesine uygun menü seçenekleri için talebinizi iletin.",
    enText: "Group meals and table bookings for your team; send a request for menu options suited to athlete nutrition.",
  },
  {
    icon: "local_cafe",
    tr: "Kapsül Kafe",
    en: "Kapsül Café",
    trText: "Antrenman arasında sıcak içecek ve hafif yiyecek için kafile masası ayırtın.",
    enText: "Reserve a group table for hot drinks and light meals between training sessions.",
  },
  {
    icon: "restaurant",
    tr: "Küre Kafe",
    en: "Küre Café",
    trText: "Palandöken'in yüksek kesimlerinde, manzaralı alanda kafile masası ayırtma ve sporcu beslenmesine uygun menü seçenekleri.",
    enText: "Group table bookings with a view in the upper part of Palandöken, with menu options suited to athlete nutrition.",
  },
  {
    icon: "local_cafe",
    tr: "Seki Kafe ve Sporcu Dinlenme Alanı",
    en: "Seki Café and Athlete Lounge",
    trText: "Antrenman sonrası dinlenme, hafif yiyecek ve takım toplantıları için uygun oturma alanları.",
    enText: "Seating areas for post-training rest, light meals and team meetings.",
  },
];

const ANCHORS = [
  { id: "oteller", icon: "hotel", tr: "Oteller", en: "Hotels" },
  { id: "ekipman", icon: "downhill_skiing", tr: "Ekipman kiralama", en: "Equipment rental" },
  { id: "brans", icon: "sports", tr: "Branş kampı", en: "Sport camp" },
  { id: "masa", icon: "restaurant", tr: "Masa", en: "Tables" },
  { id: "test", icon: "monitor_heart", tr: "Performans testi", en: "Performance tests" },
  { id: "sss", icon: "help", tr: "Sık sorulan sorular", en: "FAQ" },
];

const q = (params: Record<string, string>) => `/rezervasyon?${new URLSearchParams(params).toString()}#rezervasyon`;

function SectionTitle({ title, text }: { title: ReactNode; text: ReactNode }) {
  return (
    <>
      <h2 className="reveal font-headline-lg text-[28px] font-extrabold tracking-tight text-on-surface md:text-4xl">{title}</h2>
      <p className="mt-3 max-w-2xl text-on-surface-variant">{text}</p>
    </>
  );
}

export default async function ReservationPage() {
  const HOTELS = await getHotels();
  return (
    <main className="w-full bg-surface">
      <PageTitle
        title={<L tr="Rezervasyon" en="Reservation" />}
        subtitle={<C k="rez.subtitle" />}
      />

      <nav aria-label="Rezervasyon bölümleri" className="px-margin-mobile pt-8 md:px-margin">
        <ul className="mx-auto flex max-w-[1400px] flex-wrap gap-3">
          {ANCHORS.map((a) => (
            <li key={a.id}>
              <a
                href={`#${a.id}`}
                className="inline-flex items-center gap-2 rounded-full border border-surface-container-high bg-white px-5 py-2.5 text-sm font-bold text-on-surface transition-colors hover:border-primary hover:text-primary"
              >
                <span className="material-symbols-outlined text-[18px]">{a.icon}</span>
                <L tr={a.tr} en={a.en} />
              </a>
            </li>
          ))}
        </ul>
      </nav>

      <section id="oteller" className="scroll-mt-6 px-margin-mobile py-12 md:px-margin md:py-16">
        <div className="mx-auto max-w-[1400px]">
          <SectionTitle title={<C k="rez.hotels.title" />} text={<C k="rez.hotels.text" />} />
          <div className="stagger mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {HOTELS.map((h) => {
              const img = hotelCover(h.slug, h.cover);
              return (
                <article
                  key={h.slug}
                  className="reveal group flex flex-col overflow-hidden rounded-3xl border border-surface-container-high bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
                >
                  <Link href={`/rezervasyon/oteller/${h.slug}`} aria-label={h.name} className="relative block h-56 overflow-hidden bg-surface-container">
                    <OptImg
                      sizes="(min-width:1280px) 25vw, (min-width:768px) 50vw, 100vw"
                      src={img}
                      alt={h.name}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={h.focus ? { objectPosition: h.focus } : undefined}
                    />
                    <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                    <span className="absolute top-4 left-4 inline-flex items-center gap-1 rounded-full bg-primary-container px-3 py-1 font-label-caps text-label-caps text-on-primary-container uppercase">
                      <span className="material-symbols-outlined text-[14px]">verified</span>
                      <L tr="Anlaşmalı" en="Partner" />
                    </span>
                    <h3 className="absolute right-4 bottom-4 left-4 font-headline-md text-xl leading-tight font-extrabold text-white drop-shadow">{h.name}</h3>
                  </Link>
                  <div className="flex flex-1 flex-col gap-3 p-5">
                    <Link
                      href={`/rezervasyon/oteller/${h.slug}`}
                      className="mt-auto inline-flex items-center justify-center gap-2 rounded-full bg-ink px-5 py-3.5 text-center text-sm font-bold text-white transition-colors hover:bg-primary-container hover:text-on-primary-container"
                    >
                      <L tr="Detay" en="Details" />
                      <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                    </Link>
                    <Link
                      href={q({ brans: "Konaklama", konu: `${h.name} – fiyat ve doluluk bilgisi` })}
                      className="inline-flex items-center justify-center gap-2 rounded-full border border-on-surface px-5 py-3 text-center text-sm font-bold text-on-surface transition-colors hover:bg-on-surface hover:text-white"
                    >
                      <span className="material-symbols-outlined text-[18px]">event_available</span>
                      <L tr="Rezervasyon talebi" en="Request a booking" />
                    </Link>
                    <div className="flex items-center justify-between border-t border-surface-container-high pt-3 text-xs font-bold text-on-surface-variant">
                      <a href={h.url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-primary">
                        <span className="material-symbols-outlined text-[16px]">language</span>
                        <L tr="Otel sitesi" en="Hotel website" />
                      </a>
                      <a href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(h.mapQuery)}`} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-primary">
                        <span className="material-symbols-outlined text-[16px]">location_on</span>
                        <L tr="Haritada gör" en="View on map" />
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          <ol className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              { tr: "Talep gönderin", en: "Send a request", trText: "Otel, kafile büyüklüğü ve tarihleri formda belirtin.", enText: "Tell us the hotel, group size and dates in the form." },
              { tr: "Teklif alın", en: "Get an offer", trText: "Ekibimiz fiyat ve doluluk bilgisini size iletir.", enText: "Our team sends you prices and availability." },
              { tr: "Kampınızı planlayın", en: "Plan your camp", trText: "Konaklama, tesis kullanımı ve ekipman tek yerden planlanır.", enText: "Accommodation, facility use and equipment are planned in one place." },
            ].map((step, i) => (
              <li key={step.tr} className="flex gap-4 rounded-2xl border border-surface-container-high bg-surface-container-low p-5">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary-container font-bold text-on-primary-container">{i + 1}</span>
                <div>
                  <h3 className="font-bold text-on-surface"><L tr={step.tr} en={step.en} /></h3>
                  <p className="mt-1 text-sm text-on-surface-variant"><L tr={step.trText} en={step.enText} /></p>
                </div>
              </li>
            ))}
          </ol>

          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{
              __html: JSON.stringify({
                "@context": "https://schema.org",
                "@graph": HOTELS.map((h) => ({
                  "@type": "Hotel",
                  name: h.name,
                  url: h.url,
                  image: hotelCover(h.slug, h.cover),
                  address: { "@type": "PostalAddress", addressLocality: "Palandöken, Erzurum", addressCountry: "TR" },
                })),
              }).replace(/</g, "\\u003c"),
            }}
          />
        </div>
      </section>

      <section id="ekipman" className="scroll-mt-6 bg-surface-container-low px-margin-mobile py-12 md:px-margin md:py-16">
        <div className="mx-auto max-w-[1400px]">
          <SectionTitle title={<C k="rez.equip.title" />} text={<C k="rez.equip.text" />} />
          <ul className="stagger mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {EQUIPMENT.map((e) => (
              <li key={e.icon + e.tr}>
                <Link
                  href={q({ brans: "Ekipman kiralama", konu: `${e.tr} – fiyat ve uygunluk bilgisi` })}
                  className="reveal flex h-full flex-col items-center gap-3 rounded-2xl border border-surface-container-high bg-white p-6 text-center transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="material-symbols-outlined text-[36px] text-primary">{e.icon}</span>
                  <span className="text-sm font-bold text-on-surface">
                    <L tr={e.tr} en={e.en} />
                  </span>
                  <span className="text-xs font-bold text-primary">
                    <L tr="Fiyat için iletişime geçin" en="Contact us for prices" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="brans" className="scroll-mt-6 px-margin-mobile py-12 md:px-margin md:py-16">
        <div className="mx-auto max-w-[1400px]">
          <SectionTitle title={<C k="rez.branch.title" />} text={<C k="rez.branch.text" />} />
          <ul className="stagger mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {BRANCHES.map((b) => (
              <li key={b.value}>
                <Link
                  href={q({ brans: b.value })}
                  className="reveal flex h-full flex-col items-center gap-2 rounded-2xl border border-surface-container-high bg-white p-5 text-center transition hover:-translate-y-1 hover:shadow-lg"
                >
                  <span className="material-symbols-outlined text-[32px] text-primary">{b.icon}</span>
                  <span className="text-sm font-bold text-on-surface">
                    <L tr={b.tr} en={b.en} />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="masa" className="scroll-mt-6 bg-surface-container-low px-margin-mobile py-12 md:px-margin md:py-16">
        <div className="mx-auto max-w-[1400px]">
          <SectionTitle title={<C k="rez.tables.title" />} text={<C k="rez.tables.text" />} />
          <div className="stagger mt-8 grid gap-6 md:grid-cols-2">
            {DINING.map((d) => (
              <article key={d.tr} className="reveal rounded-3xl border border-surface-container-high bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl md:p-8">
                <span className="material-symbols-outlined text-[32px] text-primary">{d.icon}</span>
                <h3 className="mt-3 font-headline-md text-xl font-bold text-on-surface">
                  <L tr={d.tr} en={d.en} />
                </h3>
                <p className="mt-2 text-on-surface-variant">
                  <L tr={d.trText} en={d.enText} />
                </p>
                <Link
                  href={q({ brans: "Masa rezervasyonu", konu: `Masa rezervasyonu – ${d.tr}` })}
                  className="mt-5 inline-flex items-center gap-1 text-sm font-bold text-primary hover:underline"
                >
                  <L tr="Doluluk için iletişime geçin" en="Contact us for availability" />
                  <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="test" className="scroll-mt-6 px-margin-mobile py-12 md:px-margin md:py-16">
        <div className="mx-auto max-w-[1400px]">
          <div className="reveal relative overflow-hidden rounded-3xl bg-ink p-8 text-white md:p-12">
            <span className="material-symbols-outlined pointer-events-none absolute -right-4 -bottom-6 text-[200px] text-white/5">monitor_heart</span>
            <span className="inline-flex rounded-full bg-primary-container px-3 py-1 font-label-caps text-label-caps text-on-primary-container uppercase">
              <C k="rez.test.badge" />
            </span>
            <h2 className="mt-4 max-w-2xl font-headline-lg text-[28px] font-extrabold tracking-tight md:text-4xl">
              <C k="rez.test.title" />
            </h2>
            <p className="mt-3 max-w-2xl text-white/75">
              <C k="rez.test.text" />
            </p>
            <Link
              href={q({ brans: "Performans testi", konu: "Performans testi randevusu" })}
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-primary-container px-7 py-3.5 text-sm font-bold text-on-primary-container transition-colors hover:bg-white"
            >
              <C k="rez.test.button" />
              <span className="material-symbols-outlined text-[18px]">arrow_forward</span>
            </Link>
          </div>
        </div>
      </section>

      <section id="sss" className="scroll-mt-6 bg-surface-container-low px-margin-mobile py-12 md:px-margin md:py-16">
        <div className="mx-auto max-w-[1400px]">
          <SectionTitle title={<C k="rez.faq.title" />} text={<C k="rez.faq.text" />} />
          <div className="mt-8 max-w-3xl">
            <FaqList
              items={[1, 2, 3, 4, 5].map((n) => ({
                q: <C k={`rez.faq.${n}.q`} />,
                a: <C k={`rez.faq.${n}.a`} />,
              }))}
            />
          </div>
        </div>
      </section>

      <ReservationCta />
      <LocationSection />
    </main>
  );
}
