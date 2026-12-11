"use client";

import { type PointerEvent as ReactPointerEvent, useEffect, useRef, useState } from "react";
import styles from "./DeliverySections.module.css";

const processSteps = [
  {
    title: "Discovery",
    accent: "& Alignment",
    copy: "We start by understanding your goals, team, workflow, and requirements. Together, we align on scope, communication, timelines, responsibilities, and technical expectations before delivery begins.",
  },
  {
    title: "Strategy",
    accent: "& Planning",
    copy: "We turn your objectives into a clear execution plan defining priorities, architecture, milestones, resources, and the technical approach that will guide delivery.",
  },
  {
    title: "Design",
    accent: "& Engineering",
    copy: "Our designers and engineers work as an extension of your team, creating digital experiences built around usability, performance, accessibility, scalability, and long-term maintainability.",
  },
  {
    title: "Quality",
    accent: "& Delivery",
    copy: "Every detail is structured, tested, and reviewed before handoff. We validate the experience across devices and browsers so each release is ready for your clients.",
  },
  {
    title: "Ongoing",
    accent: "& Support",
    copy: "From launch onward, we provide ongoing monitoring, maintenance, technical support, and iterative improvements as your platform and business evolve.",
  },
];

const capabilities = [
  {
    title: "Digital Platforms",
    copy: "We design and engineer scalable digital platforms that support business growth—from high-performing marketing websites to complex enterprise applications.",
    items: ["Marketing Websites", "Corporate Websites", "Enterprise Platforms", "Customer Portals", "Web Applications", "Headless Architectures", "Multi-language Platforms"],
  },
  {
    title: "UX/UI & Design Systems",
    copy: "We create intuitive digital experiences and scalable design systems that improve usability, consistency, and delivery across products and platforms.",
    items: ["UX Strategy", "UX Research", "Information Architecture", "UI Design", "Design Systems", "Component Libraries", "Prototyping"],
  },
  {
    title: "Front-End Development",
    copy: "High-performance front-end engineering focused on accessibility, responsiveness, maintainability, and exceptional user experiences.",
    items: ["Next.js", "React", "Vue", "Nuxt", "TypeScript", "Responsive Development", "Accessibility", "Motion & Interactions"],
  },
  {
    title: "CMS & Content Architecture",
    copy: "Flexible content architectures that empower marketing teams to publish, scale, and evolve content without compromising performance or developer experience.",
    items: ["WordPress", "Headless CMS", "Payload CMS", "Sanity", "Contentful", "Strapi", "Content Modeling"],
  },
  {
    title: "Back-End & APIs",
    copy: "Secure and scalable back-end architecture built for modern applications, integrations, and enterprise-grade performance.",
    items: ["REST APIs", "GraphQL", "Node.js", "Authentication", "Database Design", "Microservices", "Third-Party Integrations"],
  },
  {
    title: "Performance, SEO & Accessibility",
    copy: "We improve performance, technical SEO, accessibility, and measurement to create faster, more discoverable, and data-informed digital experiences.",
    items: ["Core Web Vitals", "Technical SEO", "Accessibility", "Performance Audits", "GA4", "Google Tag Manager", "Matomo Analytics", "Consent and Tracking", "Looker Studio"],
  },
  {
    title: "Long-Term Support & Maintenance",
    copy: "Ongoing technical partnership that keeps your digital platforms secure, optimized, and continuously evolving long after launch.",
    items: ["Monitoring", "Security Updates", "Maintenance", "Bug Fixes", "Feature Enhancement", "Analytics", "Technical Support"],
  },
  {
    title: "AI & Automation",
    copy: "We integrate practical AI and automation into digital workflows and products through intelligent assistants, LLM integrations, workflow automation, API orchestration, and custom AI solutions.",
    items: ["LLM Integration", "AI Assistants", "Workflow Automation", "Prompt Engineering", "RAG & Vector Search", "API Orchestration", "Custom AI Tools"],
  },
];

function useScrollStage(count: number, heightFactor: number) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const range = Math.max(1, track.offsetHeight - window.innerHeight);
        const traversed = Math.max(0, Math.min(range, -track.getBoundingClientRect().top));
        const next = Math.min(count - 1, Math.floor((traversed / range) * count));
        setActive((current) => (current === next ? current : next));
      });
    };

    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [count, heightFactor]);

  const scrollToStage = (index: number) => {
    const track = trackRef.current;
    if (!track) return;
    const start = track.getBoundingClientRect().top + window.scrollY;
    const range = Math.max(0, track.offsetHeight - window.innerHeight);
    window.scrollTo({ top: start + (range * index) / Math.max(1, count - 1), behavior: "smooth" });
    setActive(index);
  };

  return { trackRef, active, setActive, scrollToStage };
}

export default function DeliverySections() {
  const processRailRef = useRef<HTMLDivElement>(null);
  const processDrag = useRef<{ x: number; left: number; moved: boolean } | null>(null);
  const {
    trackRef: processTrackRef,
    active: activeProcessStep,
    setActive: setActiveProcessStep,
    scrollToStage: scrollToProcessStep,
  } = useScrollStage(processSteps.length, 6.8);
  const {
    trackRef: capabilityTrackRef,
    active: activeCapabilityStage,
    scrollToStage: scrollToCapabilityStage,
  } = useScrollStage(capabilities.length, 7.1);
  const [openMobileCapability, setOpenMobileCapability] = useState(0);

  useEffect(() => {
    const rail = processRailRef.current;
    const item = rail?.querySelector<HTMLElement>(`[data-step="${activeProcessStep}"]`);
    if (!rail || !item) return;
    rail.scrollTo({
      left: item.offsetLeft - (rail.clientWidth - item.clientWidth) / 2,
      behavior: "smooth",
    });
  }, [activeProcessStep]);

  const selectProcessStep = (index: number) => {
    setActiveProcessStep(index);
    scrollToProcessStep(index);
  };

  const onProcessPointerDown = (event: ReactPointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return;
    const rail = processRailRef.current;
    if (!rail) return;
    processDrag.current = { x: event.clientX, left: rail.scrollLeft, moved: false };
  };

  const onProcessPointerMove = (event: ReactPointerEvent<HTMLDivElement>) => {
    const drag = processDrag.current;
    const rail = processRailRef.current;
    if (!drag || !rail) return;
    const delta = event.clientX - drag.x;
    if (Math.abs(delta) > 5) drag.moved = true;
    rail.scrollLeft = drag.left - delta;
  };

  const onProcessPointerUp = () => {
    const rail = processRailRef.current;
    if (!rail || !processDrag.current?.moved) {
      processDrag.current = null;
      return;
    }
    const center = rail.scrollLeft + rail.clientWidth / 2;
    const items = Array.from(rail.querySelectorAll<HTMLElement>("[data-step]"));
    const closest = items.reduce((best, item, index) => {
      const itemCenter = item.offsetLeft + item.offsetWidth / 2;
      const bestCenter = items[best].offsetLeft + items[best].offsetWidth / 2;
      return Math.abs(itemCenter - center) < Math.abs(bestCenter - center) ? index : best;
    }, 0);
    setActiveProcessStep(closest);
    processDrag.current = null;
  };

  return (
    <>
      <section className={styles.process} id="work" aria-labelledby="work-heading">
        <div className={styles.processIntro}>
          <p className={styles.eyebrow}>OUR WAY OF WORKING <span>01 — 05</span></p>
          <h2 id="work-heading">Built for<br /><span>Seamless Collaboration</span></h2>
        </div>
        <div className={styles.processTrack} ref={processTrackRef}>
          <div className={styles.processPin}>
            <div className={styles.processOrb} aria-hidden="true" />
            <div
              className={styles.processRail}
              ref={processRailRef}
              onPointerDown={onProcessPointerDown}
              onPointerMove={onProcessPointerMove}
              onPointerUp={onProcessPointerUp}
              onPointerCancel={onProcessPointerUp}
              aria-label="Drag to explore our process"
            >
              {processSteps.map((step, index) => (
                <button
                  className={`${styles.processStep} ${activeProcessStep === index ? styles.processStepActive : ""}`}
                  data-step={index}
                  key={step.title}
                  type="button"
                  aria-pressed={activeProcessStep === index}
                  aria-label={`Step ${index + 1}: ${step.title} ${step.accent.replace("& ", "and ")}`}
                  onClick={() => selectProcessStep(index)}
                >
                  <span className={styles.processNumber}>({String(index + 1).padStart(2, "0")})</span>
                  <span className={styles.processTitle}>{step.title}<br /><strong>{step.accent}</strong></span>
                  <span className={styles.processCopy}>{step.copy}</span>
                </button>
              ))}
            </div>
            <div className={styles.processControls} aria-label="Process steps">
              {processSteps.map((step, index) => (
                <button
                  aria-label={`Go to ${step.title} ${step.accent.replace("& ", "and ")}`}
                  aria-current={activeProcessStep === index ? "step" : undefined}
                  className={`${styles.processDot} ${activeProcessStep === index ? styles.processDotActive : ""}`}
                  key={step.title}
                  onClick={() => selectProcessStep(index)}
                  type="button"
                />
              ))}
              <span className={styles.processCounter}>{String(activeProcessStep + 1).padStart(2, "0")} / 05</span>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.models} id="collaboration" aria-labelledby="collaboration-heading">
        <header className={styles.modelsHeader}>
          <p className={styles.eyebrow}>FLEXIBLE PARTNERSHIP MODELS <span>02</span></p>
          <h2 id="collaboration-heading">Flexible Partnership<br /><span>Models</span></h2>
        </header>
        <div className={styles.modelsMarquee} aria-hidden="true">
          <div><span>Your Next Project. Our Next Partnership.</span><span>Your Next Project. Our Next Partnership.</span></div>
        </div>
        <div className={styles.modelGrid}>
          <article className={`${styles.modelCard} ${styles.modelProject}`}>
            <div className={styles.modelMeta}><span className={styles.modelStatus} /> Plug Into Projects</div>
            <p className={styles.modelIntro}>Need support for a specific project? We integrate seamlessly with your team, ensuring clear communication, reliable delivery, and consistent quality.</p>
            <h3 className={styles.modelDisplay}>PROJECT-<br />BY-<br />PROJECT</h3>
            <ul className={styles.modelTags}>
              <li>One-off Projects</li><li>Overflow Work</li><li>MVPs</li><li>Design & Development</li><li>Technical Support</li>
            </ul>
            <a className={styles.modelAction} href="#banner-heading" aria-label="Start a project">
              <span>Start a<br />Project</span><span aria-hidden="true">↗</span>
            </a>
          </article>

          <article className={`${styles.modelCard} ${styles.modelDedicated}`}>
            <div className={styles.modelMeta}><span className={styles.modelStatus} /> Dedicated Partnership</div>
            <div className={styles.modelWordmark} aria-hidden="true">clleancode.</div>
            <h3 className={styles.modelDisplay}>WHITE<br />LABEL<br />DIGITAL TEAM</h3>
            <p className={styles.modelIntro}>An extension of your team, working seamlessly behind your brand with the expertise, precision, and reliability every project deserves.</p>
            <ul className={styles.modelTags}>
              <li>White-Label Ready</li><li>Dedicated Team</li><li>Scalable Capacity</li><li>Integrated Workflow</li><li>Long-Term Collaboration</li>
            </ul>
            <a className={styles.modelAction} href="#banner-heading" aria-label="Become a partner">
              <span>Become<br />a partner</span><span aria-hidden="true">↗</span>
            </a>
          </article>

          <article className={`${styles.modelCard} ${styles.modelSupport}`}>
            <div className={styles.modelMeta}><span className={styles.modelStatus} /> On-Demand Support</div>
            <div className={styles.supportGraphic} aria-hidden="true">
              <span /><span /><span /><span />
            </div>
            <h3 className={styles.modelDisplay}>SUPPORT<br />WHEN YOU<br />NEED IT</h3>
            <p className={styles.modelIntro}>Access flexible support when you need it, with hours allocated to development, maintenance, improvements, and technical tasks as priorities arise.</p>
            <ul className={styles.modelTags}>
              <li>Technical Support</li><li>Maintenance</li><li>Updates & Improvements</li>
            </ul>
            <a className={styles.modelAction} href="#banner-heading" aria-label="Request hourly support">
              <span>Request Hourly<br />Support</span><span aria-hidden="true">↗</span>
            </a>
          </article>
        </div>
      </section>

      <section className={styles.capabilities} id="capabilities" aria-labelledby="expertise-heading">
        <header className={styles.capabilitiesHeader}>
          <p className={styles.eyebrow}>CAPABILITIES <span>03 — 10</span></p>
          <h2 id="expertise-heading">Capabilities<br /><span>that scale</span><br />with your team</h2>
          <div className={styles.capabilitiesLead}>
            <p>From digital strategy and UX to engineering, AI, performance, and long-term support, we help agencies and organizations deliver digital experiences that scale.</p>
            <a href="#banner-heading">Talk through your project <span aria-hidden="true">↗</span></a>
          </div>
        </header>

        <div className={styles.capabilityTrack} ref={capabilityTrackRef}>
          <div className={styles.capabilityPin}>
            <div className={styles.capabilityTopline}>
              <span>WHAT WE DO</span>
              <span>{String(activeCapabilityStage + 1).padStart(2, "0")} <i /> 08</span>
            </div>
            <div className={styles.capabilityDesktopTabs} role="tablist" aria-label="Explore capabilities">
              {capabilities.map((capability, index) => (
                <button
                  aria-selected={activeCapabilityStage === index}
                  className={activeCapabilityStage === index ? styles.capabilityTabActive : ""}
                  key={capability.title}
                  onClick={() => scrollToCapabilityStage(index)}
                  role="tab"
                  type="button"
                >
                  <span>{String(index + 1).padStart(2, "0")}</span>{capability.title}
                </button>
              ))}
            </div>
            <article className={styles.capabilityCard} aria-live="polite">
              <div className={styles.capabilityCardHead}>
                <h3>{capabilities[activeCapabilityStage].title}</h3>
                <span className={styles.capabilityArrow} aria-hidden="true">↘</span>
              </div>
              <span className={styles.capabilityIndex}>({String(activeCapabilityStage + 1).padStart(2, "0")})</span>
              <div className={styles.capabilityCardBody}>
                <p>{capabilities[activeCapabilityStage].copy}</p>
                <ul>
                  {capabilities[activeCapabilityStage].items.map((item) => <li key={item}>{item}</li>)}
                </ul>
              </div>
            </article>
            <div className={styles.capabilityBackCards} aria-hidden="true">
              <span /><span /><span /><span />
            </div>
            <div className={styles.capabilityFootline}>
              <span>SCROLL TO EXPLORE</span>
              <div><span style={{ transform: `scaleX(${(activeCapabilityStage + 1) / capabilities.length})` }} /></div>
              <span>08 DISCIPLINES</span>
            </div>
          </div>
        </div>

        <div className={styles.capabilityMobileList}>
          {capabilities.map((capability, index) => {
            const isOpen = openMobileCapability === index;
            return (
              <article className={styles.capabilityMobileCard} key={capability.title}>
                <button
                  aria-expanded={isOpen}
                  className={isOpen ? styles.capabilityMobileOpen : ""}
                  onClick={() => setOpenMobileCapability(isOpen ? -1 : index)}
                  type="button"
                >
                  <span>{capability.title}</span><span>({String(index + 1).padStart(2, "0")})</span>
                </button>
                {isOpen && <div><p>{capability.copy}</p><ul>{capability.items.map((item) => <li key={item}>{item}</li>)}</ul></div>}
              </article>
            );
          })}
        </div>
      </section>
    </>
  );
}
