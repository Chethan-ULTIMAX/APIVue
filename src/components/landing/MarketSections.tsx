import { useRef } from 'react';
import {
  ArrowDownRight,
  ArrowUpRight,
  Braces,
  GitBranch,
  Layers,
  Radio,
  Sparkles,
} from 'lucide-react';
import {
  Heatmap,
  MiniSparkline,
  Reveal,
  Ring,
  useReducedMotion,
} from './primitives';
import { PlatformGlyph, platforms } from './platforms';

/* ============================================================
   01 — Everything connected
   ============================================================ */

const relayOffsets = [-18, 14, -6, 20, -12, 8];

export function EcosystemSection() {
  return (
    <section className="av-section av-ecosystem" id="platform" aria-labelledby="av-platform-title">
      <div className="av-shell">
        <Reveal className="av-section__head av-section__head--split">
          <div className="av-section__label">
            <span>01</span>
            <i />
            <span>Everything connected</span>
          </div>
          <div className="av-section__head-grid">
            <h2 id="av-platform-title">
              Your tools work separately.
              <br />
              <em>Your workflow doesn&apos;t have to.</em>
            </h2>
            <div className="av-section__intro">
              <p>
                APIvue sits between the platforms you already use. It gathers the
                signals they produce — commits, solves, ratings, practice — and shapes
                them into one continuous picture of your development.
              </p>
              <span className="av-section__micro">
                <Radio size={12} aria-hidden="true" />
                One connective layer. Many sources.
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal className="av-relay-wrap" delay={80}>
          <div className="av-relay">
            <div className="av-relay__head">
              <span>Source layer</span>
              <span className="av-relay__count">06 platforms / illustrative</span>
            </div>

            <div className="av-relay__stage">
              <div className="av-relay__wire" aria-hidden="true">
                <i />
              </div>

              {platforms.map((platform, index) => (
                <article
                  key={platform.id}
                  className="av-relay__tile"
                  style={{ '--relay-offset': `${relayOffsets[index]}px` } as React.CSSProperties}
                >
                  <div className="av-relay__tile-top">
                    <span className={`av-relay__glyph av-relay__glyph--${platform.tone}`}>
                      <PlatformGlyph id={platform.id} />
                    </span>
                    <span className="av-relay__index">0{index + 1}</span>
                  </div>
                  <strong>{platform.name}</strong>
                  <span className="av-relay__kind">{platform.kind}</span>
                  <div className="av-relay__tick" aria-hidden="true" />
                </article>
              ))}

              <div className="av-relay__merge">
                <span className="av-relay__merge-arrow" aria-hidden="true">
                  <ArrowDownRight size={16} />
                </span>
                <div>
                  <span className="av-relay__merge-label">APIvue connective layer</span>
                  <strong>One unified view</strong>
                </div>
                <span className="av-relay__merge-mark">A</span>
              </div>
            </div>

            <div className="av-relay__foot">
              <span>Fragmented by default.</span>
              <span className="av-relay__foot-center">Composed by APIvue.</span>
              <span>Readable by design.</span>
            </div>
          </div>
        </Reveal>

        <div className="av-ecosystem__notes">
          <Reveal className="av-ecosystem__note" delay={0}>
            <strong>06</strong>
            <span>sources, one vocabulary</span>
          </Reveal>
          <Reveal className="av-ecosystem__note" delay={60}>
            <strong>01</strong>
            <span>view across the whole ecosystem</span>
          </Reveal>
          <Reveal className="av-ecosystem__note" delay={120}>
            <strong>00</strong>
            <span>tabs needed to see the picture</span>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   02 — One unified developer view
   ============================================================ */

const ratingSeries = [
  1196, 1224, 1212, 1268, 1252, 1304, 1288, 1342, 1326, 1384, 1362, 1418,
  1402, 1460, 1444, 1502, 1486, 1544, 1528, 1586, 1564, 1624, 1608, 1668,
  1652, 1712, 1748, 1728, 1796, 1778, 1842,
];

const signalData = [
  { id: 'github' as const, label: 'GitHub', value: '48%', width: '48%' },
  { id: 'leetcode' as const, label: 'LeetCode', value: '24%', width: '24%' },
  { id: 'codeforces' as const, label: 'Codeforces', value: '16%', width: '16%' },
  { id: 'hackerrank' as const, label: 'HackerRank', value: '8%', width: '8%' },
];

export function UnifiedViewSection() {
  const boardRef = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  const handlePointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (reduced || event.pointerType !== 'mouse') return;
    const board = boardRef.current;
    if (!board) return;
    const rect = board.getBoundingClientRect();
    board.style.setProperty('--mx', ((event.clientX - rect.left) / rect.width - 0.5).toFixed(3));
    board.style.setProperty('--my', ((event.clientY - rect.top) / rect.height - 0.5).toFixed(3));
  };

  const handlePointerLeave = () => {
    const board = boardRef.current;
    if (!board) return;
    board.style.setProperty('--mx', '0');
    board.style.setProperty('--my', '0');
  };

  return (
    <section className="av-section av-unified" id="ecosystem" aria-labelledby="av-ecosystem-title">
      <div className="av-shell">
        <Reveal className="av-section__head av-section__head--split">
          <div className="av-section__label">
            <span>02</span>
            <i />
            <span>One unified developer view</span>
          </div>
          <div className="av-section__head-grid">
            <h2 id="av-ecosystem-title">
              Signals from everywhere,
              <br />
              in one place that <em>makes sense.</em>
            </h2>
            <div className="av-section__intro">
              <p>
                Repositories, contests, problem solving and practice all describe the
                same developer. APIvue brings those descriptions together so the
                bigger picture becomes visible.
              </p>
              <span className="av-section__micro">
                <Layers size={12} aria-hidden="true" />
                Activity, progress and context — composed.
              </span>
            </div>
          </div>
        </Reveal>

        <Reveal className="av-board-wrap" delay={60}>
          <div
            className="av-board"
            ref={boardRef}
            onPointerMove={handlePointerMove}
            onPointerLeave={handlePointerLeave}
          >
            <div className="av-board__chrome">
              <div className="av-board__chrome-left">
                <span className="av-board__dot" />
                <span>Connected view</span>
                <span className="av-board__chrome-divider" />
                <span className="av-board__chrome-muted">Illustrative sample</span>
              </div>
              <div className="av-board__chrome-right">
                <span className="av-board__live"><i /> 6 sources</span>
                <span>Synced 2m ago</span>
              </div>
            </div>

            <div className="av-board__grid">
              <article className="av-board__card av-board__card--activity">
                <div className="av-board__card-head">
                  <div>
                    <span className="av-board__eyebrow">Contribution activity</span>
                    <h3>Every day you showed up.</h3>
                  </div>
                  <span className="av-board__badge">+18.2%</span>
                </div>
                <Heatmap weeks={32} seed={11} className="av-board__heatmap" />
                <div className="av-board__heat-foot">
                  <span>Jan</span>
                  <span>Apr</span>
                  <span>Jul</span>
                  <span>Oct</span>
                  <span className="av-board__heat-key">
                    Less
                    <i style={{ background: '#e2ebf1' }} />
                    <i style={{ background: '#c9dce8' }} />
                    <i style={{ background: '#a9c3d6' }} />
                    <i style={{ background: '#819fba' }} />
                    <i style={{ background: '#5c7f9e' }} />
                    More
                  </span>
                </div>
                <div className="av-board__activity-foot">
                  <div>
                    <strong>1,284</strong>
                    <span>events this month</span>
                  </div>
                  <div>
                    <strong>38</strong>
                    <span>day streak</span>
                  </div>
                  <div>
                    <strong>214</strong>
                    <span>active days</span>
                  </div>
                </div>
              </article>

              <article className="av-board__card av-board__card--rating">
                <div className="av-board__card-head">
                  <div>
                    <span className="av-board__eyebrow">Contest rating</span>
                    <h3>Momentum, not noise.</h3>
                  </div>
                  <span className="av-board__tag">CF</span>
                </div>
                <div className="av-board__rating-value">
                  <strong>1,842</strong>
                  <span><ArrowUpRight size={11} aria-hidden="true" /> 126 this season</span>
                </div>
                <MiniSparkline values={ratingSeries} className="av-board__rating-chart" height={86} />
                <div className="av-board__axis">
                  <span>Jan</span>
                  <span>Jul</span>
                  <span>Dec</span>
                </div>
              </article>

              <article className="av-board__card av-board__card--mix">
                <div className="av-board__card-head">
                  <div>
                    <span className="av-board__eyebrow">Problem mix</span>
                    <h3>Where you go deep.</h3>
                  </div>
                </div>
                <div className="av-board__mix-body">
                  <Ring value={74} size={82} strokeWidth={5} className="av-board__ring">
                    <strong>74%</strong>
                    <span>Medium</span>
                  </Ring>
                  <div className="av-board__mix-list">
                    <span><i className="is-easy" /> Easy <strong>1,042</strong></span>
                    <span><i className="is-medium" /> Medium <strong>1,118</strong></span>
                    <span><i className="is-hard" /> Hard <strong>321</strong></span>
                  </div>
                </div>
              </article>

              <article className="av-board__card av-board__card--repo">
                <div className="av-board__card-head">
                  <div>
                    <span className="av-board__eyebrow">Repository focus</span>
                    <h3>Where the work lives.</h3>
                  </div>
                  <GitBranch size={14} aria-hidden="true" />
                </div>
                <div className="av-board__repo-list">
                  <span><strong>apivue/core</strong><i style={{ width: '82%' }} /><em>84</em></span>
                  <span><strong>orbit-ui</strong><i style={{ width: '48%' }} /><em>42</em></span>
                  <span><strong>algo-notes</strong><i style={{ width: '30%' }} /><em>27</em></span>
                </div>
              </article>

              <article className="av-board__card av-board__card--signal">
                <div className="av-board__card-head">
                  <div>
                    <span className="av-board__eyebrow">Signal composition</span>
                    <h3>The whole ecosystem, weighted.</h3>
                  </div>
                  <Sparkles size={14} aria-hidden="true" />
                </div>
                <div className="av-board__signal-list">
                  {signalData.map((row) => (
                    <span key={row.id} className="av-board__signal-row">
                      <i className="av-board__signal-icon"><PlatformGlyph id={row.id} /></i>
                      <em>{row.label}</em>
                      <span className="av-board__signal-track"><i style={{ width: row.width }} /></span>
                      <strong>{row.value}</strong>
                    </span>
                  ))}
                </div>
              </article>
            </div>

            <div className="av-board__corner" aria-hidden="true">
              <span>A / V</span>
              <i />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ============================================================
   03 — Built for developers
   ============================================================ */

const principles = [
  {
    index: '01',
    title: 'Connective by design',
    body: 'A common model for activity that arrives from different platforms, in different shapes, at different rhythms.',
  },
  {
    index: '02',
    title: 'Developer-first surface',
    body: 'Clear labels, honest data and interfaces that respect the way engineers actually read information.',
  },
  {
    index: '03',
    title: 'Extensible by nature',
    body: 'New services can join the view without rethinking the view itself. The ecosystem grows; the picture stays coherent.',
  },
];

export function BuiltSection() {
  return (
    <section className="av-section av-built" id="features" aria-labelledby="av-built-title">
      <div className="av-shell">
        <Reveal className="av-section__label av-built__label">
          <span>03</span>
          <i />
          <span>Built for developers</span>
        </Reveal>

        <div className="av-built__grid">
          <div className="av-built__left">
            <Reveal>
              <h2 id="av-built-title">
                An intelligence layer for the way you
                <em> actually build.</em>
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <p className="av-built__intro">
                APIvue is designed as an extensible ecosystem — a connective layer that
                can speak to the services developers already rely on, and grow as that
                ecosystem does.
              </p>
            </Reveal>

            <div className="av-built__principles">
              {principles.map((principle, index) => (
                <Reveal key={principle.index} className="av-principle" delay={index * 70}>
                  <span className="av-principle__index">{principle.index}</span>
                  <div>
                    <h3>{principle.title}</h3>
                    <p>{principle.body}</p>
                  </div>
                  <span className="av-principle__rule" aria-hidden="true" />
                </Reveal>
              ))}
            </div>
          </div>

          <Reveal className="av-built__right" delay={120}>
            <div className="av-built__orbit" aria-hidden="true">
              <i />
              <i />
            </div>
            <div className="av-code">
              <div className="av-code__bar">
                <span className="av-code__dots" aria-hidden="true"><i /><i /><i /></span>
                <span className="av-code__file">
                  <Braces size={11} aria-hidden="true" />
                  compose.view
                </span>
                <span className="av-code__status">200 OK</span>
              </div>
              <div className="av-code__request">
                <span className="av-code__method">GET</span>
                <span>/v1/view</span>
                <span className="av-code__request-note">one composed response</span>
              </div>
              <pre className="av-code__body">
{`{
  `}<span className="av-token-key">&quot;developer&quot;</span>{`: `}<span className="av-token-string">&quot;you&quot;</span>{`,
  `}<span className="av-token-key">&quot;sources&quot;</span>{`: [
    `}<span className="av-token-string">&quot;github&quot;</span>{`, `}<span className="av-token-string">&quot;leetcode&quot;</span>{`,
    `}<span className="av-token-string">&quot;codeforces&quot;</span>{`, `}<span className="av-token-string">&quot;hackerrank&quot;</span>{`
  ],
  `}<span className="av-token-key">&quot;activity&quot;</span>{`: {
    `}<span className="av-token-key">&quot;days&quot;</span>{`: `}<span className="av-token-number">214</span>{`,
    `}<span className="av-token-key">&quot;commits&quot;</span>{`: `}<span className="av-token-number">1284</span>{`,
    `}<span className="av-token-key">&quot;events&quot;</span>{`: `}<span className="av-token-number">5382</span>{`
  },
  `}<span className="av-token-key">&quot;signals&quot;</span>{`: {
    `}<span className="av-token-key">&quot;solved&quot;</span>{`: `}<span className="av-token-number">2481</span>{`,
    `}<span className="av-token-key">&quot;rating&quot;</span>{`: `}<span className="av-token-number">1842</span>{`,
    `}<span className="av-token-key">&quot;streak&quot;</span>{`: `}<span className="av-token-number">38</span>{`
  }
}`}
              </pre>
              <div className="av-code__foot">
                <span><i className="av-code__live" /> Illustrative response shape</span>
                <span>6 sources · 1 view</span>
              </div>
            </div>

            <div className="av-built__note">
              <span className="av-built__note-mark">A</span>
              <p>
                A single interface for developer data — designed to stay legible as the
                ecosystem around it grows.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
