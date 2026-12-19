import type { Metadata } from "next";
import Image from "next/image";
import { HeroVideo } from "@/components/home/hero-video";
import { VisionColumns } from "@/components/home/vision-columns";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { getDictionary } from "@/lib/i18n";
import type { Locale } from "@/lib/i18n/config";
import { localeAlternates } from "@/lib/i18n/metadata";
import { BUSINESS_EMAIL } from "@/lib/site";

export function homeMetadata(locale: Locale): Metadata {
  const dict = getDictionary(locale);
  return {
    title: { absolute: "UNMARKED" },
    description: dict.hero.philosophy,
    alternates: localeAlternates(locale, "/"),
  };
}

export function HomeView({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <PageTransition>
      <main className="brand">
        <section className="hero" aria-labelledby="hero-heading">
          <HeroVideo label={dict.hero.video} />
          <div className="hero-overlay" />
          <div className="hero-content">
            <h1 id="hero-heading" className="hero-title">
              <span className="hero-line">{dict.hero.line1}</span>
              <span className="hero-line">
                <em>{dict.hero.line2}</em>.
              </span>
            </h1>
            <p className="hero-philosophy">{dict.hero.philosophy}</p>
            <div className="hero-foot">
              <a
                className="scroll-indicator"
                href="#vision"
                aria-label={dict.hero.scroll}
              >
                <span />
              </a>
            </div>
          </div>
        </section>

        <section className="vision" id="vision" aria-labelledby="vision-heading">
          <Reveal className="vision-intro">
            <p className="vision-kicker">{dict.vision.kicker}</p>
            <h2 id="vision-heading" className="vision-title">
              {dict.vision.title}
            </h2>
            <p className="vision-lead">{dict.vision.lead}</p>
          </Reveal>
          <VisionColumns items={dict.vision.items} />
        </section>

        <section className="about" id="about" aria-labelledby="about-heading">
          <Reveal className="about-copy">
            <p className="about-kicker" id="about-heading">
              UNMARKED
            </p>
            <p className="about-text">{dict.about.copy}</p>
            <p className="about-slogan">{dict.about.slogan}</p>
          </Reveal>
          <Reveal className="about-media" delay={0.055}>
            <figure>
              <Image
                src="/media/about.jpg"
                alt={dict.about.imageAlt}
                width={1800}
                height={2700}
                sizes="(max-width: 899px) 100vw, 46vw"
              />
            </figure>
          </Reveal>
        </section>

        <section className="contact" id="contact" aria-labelledby="contact-heading">
          <Reveal>
            <p className="vision-kicker" id="contact-heading">
              {dict.contact.kicker}
            </p>
            <p className="contact-copy">
              <span>{dict.contact.inquiries}</span>
              <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
            </p>
          </Reveal>
        </section>
      </main>
    </PageTransition>
  );
}
