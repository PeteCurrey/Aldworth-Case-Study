"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import Navbar from "@/components/Navbar";
import Reveal from "@/components/Reveal";
import SectionTag from "@/components/SectionTag";
import Counter from "@/components/Counter";

const metrics = [
  { value: 68, prefix: "+", suffix: "%", label: "Direct Booking Increase", detail: "Within first 90 days of launch" },
  { value: 0, prefix: "", suffix: "", label: "Avg. Session Duration", detail: "Up from 1m 18s on previous site", static: "4m 42s" },
  { value: 34, prefix: "-", suffix: "%", label: "OTA Dependency Reduction", detail: "Commission savings of approx. £180K annually" },
  { value: 112, prefix: "+", suffix: "%", label: "Mobile Conversion Rate", detail: "Tablet and mobile direct bookings doubled" },
];

const deliverables = [
  "Full website redesign across 40+ pages with bespoke CMS",
  "Immersive property showcases with parallax photography & ambient audio",
  "Integrated direct booking engine with dynamic pricing",
  "Virtual property tours with interactive room exploration",
  "Editorial content hub: 'The Aldworth Journal'",
  "Mobile-first responsive design optimised for tablet",
];

const techStack = [
  "Next.js 14",
  "Sanity CMS",
  "GSAP Animations",
  "Cloudinary",
  "Mews PMS Integration",
];

export default function CaseStudyPage() {
  return (
    <main className="relative overflow-hidden">
      <Navbar />

      {/* ─── Hero ─── */}
      <section className="relative h-screen min-h-[700px] flex items-end overflow-hidden">
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.12 }}
          animate={{ scale: 1 }}
          transition={{ duration: 10, ease: "easeOut" }}
        >
          <Image
            src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=1920&q=85"
            alt="The Aldworth Collection"
            fill
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-deep-charcoal via-deep-charcoal/40 to-deep-charcoal/10" />
        </motion.div>

        <div className="relative z-10 px-8 md:px-20 pb-20 md:pb-28 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="flex items-center gap-4 mb-4"
          >
            <span className="font-jost text-[0.6rem] tracking-[0.35em] uppercase text-aged-gold">
              Case Study #01
            </span>
            <span className="w-px h-3 bg-aged-gold/40" />
            <span className="font-jost text-[0.6rem] tracking-[0.25em] uppercase text-stone">
              Luxury Hospitality
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="font-cormorant text-[clamp(2.8rem,7vw,5.5rem)] font-light leading-[1.05] text-warm-white mb-6"
          >
            The Aldworth<br />
            <em className="italic text-gold-light">Collection</em>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.1, duration: 0.8 }}
            className="font-baskerville text-[clamp(0.9rem,1.4vw,1.05rem)] leading-[1.8] text-gold-pale max-w-lg"
          >
            Redefining boutique luxury across the British Isles — a digital
            experience that feels like stepping through the front door.
          </motion.p>
        </div>

        {/* Scroll indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.6 }}
          className="absolute bottom-10 right-10 md:right-20 flex flex-col items-center gap-3"
        >
          <span className="font-jost text-[0.55rem] tracking-[0.3em] uppercase text-stone [writing-mode:vertical-rl]">
            Scroll
          </span>
          <span className="w-px h-12 bg-gradient-to-b from-aged-gold to-transparent animate-pulse" />
        </motion.div>
      </section>

      {/* ─── Project Overview ─── */}
      <section className="max-w-6xl mx-auto px-8 md:px-20 py-28 md:py-40">
        <Reveal>
          <div className="grid md:grid-cols-[1fr_2fr] gap-16 items-start">
            <div className="space-y-8">
              <div>
                <div className="font-jost text-[0.6rem] tracking-[0.3em] uppercase text-stone mb-2">
                  Client
                </div>
                <div className="font-cormorant text-xl text-warm-white">
                  The Aldworth Collection
                </div>
              </div>
              <div>
                <div className="font-jost text-[0.6rem] tracking-[0.3em] uppercase text-stone mb-2">
                  Industry
                </div>
                <div className="font-cormorant text-xl text-warm-white">
                  Luxury Hospitality
                </div>
              </div>
              <div>
                <div className="font-jost text-[0.6rem] tracking-[0.3em] uppercase text-stone mb-2">
                  Timeline
                </div>
                <div className="font-cormorant text-xl text-warm-white">
                  14 Weeks
                </div>
              </div>
              <div>
                <div className="font-jost text-[0.6rem] tracking-[0.3em] uppercase text-stone mb-2">
                  Year
                </div>
                <div className="font-cormorant text-xl text-warm-white">
                  2024
                </div>
              </div>
            </div>

            <div>
              <SectionTag>The Challenge</SectionTag>
              <h2 className="font-cormorant text-[clamp(1.8rem,3vw,2.8rem)] font-light leading-[1.15] text-warm-white mb-8">
                A brand beloved offline,{" "}
                <em className="italic text-gold-light">invisible online</em>
              </h2>
              <p className="font-baskerville text-[0.92rem] leading-[1.85] text-stone mb-6">
                Despite a loyal returning guest base and strong word-of-mouth,
                The Aldworth Collection&apos;s digital presence was severely outdated.
                Their website, built in 2017 on a rigid template, failed to
                convey the sensory, atmospheric experience of staying at an
                Aldworth property.
              </p>
              <p className="font-baskerville text-[0.92rem] leading-[1.85] text-stone">
                Online direct bookings accounted for just 22% of total
                reservations, with the majority flowing through OTAs like
                Booking.com — costing the brand significant commission fees. The
                brief was clear: build a digital experience that feels like
                stepping into an Aldworth property.
              </p>
            </div>
          </div>
        </Reveal>
      </section>

      {/* ─── Client Quote ─── */}
      <section className="relative py-28 md:py-36 overflow-hidden">
        <div className="absolute inset-0 bg-forest" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_50%,rgba(184,151,106,0.06),transparent_60%)]" />
        <Reveal className="relative z-10 max-w-3xl mx-auto px-8 md:px-20 text-center">
          <span className="font-cormorant text-6xl text-aged-gold/30 leading-none block mb-6">
            &ldquo;
          </span>
          <p className="font-cormorant text-[clamp(1.3rem,2.4vw,1.9rem)] font-light italic leading-[1.6] text-gold-pale mb-10">
            We need people to feel the crackle of the fireplace, the weight of
            the linen, the view from the terrace — before they&apos;ve even arrived.
            Our current site is functional but soulless.
          </p>
          <div className="font-jost text-[0.7rem] tracking-[0.3em] uppercase text-aged-gold mb-1">
            Charlotte Aldworth
          </div>
          <div className="font-baskerville text-sm italic text-stone">
            Co-Founder &amp; Creative Director
          </div>
        </Reveal>
      </section>

      {/* ─── Deliverables & Tech ─── */}
      <section className="max-w-6xl mx-auto px-8 md:px-20 py-28 md:py-40">
        <div className="grid md:grid-cols-2 gap-20">
          <Reveal>
            <SectionTag>Deliverables</SectionTag>
            <h3 className="font-cormorant text-[clamp(1.6rem,2.5vw,2.4rem)] font-light text-warm-white mb-10">
              A complete digital <em className="italic text-gold-light">transformation</em>
            </h3>
            <ul className="space-y-5">
              {deliverables.map((item, i) => (
                <li key={i} className="flex items-start gap-4">
                  <span className="w-1.5 h-1.5 mt-2 bg-aged-gold/50 rotate-45 shrink-0" />
                  <span className="font-baskerville text-[0.88rem] leading-[1.7] text-stone">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.15}>
            <SectionTag>Design Direction</SectionTag>
            <h3 className="font-cormorant text-[clamp(1.6rem,2.5vw,2.4rem)] font-light text-warm-white mb-8">
              Warm, atmospheric, <em className="italic text-gold-light">cinematic</em>
            </h3>
            <p className="font-baskerville text-[0.9rem] leading-[1.85] text-stone mb-8">
              Deep earth tones — charcoal, forest green, aged gold — paired with
              full-bleed photography and generous whitespace. Typography is
              serif-led and editorial in feel. Subtle motion: soft parallax,
              gentle fade-ins, ambient background loops.
            </p>
            <p className="font-baskerville text-[0.9rem] leading-[1.85] text-stone mb-10">
              The experience should feel like turning the pages of a beautifully
              bound travel journal.
            </p>

            <div className="font-jost text-[0.6rem] tracking-[0.3em] uppercase text-aged-gold mb-5">
              Technology Stack
            </div>
            <div className="flex flex-wrap gap-2.5">
              {techStack.map((tech) => (
                <span
                  key={tech}
                  className="font-jost text-[0.72rem] tracking-wider text-stone border border-aged-gold/15 px-4 py-2 hover:border-aged-gold/40 transition-colors"
                >
                  {tech}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ─── Full-Width Image ─── */}
      <Reveal>
        <div className="relative w-full aspect-[21/9] overflow-hidden">
          <Image
            src="https://images.unsplash.com/photo-1618773928121-c32242e63f39?w=1920&q=80"
            alt="Aldworth Suite Interior"
            fill
            className="object-cover"
          />
          <div className="absolute inset-0 bg-deep-charcoal/20" />
        </div>
      </Reveal>

      {/* ─── Results / Metrics ─── */}
      <section className="py-28 md:py-40 bg-forest relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(184,151,106,0.05),transparent_60%),radial-gradient(ellipse_at_80%_50%,rgba(184,151,106,0.04),transparent_60%)]" />
        <div className="relative z-10 max-w-5xl mx-auto px-8 md:px-20">
          <Reveal className="text-center mb-20">
            <SectionTag center>Impact</SectionTag>
            <h2 className="font-cormorant text-[clamp(2rem,3.5vw,3rem)] font-light text-warm-white">
              Results within <em className="italic text-gold-light">the first 90 days</em>
            </h2>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {metrics.map((m, i) => (
              <Reveal key={i} delay={i * 0.1} className="text-center relative">
                <div className="font-cormorant text-[clamp(2.2rem,4vw,3.6rem)] font-light text-gold-light mb-2">
                  {m.static ? (
                    m.static
                  ) : (
                    <Counter target={m.value} prefix={m.prefix} suffix={m.suffix} />
                  )}
                </div>
                <div className="font-jost text-[0.68rem] tracking-[0.2em] uppercase text-gold-pale/70 mb-3">
                  {m.label}
                </div>
                <div className="font-baskerville text-[0.72rem] leading-[1.6] text-stone">
                  {m.detail}
                </div>
                {i < metrics.length - 1 && (
                  <div className="hidden md:block absolute right-0 top-[20%] h-[60%] w-px bg-aged-gold/15" />
                )}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ─── Client Testimonial ─── */}
      <section className="py-28 md:py-40">
        <Reveal className="max-w-3xl mx-auto px-8 md:px-20 text-center">
          <span className="font-cormorant text-7xl text-aged-gold/25 leading-none block mb-8">
            &ldquo;
          </span>
          <p className="font-cormorant text-[clamp(1.3rem,2.5vw,2rem)] font-light italic leading-[1.6] text-gold-pale mb-10">
            Avorria didn&apos;t just redesign our website — they translated our entire
            philosophy into a digital experience. Within three months of launch,
            our direct bookings increased by 68%, and we&apos;ve had two luxury travel
            publications feature us purely based on the strength of the new
            site. It&apos;s the single best investment we&apos;ve made in the brand.
          </p>
          <div className="font-jost text-[0.72rem] tracking-[0.3em] uppercase text-aged-gold mb-1">
            Edward Aldworth
          </div>
          <div className="font-baskerville text-sm italic text-stone">
            Co-Founder &amp; Managing Director, The Aldworth Collection
          </div>
        </Reveal>
      </section>

      {/* ─── Next Project CTA ─── */}
      <section className="border-t border-aged-gold/10 py-28">
        <Reveal className="max-w-4xl mx-auto px-8 md:px-20 text-center">
          <SectionTag center>Next Case Study</SectionTag>
          <h2 className="font-cormorant text-[clamp(2rem,4vw,3.5rem)] font-light text-warm-white mb-6">
            Ready to see <em className="italic text-gold-light">more</em>?
          </h2>
          <p className="font-baskerville text-[0.92rem] leading-[1.8] text-stone max-w-md mx-auto mb-10">
            Every project begins with a conversation. Tell us about yours.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-5">
            <Link
              href="#"
              className="inline-block font-jost text-[0.72rem] tracking-[0.3em] uppercase bg-aged-gold text-charcoal px-12 py-4 hover:bg-gold-light transition-all hover:-translate-y-0.5 hover:shadow-[0_12px_40px_rgba(184,151,106,0.2)]"
            >
              Start a Project
            </Link>
            <Link
              href="#"
              className="inline-block font-jost text-[0.72rem] tracking-[0.3em] uppercase text-aged-gold border border-aged-gold px-12 py-[15px] hover:bg-aged-gold/10 transition-all hover:-translate-y-0.5"
            >
              View All Work
            </Link>
          </div>
        </Reveal>
      </section>

      {/* ─── Footer ─── */}
      <footer className="border-t border-aged-gold/10 px-8 md:px-20 py-12">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <span className="font-jost text-[0.7rem] text-muted tracking-wider">
            &copy; 2024 Avorria. All rights reserved.
          </span>
          <span className="font-jost text-[0.65rem] text-muted tracking-[0.15em] uppercase">
            Digital Design &amp; Brand Agency —{" "}
            <Link href="https://www.avorria.co" className="text-aged-gold hover:text-gold-light transition-colors">
              avorria.co
            </Link>
          </span>
        </div>
      </footer>
    </main>
  );
}
