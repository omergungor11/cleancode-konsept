"use client";

import Image from "next/image";
import { motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, useState } from "react";
import styles from "./IntroSections.module.css";

const partners = [
  ["Mikkena", "mikkena.svg"],
  ["Royal Beverage", "royal-beverage.svg"],
  ["Devolli Group", "devolli.svg"],
  ["Doctor Chimney", "doctor-chimney.svg"],
  ["Swiss Diamond Lugano", "swiss-diamond-lugano.png"],
  ["Stromwerk", "stromwerk.svg"],
  ["Rapture", "rapture.svg"],
  ["Hotel Garden", "hotel-garden.svg"],
  ["Garden Downtown", "garden-downtown.png"],
  ["Sharrcem", "sharrcem.svg"],
  ["Kosovo Energy", "kosovoenergy.svg"],
  ["MCA Kosovo", "mca-kosovo.svg"],
  ["AAB College", "aab-college.svg"],
  ["Integra", "integra.png"],
  ["Angel by Vjosa", "angel-by-vjosa.svg"],
  ["Premium Bakery", "premium-bakery.png"],
  ["CDF", "cdf.png"],
  ["TOML", "toml.png"],
  ["Flexograf", "flexograf.svg"],
  ["Melody Play", "melody-play.svg"],
  ["Mokne", "mokne.svg"],
  ["GIZ", "giz.svg"],
  ["Vita", "vita.png"],
  ["Tre Pika", "trepika.png"],
  ["UNDP", "undp.png"],
  ["Sniffles", "sniffles.svg"],
  ["Autostrada Biennale", "autostrada-biennale.svg"],
  ["Kujtesa", "kujtesa.png"],
  ["Sirius Wine", "sirius-wine.svg"],
  ["UArchitects", "uarchitects.png"],
  ["Binni", "binni.svg"],
  ["Speeex", "speeex.svg"],
  ["ITP Prizren", "itp.svg"],
] as const;

const benefits = [
  {
    eyebrow: "YOUR BRAND",
    title: "Your Brand\nOur Work",
    text: "We work behind the scenes while you own the client relationship. From design to development, every detail is handled under your brand.",
    graphic: "brand",
  },
  {
    eyebrow: "CLEAR PROCESS",
    title: "Clear Process\nZero Surprises",
    text: "Defined milestones, regular updates, and transparent communication keep every project moving with confidence.",
    graphic: "process",
  },
  {
    eyebrow: "ROOM TO GROW",
    title: "Scale Without\nCompromise",
    text: "From individual projects to ongoing partnerships, we adapt to your needs while maintaining the same attention to detail, quality, and accountability.",
    graphic: "scale",
  },
  {
    eyebrow: "BUILT TO LAST",
    title: "Quality in\nEvery Detail",
    text: "Structured QA, testing, and handoffs on every release, so what reaches your client is finished.",
    graphic: "quality",
  },
  {
    eyebrow: "ONE CONTACT",
    title: "One Contact\nFull Accountability",
    text: "One dedicated contact coordinates strategy, design, development, and QA—keeping communication simple and delivery accountable.",
    graphic: "contact",
  },
  {
    eyebrow: "YOUR CLIENTS",
    title: "Your Clients\nYour Relationships",
    text: "NDA protection, discretion, and client ownership on every engagement.",
    graphic: "clients",
  },
] as const;

const aboutLines = [
  { before: ["Partnership", "Is", "When"], chip: "about-chip-1.webp", after: ["Delivery"] },
  { before: ["Feels", "Like", "Your", "Own"], chip: "about-chip-2.webp", after: ["Team"] },
  { before: ["Doing", "The", "Work"], chip: "about-chip-3.webp", after: ["Under", "Your", "Name"] },
];

function BenefitGraphic({ type }: { type: (typeof benefits)[number]["graphic"] }) {
  if (type === "brand") {
    return (
      <svg viewBox="0 0 220 180" aria-hidden="true" className={styles.graphic}>
        <circle cx="110" cy="90" r="63" />
        <circle cx="110" cy="90" r="45" />
        <circle cx="110" cy="90" r="27" />
        <path d="M104 90h12M110 84v12" />
      </svg>
    );
  }
  if (type === "process") {
    return (
      <svg viewBox="0 0 220 180" aria-hidden="true" className={styles.graphic}>
        <path d="M42 54h136M42 90h136M42 126h136" />
        <circle cx="65" cy="54" r="9" />
        <circle cx="111" cy="90" r="9" />
        <circle cx="157" cy="126" r="9" />
      </svg>
    );
  }
  if (type === "scale") {
    return (
      <svg viewBox="0 0 220 180" aria-hidden="true" className={styles.graphic}>
        <path d="M36 142h150M54 142V97h29v45M101 142V68h29v74M148 142V38h29v104" />
        <path d="m50 67 39-24 30 7 52-29m-18-1 18 1-1 18" />
      </svg>
    );
  }
  if (type === "quality") {
    return (
      <svg viewBox="0 0 220 180" aria-hidden="true" className={styles.graphic}>
        <path d="M110 30c34 0 62 28 62 62 0 14-5 28-14 38M110 30c-34 0-62 28-62 62 0 14 5 28 14 38M65 141c12 9 28 14 45 14 18 0 35-7 48-18" />
        <circle cx="110" cy="91" r="25" />
        <path d="m99 91 8 8 16-18" />
      </svg>
    );
  }
  if (type === "contact") {
    return (
      <svg viewBox="0 0 220 180" aria-hidden="true" className={styles.graphic}>
        <circle cx="110" cy="64" r="24" />
        <path d="M56 151c4-31 25-49 54-49s50 18 54 49M44 54h24M152 54h24M110 24v18" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 220 180" aria-hidden="true" className={styles.graphic}>
      <path d="M110 35 164 66v52l-54 31-54-31V66z" />
      <path d="M89 88V76a21 21 0 0 1 42 0v12M83 88h54v37H83z" />
      <circle cx="110" cy="105" r="4" />
    </svg>
  );
}

export default function IntroSections() {
  const reducedMotion = useReducedMotion();
  const aboutRef = useRef<HTMLElement>(null);
  const benefitsRef = useRef<HTMLElement>(null);
  const { scrollYProgress: aboutProgress } = useScroll({
    target: aboutRef,
    offset: ["start end", "end start"],
  });
  const { scrollYProgress } = useScroll({
    target: benefitsRef,
    offset: ["start start", "end end"],
  });
  const activeProgress = useTransform(scrollYProgress, [0, 1], [0, benefits.length - 1]);
  const [activeBenefit, setActiveBenefit] = useState(0);
  const [activeAboutLine, setActiveAboutLine] = useState(0);
  const heroSequence = {
    hidden: {},
    visible: {
      transition: {
        delayChildren: reducedMotion ? 0 : 0.06,
        staggerChildren: reducedMotion ? 0 : 0.13,
      },
    },
  };
  const heroItem = {
    hidden: { opacity: 0, y: 24 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: reducedMotion ? 0 : 0.78,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    },
  };

  useMotionValueEvent(aboutProgress, "change", (value) => {
    setActiveAboutLine(Math.min(aboutLines.length - 1, Math.max(0, Math.floor(value * aboutLines.length))));
  });

  useMotionValueEvent(activeProgress, "change", (value) => {
    setActiveBenefit(Math.min(benefits.length - 1, Math.max(0, Math.round(value))));
  });

  const repeatedPartners = [...partners, ...partners];

  return (
    <>
      <section className={styles.hero} id="top" aria-labelledby="hero-title">
        <div className={styles.heroGrain} aria-hidden="true" />
        <motion.div
          className={styles.heroContent}
          variants={heroSequence}
          initial={reducedMotion ? false : "hidden"}
          animate="visible"
        >
          <motion.h1 id="hero-title" variants={heroItem}>
            <span className={styles.desktopTitle}>
              Your Digital Execution Partner
              <br /> for Strategy, Design &amp; Technology
            </span>
            <span className={styles.mobileTitle}>
              Your Digital<br />Execution Partner<br />for Strategy, Design<br />&amp; Technology
            </span>
          </motion.h1>
          <motion.p variants={heroItem}>
            <span className={styles.desktopBody}>
              We partner with agencies, brands, and organizations worldwide to deliver scalable
              websites, digital platforms, and ongoing technical support through white-label,
              project-based, and long-term delivery partnerships.
            </span>
            <span className={styles.mobileBody}>
              We partner with agencies, brands, and<br />
              organizations worldwide to deliver<br />
              scalable websites, digital platforms, and<br />
              ongoing technical support through<br />
              white-label, project-based, and long-term<br />
              delivery partnerships.
            </span>
          </motion.p>
          <motion.div className={styles.heroActions} variants={heroItem}>
            <a className={styles.primaryButton} href="#contact">
              Book a Partnership Call
            </a>
            <a className={styles.secondaryButton} href="#collaboration">
              Explore Partnership Models
            </a>
          </motion.div>
        </motion.div>
      </section>

      <div className={styles.logoMarquee} aria-label="Selected clients">
        <div className={styles.logoTrack}>
          {repeatedPartners.map(([name, asset], index) => (
            <div className={styles.logoCell} key={`${asset}-${index}`} aria-hidden={index >= partners.length}>
              <Image
                src={`/img/partners/${asset}`}
                alt={index < partners.length ? name : ""}
                width={155}
                height={64}
                sizes="155px"
                unoptimized
              />
            </div>
          ))}
        </div>
      </div>

      <section className={styles.about} id="about" ref={aboutRef} aria-labelledby="about-title">
        <h2
          id="about-title"
          aria-label="Partnership Is When Delivery Feels Like Your Own Team Doing The Work Under Your Name"
        >
          {aboutLines.map((line, lineIndex) => (
            <span
              className={`${styles.aboutLine} ${lineIndex === activeAboutLine ? styles.aboutLineActive : ""}`}
              key={line.chip}
              aria-hidden="true"
            >
              {line.before.map((word) => <span className={styles.aboutWord} key={word}>{word}</span>)}
              <span className={styles.aboutChip}>
                <Image src={`/img/pics/${line.chip}`} alt="" fill sizes="1.08em" />
              </span>
              {line.after.map((word) => <span className={styles.aboutWord} key={word}>{word}</span>)}
            </span>
          ))}
        </h2>
      </section>

      <section className={styles.benefits} id="partnership" ref={benefitsRef} aria-labelledby="benefits-title">
        <div className={styles.benefitsSticky}>
          <div className={styles.benefitsTitleTrack} aria-hidden="true">
            <span>Why partner with Clleancode?&nbsp; Why partner with Clleancode?&nbsp;</span>
          </div>
          <h2 className={styles.srOnly} id="benefits-title">
            Why partner with Clleancode?
          </h2>
          <div className={styles.benefitProgress} aria-hidden="true">
            {benefits.map((benefit, index) => (
              <span className={index <= activeBenefit ? styles.progressActive : ""} key={benefit.graphic} />
            ))}
          </div>
          <motion.article
            className={styles.benefitCard}
            key={activeBenefit}
            initial={reducedMotion ? false : { opacity: 0, y: 34, scale: 0.95, rotateX: 3 }}
            animate={{ opacity: 1, y: 0, scale: 1, rotateX: 0 }}
            transition={{ duration: reducedMotion ? 0 : 0.58, ease: [0.22, 1, 0.36, 1] }}
            aria-live="polite"
          >
            <div className={styles.benefitTopline}>
              <span>{benefits[activeBenefit].eyebrow}</span>
              <span className={styles.benefitNumber}>0{activeBenefit + 1}<i>/06</i></span>
            </div>
            <BenefitGraphic type={benefits[activeBenefit].graphic} />
            <div className={styles.benefitCopy}>
              <h3>{benefits[activeBenefit].title}</h3>
              <p>{benefits[activeBenefit].text}</p>
            </div>
          </motion.article>
        </div>
      </section>
    </>
  );
}
