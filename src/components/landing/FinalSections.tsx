import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUp, ArrowUpRight, Github } from 'lucide-react';
import { ApiVueMark, Reveal, Wordmark } from './primitives';
import { PlatformGlyph, platforms } from './platforms';

const REPO_URL = 'https://github.com/Chethan-ULTIMAX/APIVue';

export function FinalCta() {
  return (
    <section className="av-final" aria-labelledby="av-final-title">
      <div className="av-final__horizon" aria-hidden="true">
        <div className="av-final__sun" />
        <div className="av-final__arc av-final__arc--one" />
        <div className="av-final__arc av-final__arc--two" />
        <div className="av-final__arc av-final__arc--three" />
        <div className="av-final__horizon-dots">
          {Array.from({ length: 18 }, (_, index) => (
            <i
              key={index}
              style={{
                left: `${4 + ((index * 53) % 92)}%`,
                top: `${8 + ((index * 29) % 58)}%`,
                opacity: 0.18 + (index % 4) * 0.08,
              }}
            />
          ))}
        </div>
      </div>

      <div className="av-shell av-final__inner">
        <Reveal className="av-final__content">
          <div className="av-final__label">
            <span>The connected world</span>
            <i />
            <span>API / 2026</span>
          </div>
          <h2 id="av-final-title">
            Build. Solve. Secure.
            <br />
            <em>Connect.</em>
          </h2>
          <p>
            Your developer universe, brought together. Five platforms, four kingdoms and
            one connected intelligence — all in view, and all in one place.
          </p>
          <div className="av-final__actions">
            <Link to="/explore" className="av-button av-button--ink av-button--lg">
              <span>Explore APIvue</span>
              <i className="av-button__icon">
                <ArrowRight size={15} aria-hidden="true" />
              </i>
            </Link>
            <a href="#platform" className="av-button av-button--line av-button--lg">
              <span>Read the story</span>
            </a>
          </div>

          <div className="av-final__sources">
            <div className="av-final__source-keys">
              {platforms.map((platform) => (
                <span key={platform.id} title={platform.name}>
                  <PlatformGlyph id={platform.id} />
                </span>
              ))}
            </div>
            <span>Every source, brought into one world.</span>
          </div>
        </Reveal>
      </div>

      <div className="av-final__baseline" aria-hidden="true">
        <span /><span /><span /><span /><span />
      </div>
    </section>
  );
}

export function LandingFooter() {
  return (
    <footer className="av-footer">
      <div className="av-shell">
        <div className="av-footer__top">
          <div className="av-footer__brand">
            <a href="#top" className="av-footer__logo" aria-label="APIvue — back to top">
              <span className="av-footer__mark"><ApiVueMark /></span>
              <Wordmark />
            </a>
            <p>A connected universe for the developer world.</p>
            <span className="av-footer__status">
              <i />
              Independent developer project
            </span>
          </div>

          <div className="av-footer__columns">
            <div className="av-footer__column">
              <span className="av-footer__column-title">Platform</span>
              <a href="#platform">Four kingdoms</a>
              <a href="#ecosystem">Connected view</a>
              <a href="#preview">A closer look</a>
              <a href="#features">Beyond platforms</a>
            </div>
            <div className="av-footer__column">
              <span className="av-footer__column-title">Product</span>
              <Link to="/explore">Explore APIvue</Link>
              <Link to="/login">Sign in</Link>
              <Link to="/signup">Create account</Link>
              <a href={REPO_URL} target="_blank" rel="noreferrer">
                GitHub <Github size={11} aria-hidden="true" />
              </a>
            </div>
            <div className="av-footer__column">
              <span className="av-footer__column-title">More</span>
              <a href="#about">About APIvue</a>
              <a href="#faq">Questions</a>
              <a href="#top">Back to top</a>
              <a href={REPO_URL} target="_blank" rel="noreferrer">
                Follow the build <ArrowUpRight size={11} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="av-footer__brandmark" aria-hidden="true">
          <span className="av-footer__brandmark-orbit" />
          <Wordmark />
        </div>

        <div className="av-footer__bottom">
          <span>© 2026 APIvue</span>
          <span className="av-footer__bottom-note">
            Designed as one connected developer universe. Sample data shown.
          </span>
          <a href="#top" className="av-footer__top-link">
            Back to top
            <ArrowUp size={12} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}
