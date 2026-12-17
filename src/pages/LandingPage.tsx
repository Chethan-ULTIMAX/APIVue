import { useEffect, useState } from 'react';
import '@/components/landing/landing.css';
import '@/components/landing/landing-sections.css';
import '@/components/landing/landing-atlas.css';
import '@/components/landing/landing-journey.css';
import { LandingHeader } from '@/components/landing/LandingHeader';
import { HeroJourney } from '@/components/landing/HeroJourney';
import {
  AboutSection,
  BuiltSection,
  EcosystemSection,
  UnifiedViewSection,
} from '@/components/landing/MarketSections';
import { PreviewSection } from '@/components/landing/PreviewSection';
import { FaqSection } from '@/components/landing/FaqSection';
import { FinalCta, LandingFooter } from '@/components/landing/FinalSections';
import { ApiVueMark, Wordmark } from '@/components/landing/primitives';

type IntroPhase = 'pending' | 'showing' | 'leaving' | 'gone';

function LandingIntro({ phase }: { phase: IntroPhase }) {
  return (
    <div className={`av-intro ${phase === 'leaving' ? 'is-leaving' : ''}`} role="status" aria-live="polite">
      <div className="av-intro__top">
        <span>APIvue</span>
        <span>Developer intelligence</span>
      </div>
      <div className="av-intro__center">
        <div className="av-intro__mark">
          <ApiVueMark />
          <i />
        </div>
        <Wordmark className="av-intro__wordmark" />
        <div className="av-intro__progress">
          <span />
        </div>
        <p>Connecting your developer world</p>
      </div>
      <div className="av-intro__bottom">
        <span>One connected view</span>
        <span>EST. 2026</span>
      </div>
    </div>
  );
}

export function LandingPage() {
  const [intro, setIntro] = useState<IntroPhase>('pending');
  const [ready, setReady] = useState(false);

  useEffect(() => {
    document.body.classList.add('av-landing-body');
    document.documentElement.classList.add('av-landing-html');

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = window.sessionStorage.getItem('apivue-intro-seen') === 'true';

    if (reduced || seen) {
      setIntro('gone');
      setReady(true);
      return () => {
        document.body.classList.remove('av-landing-body');
        document.documentElement.classList.remove('av-landing-html');
      };
    }

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setIntro('showing');

    const revealTimer = window.setTimeout(() => {
      setReady(true);
      setIntro('leaving');
    }, 1150);

    const removeTimer = window.setTimeout(() => {
      document.body.style.overflow = previousOverflow;
      window.sessionStorage.setItem('apivue-intro-seen', 'true');
      setIntro('gone');
    }, 1850);

    return () => {
      window.clearTimeout(revealTimer);
      window.clearTimeout(removeTimer);
      document.body.style.overflow = previousOverflow;
      document.body.classList.remove('av-landing-body');
      document.documentElement.classList.remove('av-landing-html');
    };
  }, []);

  return (
    <div className={`av-landing ${ready ? 'is-ready' : ''}`}>
      <a className="av-skip-link" href="#av-platform-title">
        Skip to the APIvue story
      </a>

      {intro !== 'gone' && intro !== 'pending' && <LandingIntro phase={intro} />}

      <LandingHeader />

      <main>
        <HeroJourney ready={ready} />
        <EcosystemSection />
        <UnifiedViewSection />
        <PreviewSection />
        <BuiltSection />
        <AboutSection />
        <FaqSection />
        <FinalCta />
      </main>

      <LandingFooter />
    </div>
  );
}

export default LandingPage;
