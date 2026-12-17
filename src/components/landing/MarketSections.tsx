import { useRef } from 'react';
import {
  ArrowUpRight,
  Braces,
  Compass,
  GitBranch,
  Layers,
  Radio,
  Sparkles,
} from 'lucide-react';
import {
  ApiVueMark,
  Heatmap,
  MiniSparkline,
  Reveal,
  Ring,
  useReducedMotion,
} from './primitives';
import { PlatformGlyph, kingdoms, platforms } from './platforms';

/* ============================================================
   01 — Four kingdoms, one continuous world
   ============================================================ */

const atlasNotes = [
  { value: '04', label: 'connected kingdoms' },
  { value: '05', label: 'platform data cores' },
  { value: '01', label: 'continuous world' },
];

export function EcosystemSection() {
  return (
    <section className="av-section av-ecosystem" id="platform" aria-labelledby="av-platform-title">
      <div className="av-shell">
        <Reveal className="av-section__head av-section__head--split">
          <div className="av-section__label">
            <span>01</span>
            <i />
            <span>Four kingdoms</span>
          </div>
          <div className="av-section__head-grid">
            <h2 id="av-platform-title">
              Four kingdoms.
              <br />
              <em>One continuous world.</em>
            </h2>
            <div className="av-section__intro">
              <p>
                Your developer life already has geography: the places you build, compete,
                solve and defend. APIvue gives each one real ground — then draws the routes
                that connect them into a single landscape.
              </p>
              <span className="av-section__micro">
                <Compass size={12} aria-hidden="true" />
                Build. Solve. Secure. Connect.
              </span>
            </div>
          </div>
        </Reveal>

        <div className="av-atlas">
          {kingdoms.map((kingdom, index) => {
            const members = platforms.filter((platform) => platform.kingdom === kingdom.id);
            return (
              <Reveal
                key={kingdom.id}
                className={`av-atlas__kingdom av-atlas__kingdom--${kingdom.id}`}
                delay={index * 60}
              >
                <div className="av-atlas__rail" aria-hidden="true">
                  <span>{kingdom.index}</span>
                  <i />
                </div>

                <div className="av-atlas__body">
                  <div className="av-atlas__head">
                    <h3>{kingdom.name}</h3>
                    <span className="av-atlas__tagline">{kingdom.description}</span>
                  </div>
                  <p>{kingdom.route}</p>

                  <div className="av-atlas__platforms">
                    {members.length > 0 ? (
                      members.map((platform) => (
                        <span
                          key={platform.id}
                          className={`av-atlas__platform av-atlas__platform--${platform.tone}`}
                        >
                          <i>
                            <PlatformGlyph id={platform.id} />
                          </i>
                          <b>{platform.name}</b>
                          <em>{platform.metricLabel}</em>
                        </span>
                      ))
                    ) : (
                      <span className="av-atlas__platform av-atlas__platform--central">
                        <i>
                          <ApiVueMark />
                        </i>
                        <b>APIvue core</b>
                        <em>five sources composed</em>
                      </span>
                    )}
                  </div>
                </div>

                <span className="av-atlas__mark" aria-hidden="true">
                  {kingdom.index}
                </span>
              </Reveal>
            );
          })}
        </div>

        <div className="av-ecosystem__notes">
          {atlasNotes.map((note, index) => (
            <Reveal key={note.label} className="av-ecosystem__note" delay={index * 60}>
              <strong>{note.value}</strong>
              <span>{note.label}</span>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ============================================================
   02 — One connected developer view
   ============================================================ */

const ratingSeries = [
  1196, 1224, 1212, 1268, 1252, 1304, 1288, 1342, 1326, 1384, 1362, 1418,
  1402, 1460, 1444, 1502, 1486, 1544, 1528, 1586, 1564, 1624, 1608, 1668,
  1652, 1712, 1748, 1728, 1796, 1778, 1842,
];

const signalData = [
  { id: 'github' as const, label: 'GitHub', value: '38%', width: '38%' },
  { id: 'leetcode' as const, label: 'LeetCode', value: '24%', width: '24%' },
  { id: 'codeforces' as const, label: 'Codeforces', value: '18%', width: '18%' },
  { id: 'tryhackme' as const, label: 'TryHackMe', value: '12%', width: '12%' },
  { id: 'hackthebox' as const, label: 'Hack The Box', value: '8%', width: '8%' },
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
            <span>One connected view</span>
          </div>
          <div className="av-section__head-grid">
            <h2 id="av-ecosystem-title">
              Signals from five sources,
              <br />
              in one place that <em>makes sense.</em>
            </h2>
            <div className="av-section__intro">
              <p>
                Repositories, contests, solved problems, rooms and machines all describe
                the same developer. APIvue brings those descriptions together so the bigger
                picture becomes visible.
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
                <span className="av-board__live"><i /> 5 sources</span>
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
   04 — Beyond individual platforms
   ============================================================ */

const principles = [
  {
    index: '01',
    title: 'One shared model',
    body: 'Commits, contests, solved problems and labs arrive in different shapes. APIvue translates them into a vocabulary that stays consistent across every source.',
  },
  {
    index: '02',
    title: 'A world, not a dashboard',
    body: 'Connected data is arranged as a place — kingdoms, routes and cores — so the relationship between platforms is visible at a glance instead of buried in tabs.',
  },
  {
    index: '03',
    title: 'Architected to grow',
    body: 'New platforms join the geography without redrawing it. The map extends, the routes reconnect and the picture stays coherent.',
  },
];

export function BuiltSection() {
  return (
    <section className="av-section av-built" id="features" aria-labelledby="av-built-title">
      <div className="av-shell">
        <Reveal className="av-section__label av-built__label">
          <span>04</span>
          <i />
          <span>Beyond individual platforms</span>
        </Reveal>

        <div className="av-built__grid">
          <div className="av-built__left">
            <Reveal>
              <h2 id="av-built-title">
                Beyond individual platforms.
                <em> A connected developer world.</em>
              </h2>
            </Reveal>
            <Reveal delay={80}>
              <p className="av-built__intro">
                APIvue is not another dashboard to check. It is the layer that ties the
                platforms you already use into one place you can move through — and keeps
                them connected as your work grows.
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
                  compose.world
                </span>
                <span className="av-code__status">200 OK</span>
              </div>
              <div className="av-code__request">
                <span className="av-code__method">GET</span>
                <span>/v1/world</span>
                <span className="av-code__request-note">one composed response</span>
              </div>
              <pre className="av-code__body">
{`{
  `}<span className="av-token-key">&quot;developer&quot;</span>{`: `}<span className="av-token-string">&quot;you&quot;</span>{`,
  `}<span className="av-token-key">&quot;sources&quot;</span>{`: [
    `}<span className="av-token-string">&quot;github&quot;</span>{`, `}<span className="av-token-string">&quot;codeforces&quot;</span>{`,
    `}<span className="av-token-string">&quot;leetcode&quot;</span>{`, `}<span className="av-token-string">&quot;tryhackme&quot;</span>{`,
    `}<span className="av-token-string">&quot;hackthebox&quot;</span>{`
  ],
  `}<span className="av-token-key">&quot;kingdoms&quot;</span>{`: `}<span className="av-token-number">4</span>{`,
  `}<span className="av-token-key">&quot;activity&quot;</span>{`: {
    `}<span className="av-token-key">&quot;days&quot;</span>{`: `}<span className="av-token-number">214</span>{`,
    `}<span className="av-token-key">&quot;commits&quot;</span>{`: `}<span className="av-token-number">1284</span>{`,
    `}<span className="av-token-key">&quot;events&quot;</span>{`: `}<span className="av-token-number">5382</span>{`
  },
  `}<span className="av-token-key">&quot;signals&quot;</span>{`: {
    `}<span className="av-token-key">&quot;solved&quot;</span>{`: `}<span className="av-token-number">2481</span>{`,
    `}<span className="av-token-key">&quot;rating&quot;</span>{`: `}<span className="av-token-number">1842</span>{`,
    `}<span className="av-token-key">&quot;rooms&quot;</span>{`: `}<span className="av-token-number">128</span>{`
  }
}`}
              </pre>
              <div className="av-code__foot">
                <span><i className="av-code__live" /> Illustrative response shape</span>
                <span>5 sources · 1 world</span>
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

/* ============================================================
   05 — About APIvue
   ============================================================ */

const aboutFacts = [
  {
    label: 'What it is',
    title: 'A connective layer for developer activity.',
    body: 'APIvue reads what platforms expose and composes it into one continuous view — not another account to maintain.',
  },
  {
    label: "What it isn't",
    title: 'A replacement for the tools you already use.',
    body: 'GitHub, Codeforces, LeetCode, TryHackMe and Hack The Box stay exactly where they are. APIvue sits above them.',
  },
  {
    label: 'What you see here',
    title: 'An illustrative preview, honestly labelled.',
    body: 'Every metric on this page is representative sample data. It demonstrates the direction, not a live account.',
  },
];

export function AboutSection() {
  return (
    <section className="av-section av-about" id="about" aria-labelledby="av-about-title">
      <div className="av-shell">
        <div className="av-about__grid">
          <Reveal className="av-about__intro">
            <div className="av-section__label">
              <span>05</span>
              <i />
              <span>About APIvue</span>
            </div>
            <h2 id="av-about-title">
              A calm layer
              <br />
              above the <em>noise.</em>
            </h2>
            <p>
              A developer&apos;s progress is scattered across platforms that never speak to
              each other. APIvue began with a simple idea: treat those platforms as places
              in one world, draw the routes between them, and let the whole picture come
              into view.
            </p>
            <p>
              This page is that idea made visible — an architectural universe you can
              travel through, from your first repository to one connected intelligence.
            </p>

            <div className="av-about__signature">
              <span className="av-about__mark">
                <ApiVueMark />
              </span>
              <div>
                <strong>APIvue</strong>
                <span>Independent developer project · 2026</span>
              </div>
            </div>
          </Reveal>

          <Reveal className="av-about__panel" delay={100}>
            <div className="av-about__orbit" aria-hidden="true">
              <i />
              <i />
              <i />
              <span>A</span>
            </div>

            <div className="av-about__facts">
              {aboutFacts.map((fact) => (
                <div key={fact.label} className="av-about__fact">
                  <span>{fact.label}</span>
                  <strong>{fact.title}</strong>
                  <p>{fact.body}</p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
