import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ArrowDown, ArrowRight } from 'lucide-react';
import {
  ApiVueMark,
  SourceKey,
  Wordmark,
  useReducedMotion,
} from './primitives';
import {
  PlatformGlyph,
  desktopScenePositions,
  mobileScenePositions,
  platforms,
  type PlatformId,
  type ScenePosition,
} from './platforms';
import { ProductWindow } from './ProductWindow';

/* ------------------------------------------------------------
   Scroll choreography
   ------------------------------------------------------------ */

const clamp01 = (value: number) => Math.min(1, Math.max(0, value));
const lerp = (from: number, to: number, t: number) => from + (to - from) * t;
const easeOutCubic = (t: number) => 1 - Math.pow(1 - t, 3);
const smoothstep = (edge0: number, edge1: number, value: number) => {
  const t = clamp01((value - edge0) / (edge1 - edge0 || 1));
  return t * t * (3 - 2 * t);
};

const STAGE_WINDOWS: Array<[number, number]> = [
  [0.14, 0.31],
  [0.33, 0.49],
  [0.51, 0.66],
  [0.68, 0.84],
];

const STAGES = [
  {
    index: '01',
    label: 'The platforms',
    title: 'Six sources. Six partial stories.',
    body: 'Your work is spread across repositories, contest ratings, problem sets and practice tracks. Each platform only sees a fragment.',
  },
  {
    index: '02',
    label: 'The connections',
    title: 'Paths begin to form.',
    body: 'APIvue meets each source where it is and opens a quiet channel between the platforms you already use.',
  },
  {
    index: '03',
    label: 'The signal',
    title: 'Your activity starts to move.',
    body: 'Commits, submissions, contest results and streaks become signal — readable, comparable and alive.',
  },
  {
    index: '04',
    label: 'The convergence',
    title: 'One intelligent core.',
    body: 'Separate streams settle into a single model of how you build, practise and progress.',
  },
];

const CHIPS: Array<{
  from: PlatformId;
  label: string;
  start: number;
  end: number;
  curve: number;
  extra?: boolean;
}> = [
  { from: 'github', label: '+24 commits', start: 0.43, end: 0.63, curve: -18 },
  { from: 'leetcode', label: '2,481 solved', start: 0.46, end: 0.66, curve: 20 },
  { from: 'codeforces', label: '1842 rating', start: 0.49, end: 0.69, curve: -14 },
  { from: 'hackerrank', label: '38d streak', start: 0.52, end: 0.71, curve: 16, extra: true },
  { from: 'codechef', label: 'sync ok', start: 0.55, end: 0.74, curve: -10, extra: true },
  { from: 'atcoder', label: '+18', start: 0.57, end: 0.75, curve: 12, extra: true },
];

const DESKTOP_WIRES: Array<{ id: PlatformId; d: string }> = [
  { id: 'github', d: 'M24.5 27 C34 30.5, 44.5 43, 50 53' },
  { id: 'leetcode', d: 'M76.5 24 C67 30, 56.5 43, 50 53' },
  { id: 'codeforces', d: 'M20.5 65 C32 62.5, 42.5 58.5, 50 55.5' },
  { id: 'hackerrank', d: 'M80.5 63 C69 61, 58 57.5, 50 55.5' },
  { id: 'codechef', d: 'M11.5 43.5 C25 46, 38 50.5, 49 54.5' },
  { id: 'atcoder', d: 'M88.5 42 C76 45, 62 50.5, 51 54.5' },
];

const MOBILE_WIRES: Array<{ id: PlatformId; d: string }> = [
  { id: 'github', d: 'M20 31 C30 34, 42 44, 49 50.5' },
  { id: 'leetcode', d: 'M80 30 C70 34, 58 44, 51 50.5' },
  { id: 'codeforces', d: 'M23 71 C32 64, 42 57, 49 54.5' },
  { id: 'hackerrank', d: 'M77 70 C68 64, 58 57, 51 54.5' },
];

function useNarrow() {
  const [narrow, setNarrow] = useState(false);

  useEffect(() => {
    const query = window.matchMedia('(max-width: 900px)');
    const update = () => setNarrow(query.matches);
    update();
    query.addEventListener('change', update);
    return () => query.removeEventListener('change', update);
  }, []);

  return narrow;
}

function SceneNode({
  id,
  index,
  position,
  nodeRef,
}: {
  id: PlatformId;
  index: number;
  position: ScenePosition;
  nodeRef: (element: HTMLDivElement | null) => void;
}) {
  const platform = platforms.find((item) => item.id === id)!;

  return (
    <div
      ref={nodeRef}
      className={`av-node av-node--${id}`}
      style={
        {
          left: `${position.x}%`,
          top: `${position.y}%`,
          '--node-scale': position.scale,
          '--node-z': `${position.z}px`,
          '--node-rx': `${position.rx}deg`,
          '--node-ry': `${position.ry}deg`,
          '--node-rz': `${position.rz}deg`,
          '--node-delay': `${index * -1.7}s`,
        } as CSSProperties
      }
    >
      <div className="av-node__float">
        <div className="av-node__card">
          <div className="av-node__top">
            <span className={`av-node__glyph av-node__glyph--${platform.tone}`}>
              <PlatformGlyph id={id} />
            </span>
            <span className="av-node__name">{platform.name}</span>
            <span className="av-node__live" aria-hidden="true"><i /></span>
          </div>
          <div className="av-node__metric">
            <strong>{platform.metric}</strong>
            <span>{platform.metricLabel}</span>
          </div>
          <div className="av-node__foot">
            <div className="av-node__bars" aria-hidden="true">
              <i style={{ height: '38%' }} />
              <i style={{ height: '62%' }} />
              <i style={{ height: '48%' }} />
              <i style={{ height: '82%' }} />
              <i style={{ height: '68%' }} />
              <i style={{ height: '94%' }} />
            </div>
            <span className="av-node__code">{platform.code}–0{index + 1}</span>
          </div>
        </div>
        <div className="av-node__reflection" aria-hidden="true" />
      </div>
    </div>
  );
}

function WireLayer({
  wires,
  groupRef,
  variant,
}: {
  wires: Array<{ id: PlatformId; d: string }>;
  groupRef: (id: string, element: SVGGElement | null) => void;
  variant: 'desktop' | 'mobile';
}) {
  return (
    <svg
      className={`av-wires av-wires--${variant}`}
      viewBox="0 0 100 100"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {wires.map((wire) => {
        const start = wire.d.match(/^M([\d.]+) ([\d.]+)/);
        const startX = start ? Number(start[1]) : 50;
        const startY = start ? Number(start[2]) : 50;
        return (
          <g
            key={wire.id}
            ref={(element) => groupRef(`${variant}-${wire.id}`, element)}
            className="av-wire"
            style={{ '--draw': 0 } as CSSProperties}
          >
            <path className="av-wire__glow" d={wire.d} pathLength={1} vectorEffect="non-scaling-stroke" />
            <path className="av-wire__line" d={wire.d} pathLength={1} vectorEffect="non-scaling-stroke" />
            <path className="av-wire__pulse" d={wire.d} pathLength={1} vectorEffect="non-scaling-stroke" />
            <circle className="av-wire__origin" cx={startX} cy={startY} r="0.42" vectorEffect="non-scaling-stroke" />
          </g>
        );
      })}
    </svg>
  );
}

export function HeroJourney({ ready }: { ready: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const stickyRef = useRef<HTMLDivElement>(null);
  const worldRef = useRef<HTMLDivElement>(null);
  const hubRef = useRef<HTMLDivElement>(null);
  const heroRef = useRef<HTMLDivElement>(null);
  const dashboardRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);
  const railFillRef = useRef<HTMLSpanElement>(null);
  const hintRef = useRef<HTMLDivElement>(null);
  const glowRef = useRef<HTMLDivElement>(null);
  const signatureRef = useRef<HTMLDivElement>(null);

  const nodeRefs = useRef<Partial<Record<PlatformId, HTMLDivElement | null>>>({});
  const chipRefs = useRef<Array<HTMLDivElement | null>>([]);
  const stageRefs = useRef<Array<HTMLDivElement | null>>([]);
  const wireGroupRefs = useRef<Record<string, SVGGElement | null>>({});

  const narrow = useNarrow();
  const reduced = useReducedMotion();
  const positions = narrow ? mobileScenePositions : desktopScenePositions;
  const positionsRef = useRef(positions);
  positionsRef.current = positions;

  useEffect(() => {
    if (reduced) return undefined;

    const section = sectionRef.current;
    if (!section) return undefined;

    let target = 0;
    let current = -1;
    let raf = 0;

    const apply = (rawProgress: number) => {
      const p = clamp01(rawProgress);
      const layout = positionsRef.current;
      const rect = section.getBoundingClientRect();
      const stageWidth = rect.width;
      const stageHeight = window.innerHeight;

      /* Hero */
      const heroOut = smoothstep(0.008, 0.115, p);
      if (heroRef.current) {
        heroRef.current.style.opacity = String(1 - heroOut);
        heroRef.current.style.transform = `translate3d(0, ${-heroOut * 64}px, 0) scale(${1 - heroOut * 0.025})`;
        heroRef.current.style.filter = heroOut > 0.001 ? `blur(${heroOut * 5}px)` : 'none';
        heroRef.current.style.pointerEvents = p < 0.02 ? 'auto' : 'none';
      }

      if (hintRef.current) {
        hintRef.current.style.opacity = String(1 - smoothstep(0.004, 0.03, p));
      }

      /* Camera */
      const zoom = 1 + smoothstep(0.08, 0.62, p) * 0.09 - smoothstep(0.84, 0.98, p) * 0.16;
      const cameraY = -smoothstep(0.08, 0.62, p) * 18 + smoothstep(0.84, 0.99, p) * 30;
      const sceneOut = smoothstep(0.87, 0.985, p);
      if (worldRef.current) {
        worldRef.current.style.transform = `translate3d(0, ${cameraY}px, 0) scale(${zoom})`;
        worldRef.current.style.opacity = String(1 - sceneOut * 0.92);
        worldRef.current.style.filter = `blur(${sceneOut * 6}px)`;
      }
      if (glowRef.current) {
        glowRef.current.style.opacity = String(0.55 + smoothstep(0.18, 0.56, p) * 0.45 - sceneOut * 0.3);
      }

      /* Central hub */
      const focus = smoothstep(0.12, 0.58, p);
      if (hubRef.current) {
        hubRef.current.style.opacity = String(1 - sceneOut);
        hubRef.current.style.transform = `translate(-50%, -50%) translateY(${6 - focus * 14 + sceneOut * 26}px) scale(${(0.92 + focus * 0.12) * (1 - sceneOut * 0.24)})`;
        hubRef.current.style.setProperty('--hub-energy', String(smoothstep(0.3, 0.62, p)));
      }

      /* Platform nodes */
      platforms.forEach((platform, index) => {
        const element = nodeRefs.current[platform.id];
        if (!element) return;
        const position = layout[platform.id];
        const start = 0.135 + index * 0.021;
        const enter = easeOutCubic(clamp01((p - start) / 0.085));
        const settle = smoothstep(0.64, 0.84, p);
        const out = smoothstep(0.84, 0.97, p);

        const directionX = (position.x - 50) / 50;
        const directionY = (position.y - 53) / 53;
        const entryX = directionX * 90 * (1 - enter);
        const entryY = (directionY * 34 + 46) * (1 - enter);
        const convergeX = ((50 - position.x) / 100) * stageWidth * settle * 0.055;
        const convergeY = ((53 - position.y) / 100) * stageHeight * settle * 0.055;

        element.style.opacity = String(enter * (1 - out));
        element.style.transform = `translate(-50%, -50%) translate3d(${entryX + convergeX}px, ${entryY + convergeY}px, 0) scale(${position.scale * (0.72 + enter * 0.28) * (1 - out * 0.1)})`;
      });

      /* Connection paths */
      DESKTOP_WIRES.forEach((wire, index) => {
        const draw = smoothstep(0.27 + index * 0.008, 0.44 + index * 0.01, p);
        const groups = [
          wireGroupRefs.current[`desktop-${wire.id}`],
          wireGroupRefs.current[`mobile-${wire.id}`],
        ];
        groups.forEach((group) => {
          if (!group) return;
          group.style.setProperty('--draw', draw.toFixed(4));
          group.style.opacity = String(draw);
        });
      });

      /* Travelling data chips */
      CHIPS.forEach((chip, index) => {
        const element = chipRefs.current[index];
        if (!element) return;
        const start = layout[chip.from];
        const travel = clamp01((p - chip.start) / (chip.end - chip.start));
        const eased = easeOutCubic(travel);
        const distanceX = ((50 - start.x) / 100) * stageWidth * 0.94;
        const distanceY = ((53 - start.y) / 100) * stageHeight * 0.94;
        const arc = Math.sin(Math.PI * eased) * chip.curve;
        const lift = Math.sin(Math.PI * eased) * 26;
        const opacity =
          smoothstep(0, 0.1, travel) *
          (1 - smoothstep(0.78, 1, travel)) *
          (1 - sceneOut);
        element.style.opacity = String(opacity);
        element.style.transform = `translate(-50%, -50%) translate3d(${distanceX * eased + arc}px, ${distanceY * eased - lift}px, 0) scale(${0.74 + eased * 0.26})`;
      });

      /* Stage captions */
      stageRefs.current.forEach((element, index) => {
        if (!element) return;
        const [start, end] = STAGE_WINDOWS[index];
        const fade = 0.03;
        const visibility =
          smoothstep(start, start + fade, p) * (1 - smoothstep(end - fade, end, p));
        element.style.opacity = String(visibility);
        element.style.transform = `translate3d(0, ${(1 - visibility) * 14}px, 0)`;
      });

      if (signatureRef.current) {
        signatureRef.current.style.opacity = String(1 - smoothstep(0.8, 0.88, p));
      }

      /* Dashboard reveal */
      const reveal = smoothstep(0.845, 0.97, p);
      if (dashboardRef.current) {
        dashboardRef.current.style.opacity = String(reveal);
        dashboardRef.current.style.transform = `translate3d(0, ${(1 - reveal) * 96}px, 0) scale(${0.92 + reveal * 0.08}) rotateX(${(1 - reveal) * 7}deg)`;
        dashboardRef.current.style.pointerEvents = reveal > 0.92 ? 'auto' : 'none';
      }

      if (counterRef.current) {
        counterRef.current.textContent = String(Math.round(p * 100)).padStart(2, '0');
      }
      if (railFillRef.current) {
        railFillRef.current.style.transform = `scaleY(${p})`;
      }
      stickyRef.current?.style.setProperty('--journey-p', p.toFixed(4));
    };

    const computeTarget = () => {
      const rect = section.getBoundingClientRect();
      const total = section.offsetHeight - window.innerHeight;
      if (total <= 0) return 0;
      return clamp01(-rect.top / total);
    };

    const tick = () => {
      const delta = target - current;
      current = Math.abs(delta) < 0.00035 ? target : current + delta * 0.16;
      apply(current);
      if (current !== target) {
        raf = window.requestAnimationFrame(tick);
      } else {
        raf = 0;
      }
    };

    const kick = () => {
      target = computeTarget();
      if (!raf) {
        if (current < 0) current = target;
        raf = window.requestAnimationFrame(tick);
      }
    };

    apply(computeTarget());
    current = target;

    window.addEventListener('scroll', kick, { passive: true });
    window.addEventListener('resize', kick);

    return () => {
      window.removeEventListener('scroll', kick);
      window.removeEventListener('resize', kick);
      if (raf) window.cancelAnimationFrame(raf);
    };
  }, [reduced]);

  return (
    <section
      ref={sectionRef}
      className={`av-journey ${reduced ? 'is-static' : ''}`}
      id="top"
      aria-labelledby="av-hero-title"
    >
      <div className="av-journey__sticky" ref={stickyRef}>
        <div className="av-journey__sky" aria-hidden="true">
          <div className="av-sky__wash" />
          <div className="av-sky__grid" />
          <div className="av-sky__glow" ref={glowRef} />
          <div className="av-sky__orb av-sky__orb--one" />
          <div className="av-sky__orb av-sky__orb--two" />
          <div className="av-sky__grain" />
        </div>

        <div className="av-scene" aria-hidden="true">
          <div className="av-scene__camera">
            <div className="av-scene__world" ref={worldRef}>
              <div className="av-ground">
                <div className="av-ground__plane" />
                <div className="av-ground__ring av-ground__ring--outer" />
                <div className="av-ground__ring av-ground__ring--mid" />
                <div className="av-ground__ring av-ground__ring--inner" />
                <div className="av-ground__ticks" />
              </div>

              <WireLayer
                wires={DESKTOP_WIRES}
                variant="desktop"
                groupRef={(id, element) => {
                  wireGroupRefs.current[id] = element;
                }}
              />
              <WireLayer
                wires={MOBILE_WIRES}
                variant="mobile"
                groupRef={(id, element) => {
                  wireGroupRefs.current[id] = element;
                }}
              />

              <div className="av-hub" ref={hubRef}>
                <div className="av-hub__halo" />
                <div className="av-hub__orbit av-hub__orbit--one"><i /></div>
                <div className="av-hub__orbit av-hub__orbit--two"><i /></div>
                <div className="av-hub__orbit av-hub__orbit--three"><i /></div>
                <div className="av-hub__body">
                  <div className="av-hub__plinth" />
                  <div className="av-hub__disc">
                    <span className="av-hub__disc-ring" />
                  </div>
                  <div className="av-hub__core">
                    <span className="av-hub__core-glow" />
                    <ApiVueMark className="av-hub__mark" />
                  </div>
                  <div className="av-hub__beam" />
                </div>
                <div className="av-hub__shadow" />
                <div className="av-hub__label">
                  <span>API<span>vue</span></span>
                  <em>unified core</em>
                </div>
              </div>

              {platforms.map((platform, index) => (
                <SceneNode
                  key={platform.id}
                  id={platform.id}
                  index={index}
                  position={positions[platform.id]}
                  nodeRef={(element) => {
                    nodeRefs.current[platform.id] = element;
                  }}
                />
              ))}

              {CHIPS.map((chip, index) => (
                <div
                  key={`${chip.from}-${chip.label}`}
                  ref={(element) => {
                    chipRefs.current[index] = element;
                  }}
                  className={`av-chip ${chip.extra ? 'av-chip--extra' : ''}`}
                  style={{
                    left: `${positions[chip.from].x}%`,
                    top: `${positions[chip.from].y}%`,
                  }}
                >
                  <span className="av-chip__dot" />
                  {chip.label}
                </div>
              ))}

              <div className="av-dust" aria-hidden="true">
                {Array.from({ length: 14 }, (_, index) => (
                  <i
                    key={index}
                    style={
                      {
                        left: `${8 + ((index * 37) % 86)}%`,
                        top: `${16 + ((index * 23) % 68)}%`,
                        '--dust-delay': `${(index % 7) * -1.4}s`,
                        '--dust-duration': `${9 + (index % 5) * 2}s`,
                        '--dust-size': `${1.5 + (index % 3)}px`,
                      } as CSSProperties
                    }
                  />
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className={`av-hero ${ready ? 'is-ready' : ''}`} ref={heroRef}>
          <div className="av-hero__eyebrow">
            <span className="av-hero__pulse" />
            <span>A unified developer ecosystem</span>
            <i />
            <span className="av-hero__eyebrow-code">AV / 001</span>
          </div>

          <h1 className="av-hero__title" id="av-hero-title">
            <span className="av-hero__line av-hero__line--one">
              Your entire <em>developer world.</em>
            </span>
            <span className="av-hero__line av-hero__line--two">
              One connected{' '}
              <span className="av-hero__view">
                view.
                <svg viewBox="0 0 160 14" fill="none" aria-hidden="true" className="av-hero__underline">
                  <path
                    d="M3 10.4C37 4.2 102 2.4 157 6.8"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                  />
                </svg>
              </span>
            </span>
          </h1>

          <p className="av-hero__body">
            Bring your developer platforms, activity and data together. Everything
            you build, connected through one intelligent ecosystem.
          </p>

          <div className="av-hero__actions">
            <a href="#platform" className="av-button av-button--ink">
              <span>Explore the ecosystem</span>
              <i className="av-button__icon">
                <ArrowDown size={15} aria-hidden="true" />
              </i>
            </a>
            <a href="#features" className="av-text-link">
              <span>How APIvue works</span>
              <ArrowRight size={14} aria-hidden="true" />
            </a>
          </div>

          <div className="av-hero__sources">
            <span className="av-hero__sources-label">Built around</span>
            <div className="av-hero__source-keys">
              <SourceKey code="GH" />
              <SourceKey code="LC" />
              <SourceKey code="CF" />
              <SourceKey code="HR" />
              <SourceKey code="+2" />
            </div>
            <span className="av-hero__sources-copy">the platforms you already use</span>
          </div>
        </div>

        <div className="av-stage" aria-hidden="true">
          <div className="av-stage__stack">
            {STAGES.map((stage, index) => (
              <div
                key={stage.index}
                className="av-stage__item"
                ref={(element) => {
                  stageRefs.current[index] = element;
                }}
              >
                <span className="av-stage__index">{stage.index}</span>
                <div className="av-stage__content">
                  <span className="av-stage__label">{stage.label}</span>
                  <h2>{stage.title}</h2>
                  <p>{stage.body}</p>
                </div>
              </div>
            ))}
          </div>
          <div className="av-stage__signature" ref={signatureRef}>
            <Wordmark />
            <span>scroll to compose</span>
          </div>
        </div>

        <div className="av-journey__reveal-head" aria-hidden="true">
          <span>05 / The connected view</span>
          <span>Illustrative interface</span>
        </div>

        <div className="av-journey__dashboard" ref={dashboardRef}>
          <ProductWindow compact className="av-window--journey" />
        </div>

        <div className="av-journey__rail" aria-hidden="true">
          <span className="av-rail__label">Sequence</span>
          <div className="av-rail__track">
            <span className="av-rail__fill" ref={railFillRef} />
            {STAGES.map((stage) => (
              <i key={stage.index} />
            ))}
          </div>
          <span className="av-rail__counter">
            <span ref={counterRef}>00</span>
            <em>/ 100</em>
          </span>
        </div>

        <div className="av-scroll-hint" ref={hintRef}>
          <span>Scroll to connect</span>
          <i className="av-scroll-hint__line" />
        </div>

        <p className="av-sr-only">
          Scroll through the APIvue ecosystem: separate developer platforms appear,
          connect to the APIvue core, and their activity converges into one unified
          developer view.
        </p>
      </div>
    </section>
  );
}
