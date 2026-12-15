// Hero工廠 H04 Split Screen — slide 1 designed (dots canvas), slides 2+ photo with a solid evergreen text panel.
import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { HeroStage, type HeroSlide, type Reveal, type TextFx } from "@/components/hero-stage";
import { buttonStyles } from "@/components/site/Button";
import { HOME_HERO, META, type HeroCta, type HeroSlideCopy } from "@/content/pages";
import { CLINIC, routeTo, SERVICE_KEYS, UI, type Lang } from "@/content/site";

// header = 44px utility bar + 76px main bar
const HERO_H =
  "h-[max(440px,min(560px,calc(100svh-240px)))] md:h-[min(70svh,640px)] lg:h-[max(460px,min(80svh,750px,calc(100svh-184px)))]";

const PAD = { paddingLeft: "max(1.25rem, calc((100vw - 1240px) / 2 + 1.25rem))" };

function Cta({ cta, lang, primary }: { cta: HeroCta; lang: Lang; primary?: boolean }) {
  const cls = buttonStyles({ variant: primary ? "champagne" : "ghostDark", size: "lg" });
  if ("tel" in cta) return <a href={CLINIC.phoneHref} className={cls}>{cta.label}</a>;
  return (
    <Link to={routeTo(cta.page, lang)} {...(cta.hash ? { hash: cta.hash } : {})} className={cls}>
      {cta.label}
    </Link>
  );
}

function Title({ lines, main }: { lines: string[]; main?: boolean }) {
  const H = main ? "h1" : "h2";
  return (
    <H
      data-hero-title
      className={
        main
          ? "font-display text-[clamp(2.1rem,4.6vw,4rem)] font-semibold leading-[1.06] text-on-dark"
          : "font-display text-[clamp(1.9rem,3.5vw,3.25rem)] font-semibold leading-[1.08] text-on-dark"
      }
    >
      {lines.map((l) => (
        <span key={l} className="block">{l}</span>
      ))}
    </H>
  );
}

function Panel({ lang, s }: { lang: Lang; s: HeroSlideCopy }) {
  return (
    <div className="relative h-full">
      {/* mobile: bottom gradient; md+: solid brand panel on the left, photo visible on the right */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-primary-deep via-primary-deep/80 to-transparent md:inset-y-0 md:right-auto md:w-[54%] md:bg-none md:bg-primary-deep lg:w-[47%]" />
      <div aria-hidden className="absolute inset-y-0 left-[54%] hidden w-px bg-champagne/70 md:block lg:left-[47%]" />
      <div
        className="relative flex h-full w-full flex-col justify-end gap-5 pb-20 pr-5 md:w-[54%] md:justify-center md:pb-14 md:pr-10 lg:w-[47%] lg:pr-14"
        style={PAD}
      >
        <p data-hero-in className="eyebrow eyebrow-dark">{s.eyebrow}</p>
        <Title lines={s.title} />
        <p data-hero-in className="max-w-md text-base leading-relaxed text-on-dark-muted max-sm:hidden md:text-lg">{s.body}</p>
        <div data-hero-in className="flex flex-wrap gap-3">
          <Cta cta={s.primary} lang={lang} primary />
          <Cta cta={s.secondary} lang={lang} />
        </div>
      </div>
    </div>
  );
}

function Opening({ lang }: { lang: Lang }) {
  const m = META.home[lang];
  const ui = UI[lang];
  const h = HOME_HERO[lang];
  return (
    <div className="relative h-full">
      <div className="mx-auto grid h-full max-w-[1240px] items-center gap-10 px-5 pb-16 md:pb-0 lg:grid-cols-[1.35fr_1fr]">
        <div className="flex flex-col gap-6">
          <p data-hero-in className="eyebrow eyebrow-dark">{lang === "en" ? "Dentist · Kerrisdale, Vancouver" : "牙科診所 · 溫哥華 Kerrisdale"}</p>
          <Title lines={h.title} main />
          <p data-hero-in className="max-w-xl text-base leading-relaxed text-on-dark-muted max-sm:hidden md:text-lg">{m.intro}</p>
          <div data-hero-in className="flex flex-wrap gap-3">
            <Link to={routeTo("contact", lang)} hash="inquiry" className={buttonStyles({ variant: "champagne", size: "lg" })}>
              {ui.request}
            </Link>
            <Link to={routeTo("home", lang)} hash="services" className={buttonStyles({ variant: "ghostDark", size: "lg" })}>
              {ui.explore}
            </Link>
          </div>
        </div>
        <nav data-hero-in aria-label={h.areas} className="hidden border-l border-champagne/60 pl-8 lg:block">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-champagne">{h.areas}</p>
          <ul className="mt-5">
            {SERVICE_KEYS.map((k, n) => (
              <li key={k} className="border-b border-on-dark/15 last:border-0">
                <Link to={routeTo(k, lang)} className="group flex items-baseline gap-4 py-4 text-on-dark transition-colors hover:text-champagne">
                  <span className="font-display text-sm text-champagne">0{n + 1}</span>
                  <span className="font-display text-2xl font-semibold xl:text-[1.75rem]">{ui.pageName[k]}</span>
                  <ArrowUpRight className="ml-auto size-5 opacity-50 transition-opacity group-hover:opacity-100" aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </div>
  );
}

const PHOTOS: { src: string; alt: Record<Lang, string>; reveal: Reveal; textFx: TextFx }[] = [
  { src: "/images/clinic-waiting-area.webp", alt: { en: "Bright patient waiting area with large windows", zh: "光線充足的候診區" }, reveal: "slices", textFx: "lines" },
  { src: "/images/service-general-consultation.webp", alt: { en: "Dentist explaining treatment to a patient", zh: "牙醫向患者說明治療選擇" }, reveal: "circle", textFx: "words" },
  { src: "/images/clinic-treatment-room.webp", alt: { en: "Clean treatment room with dental chair", zh: "整潔的牙科治療室" }, reveal: "diagonal", textFx: "blur" },
  { src: "/images/clinic-reception-front-desk.webp", alt: { en: "Reception desk at Dr. Joyce Wu Dental Kerrisdale", zh: "診所接待處" }, reveal: "shutters", textFx: "lines" },
];

export function HomeHero({ lang }: { lang: Lang }) {
  const slides: HeroSlide[] = [
    { kind: "designed", canvas: "dots", reveal: "fade", textFx: "chars", content: <Opening lang={lang} /> },
    ...HOME_HERO[lang].slides.slice(0, PHOTOS.length).map((copy, i) => ({ copy, p: PHOTOS[i]! })).map(({ copy, p }) => ({
      kind: "photo" as const,
      src: p.src,
      alt: p.alt[lang],
      reveal: p.reveal,
      textFx: p.textFx,
      content: <Panel lang={lang} s={copy} />,
    })),
  ];
  return (
    <HeroStage
      slides={slides}
      className={`bg-primary-deep ${HERO_H}`}
      overlay="linear-gradient(0deg, rgba(20,48,46,.35) 0%, rgba(20,48,46,0) 35%)"
      designedBg="radial-gradient(110% 90% at 78% 45%, #2f5c55 0%, #1f4a45 50%, #173a36 100%)"
      canvasColor="#bfa06b"
      accent="#bfa06b"
    />
  );
}
