import { useRef, useState } from 'react';
import { ArrowUpRight, MoveUpRight, MousePointerClick } from 'lucide-react';
import { ProductWindow } from './ProductWindow';
import { Reveal } from './primitives';

type ViewId = 'overview' | 'activity' | 'platforms';

const views: Array<{ id: ViewId; label: string; note: string }> = [
  { id: 'overview', label: 'Overview', note: 'The whole picture' },
  { id: 'activity', label: 'Activity', note: 'Signal over time' },
  { id: 'platforms', label: 'Sources', note: 'The ecosystem layer' },
];

export function PreviewSection() {
  const [view, setView] = useState<ViewId>('overview');
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const handleTabKeyDown = (event: React.KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex = index;
    if (event.key === 'ArrowRight') nextIndex = (index + 1) % views.length;
    else if (event.key === 'ArrowLeft') nextIndex = (index - 1 + views.length) % views.length;
    else if (event.key === 'Home') nextIndex = 0;
    else if (event.key === 'End') nextIndex = views.length - 1;
    else return;

    event.preventDefault();
    setView(views[nextIndex].id);
    tabRefs.current[nextIndex]?.focus();
  };

  return (
    <section className="av-section av-preview" id="preview" aria-labelledby="av-preview-title">
      <div className="av-shell">
        <div className="av-preview__head">
          <Reveal className="av-preview__head-copy">
            <div className="av-section__label">
              <span>03</span>
              <i />
              <span>A closer look at APIvue</span>
            </div>
            <h2 id="av-preview-title">
              Five sources,
              <br />
              <em>without the tab-switching.</em>
            </h2>
            <p>
              A single working surface for the platforms you use across all four
              kingdoms. Explore the preview across overview, activity and sources.
            </p>
          </Reveal>

          <Reveal className="av-preview__controls" delay={80}>
            <div className="av-preview__tabs" role="tablist" aria-label="Preview views">
              {views.map((item, index) => (
                <button
                  key={item.id}
                  ref={(element) => {
                    tabRefs.current[index] = element;
                  }}
                  type="button"
                  role="tab"
                  id={`av-tab-${item.id}`}
                  aria-selected={view === item.id}
                  aria-controls="av-preview-panel"
                  tabIndex={view === item.id ? 0 : -1}
                  className={view === item.id ? 'is-active' : ''}
                  onClick={() => setView(item.id)}
                  onKeyDown={(event) => handleTabKeyDown(event, index)}
                >
                  <span>{item.label}</span>
                  <i>{item.note}</i>
                </button>
              ))}
            </div>
            <span className="av-preview__hint">
              <MousePointerClick size={12} aria-hidden="true" />
              Interactive preview · sample data
            </span>
          </Reveal>
        </div>

        <Reveal className="av-preview__stage-wrap" delay={60}>
          <div className="av-preview__stage-glow" aria-hidden="true" />
          <div
            className="av-preview__stage"
            id="av-preview-panel"
            role="tabpanel"
            aria-labelledby={`av-tab-${view}`}
            tabIndex={0}
          >
            <div className="av-preview__stage-top">
              <span className="av-preview__stage-label">
                <span className="av-board__dot" />
                Composed view / {views.find((item) => item.id === view)?.label}
              </span>
              <span className="av-preview__stage-meta">
                Representative sample data
                <ArrowUpRight size={11} aria-hidden="true" />
              </span>
            </div>
            <div className="av-preview__window" key={view}>
              <ProductWindow view={view} />
            </div>
          </div>
          <div className="av-preview__caption">
            <span>
              <MoveUpRight size={13} aria-hidden="true" />
              Switch views above — the interface is a frontend-only illustration.
            </span>
            <span>APIvue / view / 2026</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
