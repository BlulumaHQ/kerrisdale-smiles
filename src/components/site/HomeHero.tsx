// Hero工廠 H04 Split Screen — three photo slides (Sony, Dec 30 2026: slide 1 must have a photo), solid evergreen text panel.
import { Link } from "@tanstack/react-router";
import { HeroStage, type HeroSlide, type Reveal, type TextFx } from "@/components/hero-stage";
import { buttonStyles } from "@/components/site/Button";
import { HOME_HERO, type HeroCta, type HeroSlideCopy } from "@/content/pages";
import { CLINIC, routeTo, type Lang } from "@/content/site";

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

function Title({ lines, main }: { lines: string[]; main?: boolean | undefined }) {
  const H = main ? "h1" : "h2";
  return (
    <H
      data-hero-title
      className={
        main
          ? "font-display text-[clamp(1.85rem,3vw,2.9rem)] font-semibold leading-[1.06] text-on-dark"
          : "font-display text-[clamp(1.75rem,2.85vw,2.75rem)] font-semibold leading-[1.08] text-on-dark"
      }
    >
      {lines.map((l) => (
        <span key={l} className="block">{l}</span>
      ))}
    </H>
  );
}

function Panel({ lang, s, main }: { lang: Lang; s: HeroSlideCopy; main?: boolean | undefined }) {
  return (
    <div className="relative h-full">
      {/* mobile: bottom gradient; md+: solid brand panel on the left, photo visible on the right */}
      <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-primary-deep from-45% to-transparent to-[62%] md:inset-y-0 md:right-auto md:w-[54%] md:bg-none md:bg-primary-deep lg:w-[47%]" />
      <div aria-hidden className="absolute inset-y-0 left-[54%] hidden w-px bg-champagne/70 md:block lg:left-[47%]" />
      <div
        className="relative flex h-full w-full flex-col justify-end gap-5 pb-16 pr-5 md:w-[54%] md:justify-center md:pb-14 md:pr-10 lg:w-[47%] lg:pr-14"
        style={PAD}
      >
        <p data-hero-in className="eyebrow eyebrow-dark max-sm:hidden">{s.eyebrow}</p>
        <Title lines={s.title} main={main} />
        <p data-hero-in className="max-w-md text-base leading-relaxed text-on-dark-muted max-sm:hidden md:text-lg">{s.body}</p>
        <div data-hero-in className="flex flex-wrap gap-3">
          <Cta cta={s.primary} lang={lang} primary />
          <Cta cta={s.secondary} lang={lang} />
        </div>
      </div>
    </div>
  );
}

type Photo = { src: string; alt: Record<Lang, string>; pos: string; reveal: Reveal; textFx: TextFx };

const PHOTOS: Photo[] = [
  { src: "/images/service-surgical-examination.webp", alt: { en: "Smiling patient during a dental examination", zh: "患者面帶笑容接受牙科檢查" }, pos: "object-[84%_center]", reveal: "circle", textFx: "words" },
  { src: "/images/teeth-cleaning.webp", alt: { en: "Patient having a dental cleaning", zh: "患者正在洗牙" }, pos: "object-[50%_30%]", reveal: "slices", textFx: "lines" },
  { src: "/images/clinic-reception-front-desk.webp", alt: { en: "Reception desk at Dr. Joyce Wu Dental Kerrisdale", zh: "診所接待處" }, pos: "object-[40%_center]", reveal: "diagonal", textFx: "blur" },
];

export function HomeHero({ lang }: { lang: Lang }) {
  const slides: HeroSlide[] = PHOTOS.map((p, i) => ({
    kind: "photo",
    src: p.src,
    alt: p.alt[lang],
    photoPos: p.pos,
    photoArea: "inset-x-0 top-0 h-[60%] md:left-[54%] md:h-full lg:left-[47%]",
    reveal: p.reveal,
    textFx: p.textFx,
    content: <Panel lang={lang} s={HOME_HERO[lang].slides[i]!} main={i === 0} />,
  }));
  return (
    <HeroStage
      slides={slides}
      className={`bg-primary-deep ${HERO_H}`}
      overlay="linear-gradient(0deg, rgba(20,48,46,.35) 0%, rgba(20,48,46,0) 35%)"
      accent="#bfa06b"
    />
  );
}
