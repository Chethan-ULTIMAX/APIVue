import {
  Activity,
  ArrowUpRight,
  BarChart3,
  Bell,
  Check,
  ChevronDown,
  GitBranch,
  LayoutDashboard,
  Lock,
  Plug,
  Search,
  Settings,
  Sparkles,
} from 'lucide-react';
import { ApiVueMark, Heatmap, MiniSparkline, Ring, Wordmark } from './primitives';
import { PlatformGlyph, platforms } from './platforms';

/* ============================================================
   A representative product interface. Every value on this
   surface is illustrative sample data.
   ============================================================ */

type View = 'overview' | 'activity' | 'platforms';

const ratingSeries = [
  1188, 1214, 1202, 1246, 1238, 1288, 1262, 1326, 1308, 1364, 1342, 1398,
  1374, 1436, 1418, 1478, 1452, 1516, 1542, 1508, 1584, 1612, 1596, 1648,
  1682, 1664, 1718, 1746, 1728, 1792, 1774, 1842,
];

const activitySeries = [
  18, 26, 22, 34, 30, 44, 38, 52, 47, 61, 56, 72, 64, 80, 74, 91, 86, 78,
  96, 88, 104, 98, 116, 108, 122, 114, 132, 126, 138, 131, 146, 152,
];

const recentActivity = [
  {
    platform: 'github' as const,
    title: 'Merged pull request #128',
    detail: 'apivue/core · 6 files changed',
    time: '2m',
    meta: '+182 −24',
  },
  {
    platform: 'leetcode' as const,
    title: 'Solved “Course Schedule II”',
    detail: 'Graph · Medium · 24 min',
    time: '18m',
    meta: '+1',
  },
  {
    platform: 'codeforces' as const,
    title: 'Round #944 · Div. 2',
    detail: 'Rank 1,204 · solved 3 of 5',
    time: '1h',
    meta: '+18',
  },
  {
    platform: 'hackerrank' as const,
    title: 'Earned Problem Solving badge',
    detail: 'Gold · Algorithms track',
    time: '3h',
    meta: '+1',
  },
];

const repos = [
  { name: 'apivue/core', detail: 'TypeScript · 84 commits', value: 84, width: '78%' },
  { name: 'orbit-ui', detail: 'TypeScript · 42 commits', value: 42, width: '48%' },
  { name: 'algo-notes', detail: 'Python · 27 commits', value: 27, width: '31%' },
];

function ViewHeader({
  title,
  kicker,
  trailing,
}: {
  title: string;
  kicker: string;
  trailing?: React.ReactNode;
}) {
  return (
    <div className="av-window__viewhead">
      <div>
        <span className="av-window__kicker">{kicker}</span>
        <h3>{title}</h3>
      </div>
      <div className="av-window__viewtools">
        {trailing}
        <button type="button" className="av-window__range" tabIndex={-1}>
          Last 30 days
          <ChevronDown size={12} aria-hidden="true" />
        </button>
      </div>
    </div>
  );
}

function SourceRow() {
  return (
    <div className="av-window__sources-row">
      <div className="av-window__source-avatars">
        {['github', 'leetcode', 'codeforces', 'hackerrank'] .map((id) => (
          <span
            key={id}
            className="av-window__source-avatar"
            style={{ zIndex: 10 - ['github', 'leetcode', 'codeforces', 'hackerrank'].indexOf(id) }}
          >
            <PlatformGlyph id={id as (typeof platforms)[number]['id']} />
          </span>
        ))}
        <span className="av-window__source-more">+2</span>
      </div>
      <span className="av-window__source-copy">
        <span className="av-window__live-dot" />
        6 sources composing one view
      </span>
      <span className="av-window__sample">Sample data</span>
    </div>
  );
}

function KpiCard({
  label,
  value,
  delta,
  detail,
  spark,
}: {
  label: string;
  value: string;
  delta: string;
  detail: string;
  spark?: number[];
}) {
  return (
    <div className="av-kpi">
      <span className="av-kpi__label">{label}</span>
      <div className="av-kpi__value-row">
        <strong>{value}</strong>
        <span className="av-kpi__delta">{delta}</span>
      </div>
      <span className="av-kpi__detail">{detail}</span>
      {spark && <MiniSparkline values={spark} className="av-kpi__spark" height={26} />}
    </div>
  );
}

function OverviewView() {
  return (
    <>
      <SourceRow />
      <div className="av-kpi-grid">
        <KpiCard
          label="Commits"
          value="1,284"
          delta="+18.2%"
          detail="vs. previous 30 days"
          spark={[18, 28, 24, 36, 32, 48, 42, 56, 51, 64, 58, 72]}
        />
        <KpiCard
          label="Problems solved"
          value="2,481"
          delta="+64"
          detail="across 4 platforms"
          spark={[8, 12, 11, 16, 14, 20, 19, 24, 22, 28, 26, 31]}
        />
        <KpiCard
          label="Contest rating"
          value="1,842"
          delta="+126"
          detail="Codeforces · peak 1,842"
          spark={ratingSeries.slice(-12)}
        />
        <KpiCard
          label="Active days"
          value="214"
          delta="38 day streak"
          detail="of the last 240 days"
          spark={[4, 8, 6, 12, 10, 14, 13, 18, 17, 21, 20, 24]}
        />
      </div>

      <div className="av-window__grid">
        <section className="av-panel av-panel--heat">
          <div className="av-panel__head">
            <div>
              <span className="av-panel__eyebrow">Contribution activity</span>
              <h4>1,284 events across the ecosystem</h4>
            </div>
            <span className="av-panel__legend">
              Less
              <i style={{ background: '#e2ebf1' }} />
              <i style={{ background: '#c9dce8' }} />
              <i style={{ background: '#a9c3d6' }} />
              <i style={{ background: '#819fba' }} />
              <i style={{ background: '#5c7f9e' }} />
              More
            </span>
          </div>
          <Heatmap weeks={26} seed={7} />
          <div className="av-panel__foot">
            <span>Jan</span>
            <span>Mar</span>
            <span>May</span>
            <span>Jul</span>
            <span>Sep</span>
            <span>Nov</span>
          </div>
        </section>

        <section className="av-panel av-panel--rating">
          <div className="av-panel__head">
            <div>
              <span className="av-panel__eyebrow">Rating trend</span>
              <h4>Codeforces · 32 contests</h4>
            </div>
            <span className="av-panel__tag">+7.3%</span>
          </div>
          <div className="av-rating">
            <strong>1,842</strong>
            <span>Expert · top 14%</span>
          </div>
          <MiniSparkline values={ratingSeries} className="av-rating__chart" height={62} />
          <div className="av-panel__axis">
            <span>Jan</span>
            <span>Jun</span>
            <span>Dec</span>
          </div>
        </section>

        <section className="av-panel av-panel--mix">
          <div className="av-panel__head">
            <div>
              <span className="av-panel__eyebrow">Problem mix</span>
              <h4>2,481 solved</h4>
            </div>
            <Ring value={74} size={46} strokeWidth={4} className="av-panel__ring">
              <span>74%</span>
            </Ring>
          </div>
          <div className="av-mix">
            <div className="av-mix__row">
              <span>Easy</span>
              <div className="av-mix__track"><i style={{ width: '84%' }} /></div>
              <strong>1,042</strong>
            </div>
            <div className="av-mix__row">
              <span>Medium</span>
              <div className="av-mix__track"><i style={{ width: '62%' }} /></div>
              <strong>1,118</strong>
            </div>
            <div className="av-mix__row">
              <span>Hard</span>
              <div className="av-mix__track"><i style={{ width: '28%' }} /></div>
              <strong>321</strong>
            </div>
          </div>
        </section>

        <section className="av-panel av-panel--recent">
          <div className="av-panel__head">
            <div>
              <span className="av-panel__eyebrow">Latest signal</span>
              <h4>Recent activity</h4>
            </div>
            <span className="av-panel__link">View all <ArrowUpRight size={11} aria-hidden="true" /></span>
          </div>
          <div className="av-activity-list">
            {recentActivity.slice(0, 3).map((item) => (
              <div key={item.title} className="av-activity">
                <span className="av-activity__icon">
                  <PlatformGlyph id={item.platform} />
                </span>
                <div className="av-activity__text">
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </div>
                <span className="av-activity__meta">{item.meta}</span>
                <span className="av-activity__time">{item.time}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

function ActivityView() {
  return (
    <>
      <SourceRow />
      <div className="av-kpi-grid av-kpi-grid--three">
        <KpiCard label="Events this month" value="1,284" delta="+18.2%" detail="normalised across sources" />
        <KpiCard label="Most active day" value="Wed" delta="62 events" detail="consistent weekly rhythm" />
        <KpiCard label="Signal sources" value="6" delta="all healthy" detail="last composed 2m ago" />
      </div>

      <div className="av-window__grid av-window__grid--activity">
        <section className="av-panel av-panel--flow">
          <div className="av-panel__head">
            <div>
              <span className="av-panel__eyebrow">Unified activity</span>
              <h4>Every source, one rhythm</h4>
            </div>
            <span className="av-panel__legend av-panel__legend--keys">
              <i className="av-legend-dot av-legend-dot--ink" /> Commits
              <i className="av-legend-dot av-legend-dot--blue" /> Solves
              <i className="av-legend-dot av-legend-dot--soft" /> Contests
            </span>
          </div>
          <div className="av-flowchart">
            <MiniSparkline values={activitySeries} className="av-flowchart__main" height={150} />
            <MiniSparkline
              values={activitySeries.map((value) => value * 0.54 + 12)}
              className="av-flowchart__secondary"
              height={150}
            />
            <div className="av-flowchart__grid" aria-hidden="true" />
            <div className="av-flowchart__axis">
              <span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span><span>Sun</span>
            </div>
          </div>
        </section>

        <section className="av-panel av-panel--breakdown">
          <div className="av-panel__head">
            <div>
              <span className="av-panel__eyebrow">Composition</span>
              <h4>Where your signal comes from</h4>
            </div>
          </div>
          <div className="av-breakdown">
            {[
              { id: 'github' as const, label: 'GitHub', value: '48%', width: '48%' },
              { id: 'leetcode' as const, label: 'LeetCode', value: '24%', width: '24%' },
              { id: 'codeforces' as const, label: 'Codeforces', value: '16%', width: '16%' },
              { id: 'hackerrank' as const, label: 'HackerRank', value: '8%', width: '8%' },
              { id: 'codechef' as const, label: 'CodeChef', value: '4%', width: '4%' },
            ].map((row) => (
              <div key={row.id} className="av-breakdown__row">
                <span className="av-breakdown__icon"><PlatformGlyph id={row.id} /></span>
                <span>{row.label}</span>
                <div className="av-breakdown__track"><i style={{ width: row.width }} /></div>
                <strong>{row.value}</strong>
              </div>
            ))}
          </div>
        </section>

        <section className="av-panel av-panel--stream">
          <div className="av-panel__head">
            <div>
              <span className="av-panel__eyebrow">Activity stream</span>
              <h4>What happened recently</h4>
            </div>
            <span className="av-panel__sample">Sample data</span>
          </div>
          <div className="av-activity-list av-activity-list--roomy">
            {recentActivity.map((item) => (
              <div key={item.title} className="av-activity">
                <span className="av-activity__icon"><PlatformGlyph id={item.platform} /></span>
                <div className="av-activity__text">
                  <strong>{item.title}</strong>
                  <span>{item.detail}</span>
                </div>
                <span className="av-activity__meta">{item.meta}</span>
                <span className="av-activity__time">{item.time} ago</span>
              </div>
            ))}
          </div>
        </section>

        <section className="av-panel av-panel--repos">
          <div className="av-panel__head">
            <div>
              <span className="av-panel__eyebrow">Repository focus</span>
              <h4>Where the work is happening</h4>
            </div>
          </div>
          <div className="av-repo-list">
            {repos.map((repo) => (
              <div key={repo.name} className="av-repo">
                <span className="av-repo__icon"><GitBranch size={12} aria-hidden="true" /></span>
                <div className="av-repo__meta">
                  <strong>{repo.name}</strong>
                  <span>{repo.detail}</span>
                </div>
                <div className="av-repo__bar"><i style={{ width: repo.width }} /></div>
                <span className="av-repo__value">{repo.value}</span>
              </div>
            ))}
          </div>
        </section>
      </div>
    </>
  );
}

function PlatformsView() {
  return (
    <>
      <SourceRow />
      <div className="av-platform-grid">
        {platforms.map((platform) => (
          <article key={platform.id} className="av-platform-card">
            <div className="av-platform-card__top">
              <span className={`av-platform-card__glyph av-platform-card__glyph--${platform.tone}`}>
                <PlatformGlyph id={platform.id} />
              </span>
              <span className="av-platform-card__status"><i /> Sample</span>
            </div>
            <h4>{platform.name}</h4>
            <span className="av-platform-card__kind">{platform.kind}</span>
            <div className="av-platform-card__metric">
              <strong>{platform.metric}</strong>
              <span>{platform.metricLabel}</span>
            </div>
            <div className="av-platform-card__foot">
              <span>{platform.contribution}</span>
              <ArrowUpRight size={12} aria-hidden="true" />
            </div>
          </article>
        ))}
      </div>
      <div className="av-platform-note">
        <Sparkles size={13} aria-hidden="true" />
        <span>
          An illustrative view of how sources could appear together. This preview
          uses representative sample data and does not show a live account.
        </span>
      </div>
    </>
  );
}

export function ProductWindow({
  view = 'overview',
  className = '',
  compact = false,
}: {
  view?: View;
  className?: string;
  compact?: boolean;
}) {
  return (
    <div className={`av-window ${compact ? 'av-window--compact' : ''} ${className}`}>
      <div className="av-window__bar">
        <span className="av-window__dots" aria-hidden="true">
          <i /><i /><i />
        </span>
        <span className="av-window__address">
          <Lock size={9} aria-hidden="true" />
          app.apivue.dev/view
        </span>
        <span className="av-window__tag">
          <span className="av-window__live-dot" />
          Illustrative
        </span>
      </div>

      <div className="av-window__app">
        <aside className="av-window__side">
          <div className="av-window__brand">
            <ApiVueMark className="av-window__mark" />
            <Wordmark />
          </div>

          <nav className="av-window__sidenav" aria-label="Product preview navigation">
            <span className="is-active">
              <LayoutDashboard size={13} aria-hidden="true" /> Overview
            </span>
            <span>
              <Activity size={13} aria-hidden="true" /> Activity
              <i className="av-window__nav-count">32</i>
            </span>
            <span>
              <Plug size={13} aria-hidden="true" /> Sources
              <i className="av-window__nav-count">6</i>
            </span>
            <span>
              <BarChart3 size={13} aria-hidden="true" /> Progress
            </span>
          </nav>

          <div className="av-window__side-label">Sources</div>
          <div className="av-window__side-sources">
            {platforms.slice(0, 4).map((platform) => (
              <span key={platform.id}>
                <i className="av-window__side-source-icon">
                  <PlatformGlyph id={platform.id} />
                </i>
                {platform.name}
                <Check size={10} aria-hidden="true" />
              </span>
            ))}
            <span className="av-window__side-muted">+ 2 more</span>
          </div>

          <div className="av-window__side-foot">
            <span className="av-window__side-avatar">CH</span>
            <div>
              <strong>Chethan</strong>
              <span>Developer</span>
            </div>
            <Settings size={12} aria-hidden="true" />
          </div>
        </aside>

        <div className="av-window__main">
          <div className="av-window__topbar">
            <span className="av-window__crumb">Workspace <i>/</i> View</span>
            <div className="av-window__topbar-actions">
              <span className="av-window__search">
                <Search size={12} aria-hidden="true" />
                Search your signals
                <kbd>⌘K</kbd>
              </span>
              <button type="button" tabIndex={-1} className="av-window__icon-btn" aria-label="Notifications">
                <Bell size={13} aria-hidden="true" />
                <i />
              </button>
              <span className="av-window__avatar">CH</span>
            </div>
          </div>

          <div className="av-window__scroll">
            {view === 'overview' && <OverviewView />}
            {view === 'activity' && <ActivityView />}
            {view === 'platforms' && <PlatformsView />}
          </div>
        </div>
      </div>
    </div>
  );
}
