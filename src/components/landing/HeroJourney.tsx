import { useCallback, useEffect, useRef, useState, type MouseEvent } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDown, ArrowRight, Compass, MoveDown } from 'lucide-react';
import {
  STAGES,
  stageVisibility,
} from './world/worldData';
import type { WorldController } from './world/engine';
import { kingdoms, platforms } from './platforms';
import { useReducedMotion, Wordmark } from './primitives';

/* ============================================================
   The APIvue journey: a pinned, scroll-driven trip through a
   real Three.js miniature developer universe.
   ============================================================ */

type WorldStatus = 'loading' | 'ready' | 'fallback';

const KINGDOM_MARKS = [0.13, 0.3, 0.57, 0.865];

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const smoothstep = (edge0: number, edge1: number, value: number) => {
  const t = clamp01((value - edge0) / (edge1 - edge0 || 1));
  return t * t * (3 - 2 * t);
};

function StaticWorldMap() {
  return (
    <div className="av-static-map">
      <div className="av-static-map__head">
        <span>One continuous world</span>
        <span>Static view · reduced motion</span>
      </div>
      <div className="av-static-map__grid">
        {kingdoms.map((kingdom) => {
          const members = platforms.filter((platform) => platform.kingdom === kingdom.id);
          return (
            <article key={kingdom.id} className={`av-static-map__kingdom av-static-map__kingdom--${kingdom.id}`}>
              <span className="av-static-map__index">{kingdom.index}</span>
              <h3>{kingdom.name}</h3>
              <p>{kingdom.description}</p>
              <div className="av-static-map__platforms">
                {members.length > 0 ? (
                  members.map((platform) => (
                    <span key={platform.id}>
                      <i>{platform.code}</i>
                      {platform.name}
                    </span>
                  ))
                ) : (
                  <span className="is-central">
                    <i>AV</i>
                    APIvue intelligence core
                  </span>
                )}
              </div>
              <span className="av-static-map__route">{kingdom.route}</span>
            </article>
          );
        })}
      </div>
      <p className="av-static-map__note">
        Four kingdoms, five platform data cores and one central intelligence layer.
        Connect GitHub, Codeforces, LeetCode, TryHackMe and Hack The Box as they join the APIvue universe.
      </p>
    </div>
  );
}

export function HeroJourney({ ready }: { ready: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const canvasHostRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const railFillRef = useRef<HTMLSpanElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const stageRefs = useRef<Array<HTMLElement | null>>([]);
  const timelineRefs = useRef<Array<HTMLDivElement | null>>([]);

  const engineRef = useRef<WorldController | null>(null);
  const progressRef = useRef(0);
  const reduced = useReducedMotion();
  const [status, setStatus] = useState<WorldStatus>('loading');

  const scrollIntoJourney = useCallback(() => {
    const section = sectionRef.current;
    if (!section) return;
    window.scrollTo({
      top: section.offsetTop + window.innerHeight * 0.92,
      behavior: reduced ? 'auto' : 'smooth',
    });
  }, [reduced]);

  /* ----------------------------------------------------------
     World lifecycle
     ---------------------------------------------------------- */
  useEffect(() => {
    const host = canvasHostRef.current;
    if (!host) return undefined;

    let cancelled = false;
    let controller: WorldController | null = null;
    setStatus('loading');

    const start = async () => {
      try {
        const fontReady = (document as Document & { fonts?: FontFaceSet }).fonts?.ready;
        if (fontReady) await fontReady;
        if (cancelled) return;
        const { createWorld } = await import('./world/engine');
        if (cancelled) return;

        const lowPower =
          window.matchMedia('(max-width: 900px)').matches ||
          (navigator.hardwareConcurrency ?? 8) <= 4;

        controller = await createWorld(host, { reduced, lowPower });
        if (cancelled) {
          controller.dispose();
          return;
        }
        engineRef.current = controller;
        controller.ready
          .then(() => {
            if (!cancelled) setStatus('ready');
          })
          .catch(() => {
            if (!cancelled) setStatus('fallback');
          });
        if (!reduced) controller.setProgress(progressRef.current);
      } catch (error) {
        console.error('APIvue world could not start', error);
        if (!cancelled) setStatus('fallback');
      }
    };

    start();

    return () => {
      cancelled = true;
      engineRef.current = null;
      controller?.dispose();
    };
  }, [reduced]);

  /* ----------------------------------------------------------
     Scroll choreography for the pinned overlays
     ---------------------------------------------------------- */
  useEffect(() => {
    if (reduced) return undefined;

    let frame = 0;

    const applyOverlay = (progress: number) => {
      const p = clamp01(progress);

      if (heroRef.current) {
        const out = smoothstep(0.005, 0.075, p);
        heroRef.current.style.opacity = String(1 - out);
        heroRef.current.style.transform = `translate3d(0, ${-out * 58}px, 0) scale(${1 - out * 0.02})`;
        heroRef.current.style.pointerEvents = p < 0.015 ? 'auto' : 'none';
        heroRef.current.style.visibility = out > 0.995 ? 'hidden' : 'visible';
      }

      if (hintRef.current) {
        hintRef.current.style.opacity = String(1 - smoothstep(0.002, 0.02, p));
      }

      stageRefs.current.forEach((element, index) => {
        const stage = STAGES[index];
        if (!element || !stage) return;
        const visibility = stageVisibility(stage.range, p);
        element.style.opacity = String(visibility);
        element.style.transform = `translate3d(0, ${(1 - visibility) * 16}px, 0)`;
        element.style.visibility = visibility < 0.01 ? 'hidden' : 'visible';
      });

      timelineRefs.current.forEach((element, index) => {
        if (!element) return;
        const mark = KINGDOM_MARKS[index] ?? 1;
        const next = KINGDOM_MARKS[index + 1] ?? 1.01;
        element.classList.toggle('is-past', p > mark);
        element.classList.toggle('is-active', p >= mark && p < next);
      });

      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleY(${p})`;
      }
      if (counterRef.current) {
        counterRef.current.textContent = String(Math.round(p * 100)).padStart(2, '0');
      }
      if (sectionRef.current) {
        sectionRef.current.style.setProperty(
          '--world-veil',
          String(1 - smoothstep(0.86, 0.96, p)),
        );
      }
    };

    const update = () => {
      frame = 0;
      const section = sectionRef.current;
      if (!section) return;
      const total = section.offsetHeight - window.innerHeight;
      const progress = total > 0 ? clamp01(-section.getBoundingClientRect().top / total) : 0;
      progressRef.current = progress;
      engineRef.current?.setProgress(progress);
      applyOverlay(progress);
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };

    applyOverlay(progressRef.current);
    schedule();

    window.addEventListener('scroll', schedule, { passive: true });
    window.addEventListener('resize', schedule);

    return () => {
      window.removeEventListener('scroll', schedule);
      window.removeEventListener('resize', schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reduced]);

  /* ----------------------------------------------------------
     Pointer parallax
     ---------------------------------------------------------- */
  useEffect(() => {
    if (reduced) return undefined;
    const section = sectionRef.current;
    if (!section) return undefined;

    let frame = 0;
    let nextX = 0;
    let nextY = 0;

    const flush = () => {
      frame = 0;
      engineRef.current?.setPointer(nextX, nextY);
    };

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return;
      const rect = section.getBoundingClientRect();
      nextX = ((event.clientX - rect.left) / rect.width - 0.5) * 2;
      nextY = ((event.clientY - rect.top) / rect.height - 0.5) * 2;
      if (!frame) frame = window.requestAnimationFrame(flush);
    };

    const onPointerLeave = () => {
      nextX = 0;
      nextY = 0;
      if (!frame) frame = window.requestAnimationFrame(flush);
    };

    section.addEventListener('pointermove', onPointerMove);
    section.addEventListener('pointerleave', onPointerLeave);
    return () => {
      section.removeEventListener('pointermove', onPointerMove);
      section.removeEventListener('pointerleave', onPointerLeave);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [reduced]);

  const handleExploreClick = (event: MouseEvent<HTMLButtonElement>) => {
    event.preventDefault();
    scrollIntoJourney();
  };

  const heroContent = (
    <div className={`av-hero av-hero--world ${ready ? 'is-ready' : ''}`} ref={heroRef}>
      <div className="av-hero__eyebrow">
        <span className="av-hero__pulse" />
        <span>Developer intelligence</span>
        <i />
        <span className="av-hero__eyebrow-code">AV / 2026</span>
      </div>

      <h1 className="av-hero__title" id="av-hero-title">
        <span className="av-hero__line av-hero__line--one">Your developer world.</span>
        <span className="av-hero__line av-hero__line--two">
          One connected <em>universe.</em>
        </span>
      </h1>

      <p className="av-hero__body">
        From building and problem-solving to cybersecurity, bring your developer
        ecosystem together through APIvue.
      </p>

      <div className="av-hero__actions">
        <button
          type="button"
          className="av-button av-button--ink"
          onClick={handleExploreClick}
        >
          <span>Begin the journey</span>
          <i className="av-button__icon">
            <ArrowDown size={15} aria-hidden="true" />
          </i>
        </button>
        <Link to="/explore" className="av-text-link">
          <span>Explore APIvue</span>
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      <div className="av-hero__sources">
        <span className="av-hero__sources-label">Five data cores</span>
        <div className="av-hero__source-keys">
          {platforms.map((platform) => (
            <span key={platform.id} className="av-source-key" title={platform.name}>
              {platform.code}
            </span>
          ))}
        </div>
        <span className="av-hero__sources-copy">one connected universe</span>
      </div>
    </div>
  );

  return (
    <section
      ref={sectionRef}
      className={`av-journey av-journey--world ${reduced ? 'is-static' : ''} ${status === 'fallback' ? 'has-fallback' : ''}`}
      id="top"
      aria-labelledby="av-hero-title"
    >
      {reduced ? (
        <div className="av-journey__static">
          <div className="av-journey__static-hero">
            {heroContent}
            <div className="av-journey__static-note">
              <Compass size={14} aria-hidden="true" />
              <span>
                A static view of the complete APIvue world. Motion is paused because
                reduced motion is enabled.
              </span>
            </div>
          </div>

          <div className="av-world-frame">
            <div className="av-journey__canvas" ref={canvasHostRef} />
            {status !== 'ready' && (
              <div className={`av-world-loader ${status === 'fallback' ? 'is-fallback' : ''}`} role="status">
                <span className="av-world-loader__mark"><Wordmark /></span>
                <span className="av-world-loader__text">
                  {status === 'fallback' ? 'Static world map' : 'Assembling the world'}
                </span>
                {status !== 'fallback' && <span className="av-world-loader__bar"><i /></span>}
              </div>
            )}
          </div>

          <StaticWorldMap />
        </div>
      ) : (
        <div className="av-journey__sticky">
          <div className="av-journey__canvas" ref={canvasHostRef} />
          <div className="av-journey__atmosphere" aria-hidden="true" />

          {status !== 'ready' && (
            <div className={`av-world-loader ${status === 'fallback' ? 'is-fallback' : ''}`} role="status" aria-live="polite">
              <span className="av-world-loader__mark"><Wordmark /></span>
              <span className="av-world-loader__text">
                {status === 'fallback'
                  ? 'Showing the simplified world map'
                  : 'Assembling the developer universe'}
              </span>
              {status !== 'fallback' && <span className="av-world-loader__bar"><i /></span>}
            </div>
          )}

          {heroContent}

          <div className="av-stage-stack">
            {STAGES.map((stage, index) => (
              <article
                key={stage.id}
                ref={(element) => {
                  stageRefs.current[index] = element;
                }}
                className={`av-stage-card av-stage-card--${stage.align} ${
                  stage.id === 'world' ? 'is-final' : ''
                } ${stage.id === 'apivue' ? 'is-convergence' : ''}`}
                aria-hidden="true"
              >
                <header className="av-stage-card__head">
                  {stage.index && <span className="av-stage-card__index">{stage.index}</span>}
                  <span className="av-stage-card__kingdom">{stage.kingdom}</span>
                  {stage.platform && (
                    <span className="av-stage-card__platform">{stage.platform}</span>
                  )}
                </header>
                <h2>{stage.title}</h2>
                <p>{stage.body}</p>
                {stage.id === 'world' && (
                  <div className="av-stage-card__platforms">
                    {platforms.map((platform) => (
                      <span key={platform.id}>
                        <i>{platform.code}</i>
                        {platform.name}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            ))}
          </div>

          <aside className="av-journey__timeline" aria-hidden="true">
            <span className="av-journey__timeline-label">Four kingdoms</span>
            {kingdoms.map((kingdom, index) => (
              <div
                key={kingdom.id}
                ref={(element) => {
                  timelineRefs.current[index] = element;
                }}
                className="av-journey__timeline-item"
              >
                <i />
                <span className="av-journey__timeline-index">{kingdom.index}</span>
                <span className="av-journey__timeline-name">{kingdom.shortName}</span>
              </div>
            ))}
          </aside>

          <div className="av-journey__rail" aria-hidden="true">
            <div className="av-rail__track">
              <span className="av-rail__fill" ref={railFillRef} />
            </div>
            <span className="av-rail__counter">
              <span ref={counterRef}>00</span>
              <em>/ 100</em>
            </span>
            <span className="av-rail__caption">World progress</span>
          </div>

          <div className="av-scroll-hint" ref={hintRef}>
            <span>Scroll to travel</span>
            <MoveDown size={13} aria-hidden="true" />
          </div>

          {status === 'fallback' && (
            <div className="av-journey__fallback" aria-hidden="true">
              <div className="av-fallback__grid" />
              <div className="av-fallback__nodes">
                {platforms.map((platform) => (
                  <span key={platform.id}>{platform.code}</span>
                ))}
                <span className="is-core">AV</span>
              </div>
            </div>
          )}

          <ol className="av-sr-only">
            <li>Start at the Development Kingdom, home of GitHub.</li>
            <li>The path continues to the CP and DSA Kingdom, splitting to Codeforces and LeetCode before rejoining.</li>
            <li>It then enters the Cybersecurity Kingdom, visiting TryHackMe and Hack The Box before reconnecting.</li>
            <li>All five source paths converge at the APIvue Kingdom, the central intelligence layer.</li>
            <li>Different platforms. One connected intelligence.</li>
          </ol>
        </div>
      )}
    </section>
  );
}
