import { SiteShell } from "@/components/SiteShell";
import { SmoothScroll } from "@/components/SmoothScroll";
import ClosingSections from "@/components/sections/ClosingSections";
import DeliverySections from "@/components/sections/DeliverySections";
import IntroSections from "@/components/sections/IntroSections";

export default function Home() {
  return (
    <SmoothScroll>
      <SiteShell />
      <a className="skip-link" href="#main-content">
        Skip to main content
      </a>
      <main id="main-content">
        <IntroSections />
        <DeliverySections />
        <ClosingSections />
      </main>
    </SmoothScroll>
  );
}
