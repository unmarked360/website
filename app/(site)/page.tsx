import type { Metadata } from "next";
import Image from "next/image";
import { HeroVideo } from "@/components/home/hero-video";
import { VisionColumns } from "@/components/home/vision-columns";
import { PageTransition } from "@/components/motion/page-transition";
import { Reveal } from "@/components/motion/reveal";
import { ABOUT_COPY, BUSINESS_EMAIL, PHILOSOPHY, SLOGAN } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: "UNMARKED",
  },
  description: PHILOSOPHY,
};

export default function HomePage() {
  return (
    <PageTransition>
      <main className="brand">
        <section className="hero" aria-labelledby="hero-heading">
          <HeroVideo />
          <div className="hero-overlay" />
          <div className="hero-content">
            <h1 id="hero-heading" className="hero-title">
              <span className="hero-line">The game,</span>
              <span className="hero-line">
                <em>unmarked</em>.
              </span>
            </h1>
            <p className="hero-philosophy">{PHILOSOPHY}</p>
            <div className="hero-foot">
              <a
                className="scroll-indicator"
                href="#vision"
                aria-label="Scroll to the vision"
              >
                <span />
              </a>
            </div>
          </div>
        </section>

        <section className="vision" id="vision" aria-labelledby="vision-heading">
          <Reveal className="vision-intro">
            <p className="vision-kicker">Our vision</p>
            <h2 id="vision-heading" className="vision-title">
              Look a little closer.
            </h2>
            <p className="vision-lead">
              UNMARKED is built to change how people experience football: the details,
              the players and the conversations that usually pass unmarked.
            </p>
          </Reveal>
          <VisionColumns />
        </section>

        <section className="about" id="about" aria-labelledby="about-heading">
          <Reveal className="about-copy">
            <p className="about-kicker" id="about-heading">
              UNMARKED
            </p>
            <p className="about-text">{ABOUT_COPY}</p>
            <p className="about-slogan">{SLOGAN}</p>
          </Reveal>
          <Reveal className="about-media" delay={0.055}>
            <figure>
              <Image
                src="/media/about.jpg"
                alt="A silhouetted player heading a ball on a dusty pitch at dusk"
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
              Contact
            </p>
            <p className="contact-copy">
              <span>Business inquiries</span>
              <a href={`mailto:${BUSINESS_EMAIL}`}>{BUSINESS_EMAIL}</a>
            </p>
          </Reveal>
        </section>
      </main>
    </PageTransition>
  );
}
