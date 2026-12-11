"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import styles from "./ClosingSections.module.css";

const partnerLogos = [
  ["Mikkena", "mikkena.svg"],
  ["Royal Beverage", "royal-beverage.svg"],
  ["Devolli Group", "devolli.svg"],
  ["Doctor Chimney", "doctor-chimney.svg"],
  ["Swiss Diamond Lugano", "swiss-diamond-lugano.png"],
  ["Stromwerk", "stromwerk.svg"],
  ["Hotel Garden", "hotel-garden.svg"],
  ["Rapture", "rapture.svg"],
  ["Garden Downtown", "garden-downtown.png"],
  ["Sharrcem", "sharrcem.svg"],
  ["MCA Kosovo", "mca-kosovo.svg"],
  ["Kosovo Energy", "kosovoenergy.svg"],
  ["Kolegji AAB", "aab-college.svg"],
  ["Integra", "integra.png"],
  ["Angel by Vjosa", "angel-by-vjosa.svg"],
  ["Premium Bakery", "premium-bakery.png"],
  ["CDF", "cdf.png"],
  ["TOML", "toml.png"],
  ["Melody Play", "melody-play.svg"],
  ["Flexograf", "flexograf.svg"],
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

const projects = [
  {
    name: "Rapture Surfcamps",
    type: "TRAVEL & BOOKING EXPERIENCE",
    url: "https://www.rapturecamps.com/",
    image: "featured-rapture-surfcamps.webp",
    summary: "A website for an international surf and travel brand, bringing camps, destinations, and bookings into one connected experience.",
  },
  {
    name: "Mikkena",
    type: "WEBSITE DEVELOPMENT",
    url: "https://mikkena.com/",
    image: "featured-mikkena.webp",
    summary: "A marketing website developed and expanded through a multi-year collaboration, evolving alongside the brand’s needs.",
  },
  {
    name: "Stromwerk",
    type: "PRODUCT CONFIGURATION EXPERIENCE",
    url: "https://stromwerk.com/",
    image: "featured-stromwerk.webp",
    summary: "A website for a premium e-bike brand, combining configurable models with a clear path from product exploration to selection.",
  },
  {
    name: "Royal Beverage",
    type: "BRAND WEBSITE",
    url: "https://royalbev.com/",
    image: "featured-royal-beverage.webp",
    summary: "A website for a heritage cola brand, combining product storytelling with a distinctive visual identity. Recognised by CSS Design Awards.",
  },
  {
    name: "Hotel Garden",
    type: "HOTEL WEBSITE",
    url: "https://hotelgarden-ks.com/",
    image: "featured-hotel-garden.webp",
    summary: "A website for a hotel in Kosovo, showcasing its rooms, spa, and event spaces.",
  },
  {
    name: "Sharrcem",
    type: "CORPORATE WEBSITE",
    url: "https://sharrcem.com/",
    image: "featured-sharrcem.webp",
    summary: "A corporate website for Kosovo’s leading cement manufacturer, part of the TITAN Group, covering products, sustainability, and careers.",
  },
  {
    name: "Doctor Chimney",
    type: "BUSINESS WEBSITE",
    url: "https://doctorchimney.com/",
    image: "featured-doctor-chimney.webp",
    summary: "A website for a New Jersey chimney and fireplace specialist, helping visitors explore services and find coverage in their area.",
  },
  {
    name: "AAB College",
    type: "HIGHER EDUCATION WEBSITE",
    url: "https://aab-edu.net/",
    image: "featured-aab.webp",
    summary: "A college website bringing faculties, programmes, and admissions information together for prospective and current students.",
  },
  {
    name: "Mokne",
    type: "BRAND & PRODUCT WEBSITE",
    url: "https://mokne.com/",
    image: "featured-mokne.webp",
    summary: "A brand website introducing spring water sourced from the Istog mountains beneath Mokna peak.",
  },
  {
    name: "Garden Downtown",
    type: "HOSPITALITY WEBSITE",
    url: "https://gardendowntown.com/",
    image: "featured-garden-downtown.webp",
    summary: "A website for a city-centre property in Prishtina, with a visual direction inspired by the building’s wood finishes and planting.",
  },
  {
    name: "Swiss Diamond Group",
    type: "HOSPITALITY GROUP WEBSITE",
    url: "https://clleancode.net/swissdiamondgroup/",
    image: "featured-swiss-diamond.webp",
    summary: "A unified website for a luxury hotel group, presenting its Lugano and Prishtina properties under one brand.",
  },
  {
    name: "ITP Prizren",
    type: "INNOVATION CAMPUS WEBSITE",
    url: "https://itp-prizren.com/",
    image: "featured-itp-prizren.webp",
    summary: "A website for Kosovo’s innovation and training park, presenting a campus where research, education, and start-ups come together.",
  },
  {
    name: "Swiss Diamond Lugano",
    type: "LUXURY HOTEL WEBSITE",
    url: "https://clleancode.dev/swissdiamondlugano/",
    image: "featured-swiss-diamond-lugano.webp",
    summary: "A dedicated website for the group’s lakeside Lugano hotel, showcasing its rooms, spa, and dining experiences.",
  },
  {
    name: "Space ETH",
    type: "IMMERSIVE WEB EXPERIENCE",
    url: "https://space.ethz.ch/",
    image: "featured-space-eth.webp",
    summary: "An immersive brand experience using depth and motion to connect content within one continuous scene.",
  },
  {
    name: "MCA Kosovo",
    type: "INSTITUTIONAL WEBSITE",
    url: "https://www.mcakosovo.org/",
    image: "featured-mca-kosovo.webp",
    summary: "An information hub for Millennium Challenge Account Kosovo, bringing together energy projects, procurement opportunities, and public reporting.",
  },
  {
    name: "Angel by Vjosa",
    type: "SALON & BOOKING WEBSITE",
    url: "https://angelvjosa.com/",
    image: "featured-angel-by-vjosa.webp",
    summary: "A salon website presenting treatments and booking options, with a visual style that reflects the physical space.",
  },
  {
    name: "Premium Bakery",
    type: "BAKERY WEBSITE",
    url: "https://clleancode.dev/premium/",
    image: "featured-premium-bakery.webp",
    summary: "A website showcasing the bakery’s product range and daily production.",
  },
  {
    name: "Autostrada Biennale",
    type: "ARTS & CULTURE PLATFORM",
    url: "https://autostradabiennale.org/",
    image: "featured-autostrada-biennale.webp",
    summary: "A website for an international contemporary art biennale in Prizren, holding editions, programmes, and the Hangar venue in one living archive.",
  },
  {
    name: "Anibar",
    type: "FESTIVAL WEBSITE",
    url: "https://anibar.org/",
    image: "featured-anibar.webp",
    summary: "A website for an international animation festival, bringing together the programme, screenings, and ticket information.",
  },
] as const;

const technologies = [
  ["ACF", "acf.svg"],
  ["Angular", "angularjs.svg"],
  ["Cloudflare", "cloudflare.svg"],
  ["Docker", "docker.svg"],
  ["Figma", "figma.svg"],
  ["GitHub", "github.svg"],
  ["GitLab", "gitlab.svg"],
  ["Laravel", "laravel.svg"],
  ["n8n", "n8n.svg"],
  ["NestJS", "nestjs.svg"],
  ["Next.js", "nextjs.svg"],
  ["Node.js", "nodejs.svg"],
  ["Nuxt.js", "nuxtjs.svg"],
  ["Ollama", "ollama.svg"],
  ["OpenAI", "openai.svg"],
  ["PHP", "php.svg"],
  ["PostgreSQL", "postgresql.svg"],
  ["Prisma", "prisma.svg"],
  ["React", "react.svg"],
  ["Sass", "sass.svg"],
  ["Sentry", "sentry.svg"],
  ["Storybook", "storybook.svg"],
  ["Strapi", "strapi.svg"],
  ["Tailwind CSS", "tailwind.svg"],
  ["Three.js", "three-js.svg"],
  ["TypeScript", "typescript.svg"],
  ["Vite", "vite.svg"],
  ["Vue.js", "vue.svg"],
  ["WordPress", "wordpress.svg"],
] as const;

const stats = [
  { amount: 11, suffix: "+", label: "Years of Experience", detail: "Creating exceptional websites and digital experiences since 2015." },
  { amount: 200, suffix: "+", label: "Projects Delivered", detail: "From distinctive brand websites to complex digital platforms." },
  { amount: 30, suffix: "", label: "International Awards", detail: "Recognition for excellence in design, development, and digital craftsmanship." },
  { amount: 50, suffix: "+", label: "Agency Collaborations", detail: "Supporting creative studios and digital agencies with reliable technical delivery." },
  { amount: 23, suffix: "", label: "Countries Served", detail: "Delivering digital solutions for clients and agency partners across international markets." },
  { amount: 5, suffix: "", label: "Continents Reached", detail: "Working across borders to bring ambitious digital projects to life." },
] as const;

const countries = [
  "Germany", "Switzerland", "Austria", "United Kingdom", "Netherlands", "Belgium", "France", "Italy",
  "Denmark", "Sweden", "Lithuania", "Portugal", "Croatia", "Kosovo", "Albania", "Turkey", "Iraq",
  "Saudi Arabia", "Thailand", "Australia", "Canada", "USA", "Brazil",
] as const;

const faqItems = [
  {
    question: "Who do you typically partner with?",
    answer: "We partner with design and creative agencies, independent designers and consultants, startups, product teams, and established companies that need additional design, development, or technical delivery capacity. We adapt to your workflow, team structure, and business goals—whether you need support for a single project or a long-term delivery partner.",
  },
  {
    question: "How is partnering with Clleancode different from hiring a freelancer?",
    answer: "Clleancode provides the flexibility of a small senior team with the structure and accountability of an established delivery partner. You gain access to design, engineering, QA, infrastructure, analytics, and ongoing technical support through one collaboration—without depending on a single individual for delivery.",
  },
  {
    question: "Can you work as a white-label partner?",
    answer: "Yes. We can operate entirely behind your brand, integrate with your workflow, and deliver work without promoting Clleancode to your clients. This allows you to extend your delivery capabilities while maintaining full ownership of the client relationship. Work shown on this site is published with client permission. White-label and confidential engagements are not listed.",
  },
  {
    question: "Can you work directly with our clients?",
    answer: "Yes. Depending on your preferred collaboration model, we can work entirely behind the scenes or participate directly in client meetings, workshops, technical discussions, and project communication as an extension of your team.",
  },
  {
    question: "Do you work under NDA?",
    answer: "Yes. We’re comfortable working under Non-Disclosure Agreements (NDAs) and within confidential client environments. Protecting your client relationships, intellectual property, project information, and internal processes is an important part of how we collaborate.",
  },
  {
    question: "Who owns the code and the design files?",
    answer: "You do. Source code, design files, and documentation produced for an engagement transfer to you or your client on final payment. We keep no claim over the work and build no dependency on us into it.",
  },
  {
    question: "Which project management and communication tools do you use?",
    answer: "We adapt to the tools and processes already used by your team. Depending on the project, we collaborate through platforms such as Slack, Microsoft Teams, Trello, Jira, ClickUp, Asana, Figma, and GitHub, keeping communication, responsibilities, and project progress transparent.",
  },
  {
    question: "Do you work across different time zones?",
    answer: "Yes. We’ve collaborated with agencies, companies, and product teams across multiple continents. At the beginning of each engagement, we establish communication channels, overlapping working hours, response expectations, and meeting schedules to keep collaboration efficient across time zones.",
  },
  {
    question: "How do you ensure quality and consistency?",
    answer: "Quality is built into every stage of our delivery process. We use structured reviews, responsive and cross-browser testing, accessibility checks, performance validation, code review where applicable, and pre-launch verification to maintain consistent standards across projects.",
  },
  {
    question: "How do you price engagements?",
    answer: "We price to the shape of the work. A defined scope is quoted as a fixed fee, ongoing delivery runs as a monthly retainer against an agreed capacity, and exploratory or open-ended work is estimated against time with a ceiling we do not pass without asking. Whichever applies, you see the breakdown before anything starts.",
  },
  {
    question: "Can you scale capacity up or down?",
    answer: "Yes. Engagements are sized by capacity rather than headcount, so you can raise it for a launch and bring it back down afterwards. We ask for notice on a reduction so the handover stays clean, and changes take effect from the next cycle.",
  },
  {
    question: "What happens when scope changes mid-project?",
    answer: "Scope changes are normal and we plan for them. We flag what a change costs in time and budget before acting on it, confirm the decision in writing, and carry on. Nothing is added quietly, and work continues on everything unaffected while the decision is open.",
  },
  {
    question: "Can you take over an existing project?",
    answer: "Yes. We can join an existing project, review the current design, codebase, infrastructure, and documentation, identify technical risks and priorities, and establish a structured transition plan for continued development, optimization, or support.",
  },
  {
    question: "Do you provide ongoing support after launch?",
    answer: "Yes. Our collaboration can continue beyond launch through ongoing maintenance, technical support, performance improvements, feature development, optimization, and continuous development as your platform and business evolve.",
  },
  {
    question: "How do you hand a project back to us?",
    answer: "Every engagement ends with a handover rather than a final commit: repository and environment access, deployment and architecture notes, the decisions behind them, and a walkthrough with whoever will maintain it. We stay reachable for questions afterwards whether or not support continues.",
  },
  {
    question: "How quickly can you start a project?",
    answer: "Start times depend on the project scope and our current capacity. Smaller engagements can often begin quickly, while larger projects may require a short discovery, planning, and onboarding phase. Before committing, we’ll confirm availability and provide a realistic start date and delivery timeline.",
  },
  {
    question: "Can we start with a pilot project?",
    answer: "Yes, and it is usually the sensible way in. One contained piece of work - a page, a feature, an integration - shows you how we scope, communicate, and deliver before either side commits to anything longer.",
  },
  {
    question: "How do we get started?",
    answer: "Getting started is simple. Share your project requirements, timeline, team structure, or technical challenges through our contact form or schedule a discovery call. We’ll review your needs, recommend the most suitable collaboration model, and define the scope, estimated timeline, responsibilities, and next steps.",
  },
] as const;

function AnimatedStat({ amount, suffix, label }: { amount: number; suffix: string; label: string }) {
  const [value, setValue] = useState(0);
  const [started, setStarted] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || started) return;
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setStarted(true);
        observer.disconnect();
      }
    }, { threshold: 0.3 });
    observer.observe(node);
    return () => observer.disconnect();
  }, [started]);

  useEffect(() => {
    if (!started) return;
    const duration = 1250;
    const start = performance.now();
    let frame = 0;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 4);
      setValue(Math.round(amount * eased));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [amount, started]);

  return (
    <div className={styles.stat} ref={ref}>
      <div className={styles.statTop}>
        <span className={styles.statNumber}>{value}{suffix}</span>
        <span className={styles.statLabel}>{label}</span>
      </div>
      <span className={styles.statRule} aria-hidden="true" />
    </div>
  );
}

export default function ClosingSections() {
  const railRef = useRef<HTMLDivElement>(null);
  const dragStart = useRef<{ x: number; left: number } | null>(null);
  const dragged = useRef(false);
  const [faqCount, setFaqCount] = useState(6);
  const [openFaq, setOpenFaq] = useState<number | null>(null);
  const [activeCountry, setActiveCountry] = useState(0);
  const [mapOffset, setMapOffset] = useState({ x: 0, y: 0 });
  const mapStart = useRef<{ x: number; y: number; offsetX: number; offsetY: number; activeIndex: number } | null>(null);

  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>(`.${styles.reveal}`));
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reducedMotion || !("IntersectionObserver" in window)) {
      targets.forEach((target) => target.classList.add(styles.visible));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(styles.visible);
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: "0px 0px -4% 0px" });

    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let frame = 0;
    const updateFromScroll = () => {
      frame = 0;
      if (mapStart.current) return;
      const section = document.getElementById("partners-map");
      if (!section) return;
      const rect = section.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (window.innerHeight - rect.top) / (window.innerHeight + rect.height)));
      const next = Math.round(progress * (countries.length - 1));
      setActiveCountry((current) => current === next ? current : next);
    };
    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(updateFromScroll);
    };

    schedule();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  const handleRailDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0 || !railRef.current) return;
    dragStart.current = { x: event.clientX, left: railRef.current.scrollLeft };
    dragged.current = false;
    railRef.current.classList.add(styles.dragging);
    railRef.current.setPointerCapture(event.pointerId);
  };

  const handleRailMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!dragStart.current || !railRef.current) return;
    const delta = event.clientX - dragStart.current.x;
    if (Math.abs(delta) > 4) dragged.current = true;
    if (dragged.current) {
      event.preventDefault();
      railRef.current.scrollLeft = dragStart.current.left - delta;
    }
  };

  const handleRailEnd = () => {
    dragStart.current = null;
    railRef.current?.classList.remove(styles.dragging);
  };

  const handleMapDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    const sectionBounds = event.currentTarget.getBoundingClientRect();
    const countryTarget = (event.target as HTMLElement).closest<HTMLElement>("[data-country-index]");
    const countryIndex = countryTarget
      ? Number(countryTarget.dataset.countryIndex)
      : Math.round(((event.clientX - sectionBounds.left) / sectionBounds.width) * (countries.length - 1));
    mapStart.current = { x: event.clientX, y: event.clientY, offsetX: mapOffset.x, offsetY: mapOffset.y, activeIndex: countryIndex };
    setActiveCountry(countryIndex);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handleMapMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (!mapStart.current) return;
    const x = mapStart.current.offsetX + (event.clientX - mapStart.current.x) * 0.22;
    const y = mapStart.current.offsetY + (event.clientY - mapStart.current.y) * 0.22;
    setMapOffset({ x: Math.max(-36, Math.min(36, x)), y: Math.max(-22, Math.min(22, y)) });
    const indexShift = Math.round((event.clientX - mapStart.current.x - (event.clientY - mapStart.current.y) * 0.3) / 40);
    setActiveCountry(Math.max(0, Math.min(countries.length - 1, mapStart.current.activeIndex + indexShift)));
  };

  const handleMapEnd = () => {
    mapStart.current = null;
  };

  return (
    <>
      <section className={styles.audiences} id="digital-team">
        <div className={styles.sectionInner}>
          <div className={styles.audienceIntro}>
            <span className={styles.kicker}>BUILT AROUND YOUR TEAM</span>
            <h2>Designed for Different Teams.<br />Built Around the Same Standard.</h2>
            <p>Whether you’re an agency, an independent consultant, or a growing digital team, we adapt to your workflow while maintaining the same standard of delivery.</p>
          </div>
          <div className={styles.audienceGrid}>
            <article className={`${styles.audienceCard} ${styles.reveal}`}>
              <span className={styles.cardNumber}>01</span>
              <div className={styles.audienceArt}><Image src="/img/icons/digital-team-shape-1.svg" alt="" width={240} height={200} /></div>
              <div className={styles.audienceTags}><span>White-Label Delivery</span><i /> <span>Overflow Support</span><i /> <span>Long-Term Collaboration</span></div>
              <h3>Design &amp; Creative Agencies</h3>
              <p>You lead the relationship and creative direction. We integrate behind your brand to provide scalable digital delivery.</p>
            </article>
            <article className={`${styles.audienceCard} ${styles.reveal}`}>
              <span className={styles.cardNumber}>02</span>
              <div className={styles.audienceArt}><Image src="/img/icons/digital-team-shape-2.svg" alt="" width={240} height={200} /></div>
              <div className={styles.audienceTags}><span>Technical Delivery</span><i /> <span>Extended Capability</span><i /> <span>Flexible Support</span></div>
              <h3>Independent Designers &amp; Consultants</h3>
              <p>You shape the strategy and vision. We provide the technical depth and delivery support needed to execute with confidence.</p>
            </article>
            <article className={`${styles.audienceCard} ${styles.reveal}`}>
              <span className={styles.cardNumber}>03</span>
              <div className={styles.audienceArt}><Image src="/img/icons/digital-team-shape-3.svg" alt="" width={240} height={200} /></div>
              <div className={styles.audienceTags}><span>Digital Delivery</span><i /> <span>Technical Scaling</span><i /> <span>Long-Term Partnership</span></div>
              <h3>In-House &amp; Product Teams</h3>
              <p>You bring the business goals, priorities, and roadmap. We extend your internal capabilities with the design, engineering, and technical support needed to deliver and scale.</p>
            </article>
          </div>
        </div>
      </section>

      <section className={styles.featured} id="featured-work">
        <div className={styles.sectionInner}>
          <div className={styles.featuredHeading}>
            <span className={styles.kicker}>A FEW OF THE PEOPLE WE WORK WITH</span>
            <h2 id="featured-heading">Selected projects we designed, built and still support</h2>
          </div>
          <div className={styles.clientRail} aria-label="Clients we have worked with">
            <div className={styles.clientTrack}>
              {[...partnerLogos, ...partnerLogos].map(([name, file], index) => (
                <span className={styles.clientLogo} key={`${name}-${index}`} aria-hidden={index >= partnerLogos.length}>
                  <Image src={`/img/partners/${file}`} alt={index >= partnerLogos.length ? "" : name} width={140} height={54} />
                </span>
              ))}
            </div>
          </div>
        </div>
        <div
          className={styles.projectRail}
          ref={railRef}
          onPointerDown={handleRailDown}
          onPointerMove={handleRailMove}
          onPointerUp={handleRailEnd}
          onPointerCancel={handleRailEnd}
          onClickCapture={(event) => {
            if (dragged.current) {
              event.preventDefault();
              event.stopPropagation();
              dragged.current = false;
            }
          }}
          role="region"
          aria-roledescription="carousel"
          aria-label="Selected project cards. Drag to browse."
        >
          {projects.map((project, index) => (
            <a className={`${styles.projectCard} ${styles.reveal}`} key={project.name} href={project.url} target="_blank" rel="noreferrer">
              <div className={styles.projectImage}>
                <Image src={`/img/pics/${project.image}`} alt={`${project.name} project`} fill sizes="(max-width: 700px) 82vw, (max-width: 1100px) 52vw, 38vw" priority={index < 2} />
                <span className={styles.projectArrow} aria-hidden="true">↗</span>
              </div>
              <div className={styles.projectMeta}>
                <span>{project.type}</span>
                <h3>{project.name}</h3>
                <p>{project.summary}</p>
              </div>
            </a>
          ))}
        </div>
        <div className={styles.featuredFooter}>
          <p>A selection of recent work. The full portfolio and company profile live on our main site.</p>
          <a href="https://clleancode.com/" target="_blank" rel="noreferrer" className={styles.textLink}>View full portfolio <span>↗</span></a>
        </div>
      </section>

      <section className={styles.caseStudy} id="case-study">
        <div className={`${styles.caseImage} ${styles.reveal}`}>
          <Image src="/img/pics/case-mikkena.webp" alt="Clleancode team collaborating in a shared workspace" fill sizes="(max-width: 760px) 100vw, 52vw" />
          <div className={styles.imageWash} />
          <span className={styles.caseLogo}>mikkena</span>
          <a href="https://mikkena.com/" target="_blank" rel="noreferrer" className={styles.imageLink} aria-label="Visit the Mikkena website">↗</a>
        </div>
        <div className={`${styles.caseCopy} ${styles.reveal}`}>
          <span className={styles.kicker}>WEBSITE DEVELOPMENT</span>
          <h2><span>Mikkena</span> A collaboration beyond launch.</h2>
          <p className={styles.caseLead}>A marketing website developed and expanded through a multi-year collaboration, evolving alongside the brand’s needs.</p>
          <p>Clleancode developed Mikkena’s marketing website and continued expanding it as new requirements emerged. The collaboration extended beyond the initial delivery, keeping the website moving with the brand.</p>
          <blockquote>
            “We came to Clleancode for a website and kept them for everything that came after it. Years in, they know the product as well as we do. We brief them once and the work comes back right.”
            <cite>Lorik Bejta <span>Owner, Mikkena</span></cite>
          </blockquote>
        </div>
      </section>

      <section className={styles.technologies} id="technologies">
        <div className={styles.sectionInner}>
          <div className={styles.technologyHeading}>
            <span className={styles.kicker}>THE RIGHT TECHNOLOGY</span>
            <h2 id="technologies-heading">The Right Technology<br />for Every Project</h2>
            <p>We select technologies based on project goals, scalability, maintainability, and long-term business value—not short-term trends.</p>
          </div>
          <div className={styles.techMarquee} role="region" aria-label="Technology logos">
            <div className={styles.techTrack}>
              {[...technologies, ...technologies].map(([name, file], index) => (
                <div className={styles.techTile} key={`${name}-${index}`} aria-hidden={index >= technologies.length}>
                  <Image src={`/img/tech/${file}`} alt={index >= technologies.length ? "" : name} width={50} height={50} />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className={styles.stats} id="spark">
        <div className={styles.statsInner}>
          <div className={styles.statsHeader}>
            <span className={styles.wordmark}>clleancode.</span>
            <div>
              <span className={styles.kicker}>TRUSTED BY TEAMS WORLDWIDE</span>
              <h2 id="spark-heading">Trusted by Teams Worldwide</h2>
              <p>Supporting agencies and brands through long-term digital collaboration.</p>
            </div>
          </div>
          <div className={styles.statsGrid}>
            {stats.map((item) => (
              <div className={`${styles.statCell} ${styles.reveal}`} key={item.label}>
                <AnimatedStat amount={item.amount} suffix={item.suffix} label={item.label} />
                <p>{item.detail}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.ticker} id="partnership-ticker" aria-label="Different countries. Different time zones. One shared standard. Exceptional delivery.">
        <div className={styles.tickerTrack}>
          {[0, 1, 2, 3].map((index) => (
            <span key={index}>Different countries. Different time zones. One shared standard. Exceptional delivery.<i>✳</i></span>
          ))}
        </div>
      </section>

      <section className={styles.mapSection} id="partners-map">
        <div className={styles.sectionInner}>
          <div className={styles.mapHeading}>
            <span className={styles.kicker}>23 COUNTRIES · 5 CONTINENTS</span>
            <h2 id="countries-heading">Collaboration across borders</h2>
            <p>Different countries. Different time zones. One shared standard.</p>
          </div>
          <div
            className={styles.mapCanvas}
            onPointerDown={handleMapDown}
            onPointerMove={handleMapMove}
            onPointerUp={handleMapEnd}
            onPointerCancel={handleMapEnd}
            onKeyDown={(event) => {
              if (event.key === "ArrowRight" || event.key === "ArrowDown") {
                event.preventDefault();
                setActiveCountry((index) => Math.min(countries.length - 1, index + 1));
              } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
                event.preventDefault();
                setActiveCountry((index) => Math.max(0, index - 1));
              } else if (event.key === "Home") {
                setActiveCountry(0);
              } else if (event.key === "End") {
                setActiveCountry(countries.length - 1);
              }
            }}
            role="group"
            aria-label="Interactive map of partner locations. Drag to explore."
            tabIndex={0}
          >
            <div className={styles.mapGraphic} style={{ transform: `translate(${mapOffset.x}px, ${mapOffset.y}px)` }}>
              <ul className={styles.countryList} aria-label="Countries served">
                {countries.map((country, index) => {
                  const distance = Math.abs(index - activeCountry);
                  const countryClass = distance === 0 ? styles.countryActive : distance <= 2 ? styles.countryTrail : "";
                  return (
                    <li
                      key={country}
                      className={`${styles.countryItem} ${countryClass}`}
                      data-country-index={index}
                      aria-current={distance === 0 ? "true" : undefined}
                    >
                      {country}{index < countries.length - 1 ? "," : ""}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className={styles.mapFooter}>
              <span>23 COUNTRIES · 5 CONTINENTS</span>
              <span>COLLABORATION ACROSS BORDERS</span>
              <span className={styles.mapHint}>DRAG TO EXPLORE</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.faq} id="faq">
        <div className={styles.faqInner}>
          <div className={styles.faqHeading}>
            <span className={styles.kicker}>A FEW THINGS YOU MAY BE WONDERING</span>
            <h2 id="faq-heading">Questions?<br />We’ve got answers.</h2>
          </div>
          <div className={styles.faqList}>
            {faqItems.slice(0, faqCount).map((item, index) => {
              const number = String(index + 1).padStart(2, "0");
              const isOpen = openFaq === index;
              return (
                <div className={`${styles.faqItem} ${isOpen ? styles.faqOpen : ""}`} key={item.question}>
                  <h3>
                    <button
                      id={`faq-trigger-${number}`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`faq-panel-${number}`}
                      onClick={() => setOpenFaq(isOpen ? null : index)}
                    >
                      <span>{item.question}</span>
                      <i aria-hidden="true">{isOpen ? "−" : "+"}</i>
                    </button>
                  </h3>
                  <div className={styles.faqPanel} id={`faq-panel-${number}`} role="region" aria-labelledby={`faq-trigger-${number}`} aria-hidden={!isOpen}>
                    <div className={styles.faqPanelInner}><p>{item.answer}</p></div>
                  </div>
                </div>
              );
            })}
          </div>
          <div className={styles.faqMore}>
            {faqCount < faqItems.length && (
              <button className={styles.moreAnswers} type="button" onClick={() => setFaqCount((count) => Math.min(count + 6, faqItems.length))}>
                More answers <span>↗</span>
              </button>
            )}
            <span aria-live="polite">Showing {faqCount} of {faqItems.length}</span>
          </div>
        </div>
      </section>

      <section className={styles.contact} id="contact">
        <div className={`${styles.contactInner} ${styles.reveal}`}>
          <span className={styles.kicker}>YOUR NEXT PROJECT STARTS HERE</span>
          <h2 id="banner-heading">Let’s Build<br />Better Together</h2>
          <p>Extend your delivery capacity with dependable technical expertise, seamless white-label collaboration, and a team built for long-term partnerships.</p>
          <a href="mailto:info@clleancode.com?subject=Partnership%20conversation" className={styles.contactButton}>Start a Conversation <span>↗</span></a>
        </div>
        <div className={styles.contactMark} aria-hidden="true">clleancode.</div>
      </section>

      <footer className={styles.footer} id="footer">
        <div className={styles.footerMain}>
          <div className={`${styles.footerBrand} ${styles.reveal}`}>
            <a href="#top" className={styles.footerLogo}>clleancode.</a>
            <p>Helping agencies and product teams scale digital delivery through dependable design, engineering, and long-term technical collaboration.</p>
          </div>
          <div className={`${styles.footerColumn} ${styles.reveal}`}>
            <h2>Contact</h2>
            <a href="tel:+38344419109">+383 44 419 109</a>
            <a href="mailto:info@clleancode.com">info@clleancode.com</a>
          </div>
          <div className={`${styles.footerColumn} ${styles.reveal}`}>
            <h2>Company</h2>
            <a href="#about">About</a>
            <a href="#partnership">Why partner with us</a>
            <a href="#capabilities">Capabilities</a>
            <a href="#featured-work">Featured Work</a>
          </div>
          <div className={`${styles.footerColumn} ${styles.reveal}`}>
            <h2>Resources</h2>
            <a href="#work">How we work</a>
            <a href="#collaboration">Collaboration models</a>
            <a href="#faq">FAQ</a>
            <a href="#contact">Contact</a>
          </div>
        </div>
        <div className={styles.footerBottom}>
          <a href="https://maps.google.com/?q=Str.+Jakove+Xoxa,+Pristina,+Kosovo" target="_blank" rel="noreferrer">Str. Jakove Xoxa, Hyrja F, Nr.39, Pristina 10000, Kosovo <span>↗</span></a>
          <span>© 2026 clleancode. All rights reserved.</span>
          <div className={styles.socials} aria-label="Social media">
            <a href="https://www.linkedin.com/company/clleancode/" target="_blank" rel="noreferrer">LinkedIn <span>↗</span></a>
            <a href="https://www.instagram.com/clleancode/" target="_blank" rel="noreferrer">Instagram <span>↗</span></a>
            <a href="https://www.facebook.com/clleancode" target="_blank" rel="noreferrer">Facebook <span>↗</span></a>
            <a href="https://www.awwwards.com/clleancode/" target="_blank" rel="noreferrer">Awwwards <span>↗</span></a>
          </div>
        </div>
      </footer>
    </>
  );
}
