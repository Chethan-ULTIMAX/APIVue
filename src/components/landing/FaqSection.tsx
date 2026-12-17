import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Minus, Plus } from 'lucide-react';
import { ApiVueMark, Reveal } from './primitives';

const REPO_URL = 'https://github.com/Chethan-ULTIMAX/APIVue';

const faqs = [
  {
    question: 'What exactly is APIvue?',
    answer:
      'APIvue is a developer intelligence layer. It brings activity and progress from the platforms you already use into one connected view, so you can understand your work across services instead of one dashboard at a time.',
  },
  {
    question: 'Which platforms does APIvue work with?',
    answer:
      'APIvue is designed around the wider developer ecosystem: code hosting, competitive programming, problem solving and security practice. This page uses GitHub, Codeforces, LeetCode, TryHackMe and Hack The Box as its five example sources. Platform availability in the product is shown where connections are offered.',
  },
  {
    question: 'Is APIvue a replacement for GitHub or LeetCode?',
    answer:
      'No. Your platforms stay exactly where they are. APIvue is a layer above them: it reads what they expose and composes a unified view, without asking you to move your work or abandon the tools you know.',
  },
  {
    question: 'Does this page show live account data?',
    answer:
      'No. Every dashboard panel on this page is a frontend-only illustration built with representative sample data. It demonstrates how connected developer information could be presented; it is not reading a live account.',
  },
  {
    question: 'What are the four kingdoms?',
    answer:
      'Development, CP & DSA, Cybersecurity and APIvue. Each is a distinct region of the journey with its own architecture and platform cores. The route branches inside the competitive programming and cybersecurity kingdoms, then rejoins before all five source paths converge on the APIvue core.',
  },
  {
    question: 'Can more platforms be added?',
    answer:
      'APIvue is designed to be extensible: the connective model is meant to grow as new developer services appear. This landing page previews that direction rather than claiming a fixed, finished list of integrations.',
  },
];

export function FaqSection() {
  const [open, setOpen] = useState(0);

  return (
    <section className="av-section av-faq" id="faq" aria-labelledby="av-faq-title">
      <div className="av-shell av-faq__grid">
        <Reveal className="av-faq__intro">
          <div className="av-section__label">
            <span>06</span>
            <i />
            <span>FAQ</span>
          </div>
          <h2 id="av-faq-title">
            Questions,
            <br />
            answered <em>plainly.</em>
          </h2>
          <p>
            What APIvue is, how the ecosystem fits together, and what this preview
            actually shows.
          </p>

          <div className="av-faq__aside">
            <span className="av-faq__aside-mark">
              <ApiVueMark />
            </span>
            <div>
              <strong>Still curious?</strong>
              <span>See the live product surface or follow the build.</span>
            </div>
            <Link to="/explore" aria-label="Explore APIvue">
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <a className="av-faq__repo" href={REPO_URL} target="_blank" rel="noreferrer">
            Follow the project on GitHub
            <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </Reveal>

        <Reveal className="av-faq__list" delay={80}>
          {faqs.map((item, index) => {
            const isOpen = open === index;
            return (
              <div key={item.question} className={`av-faq__item ${isOpen ? 'is-open' : ''}`}>
                <button
                  type="button"
                  id={`av-faq-question-${index}`}
                  className="av-faq__question"
                  aria-expanded={isOpen}
                  aria-controls={`av-faq-answer-${index}`}
                  onClick={() => setOpen(isOpen ? -1 : index)}
                >
                  <span className="av-faq__number">0{index + 1}</span>
                  <span className="av-faq__text">{item.question}</span>
                  <span className="av-faq__toggle" aria-hidden="true">
                    {isOpen ? <Minus size={14} /> : <Plus size={14} />}
                  </span>
                </button>
                <div
                  className="av-faq__answer-grid"
                  id={`av-faq-answer-${index}`}
                  role="region"
                  aria-labelledby={`av-faq-question-${index}`}
                >
                  <div className="av-faq__answer-inner">
                    <p>{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </Reveal>
      </div>
    </section>
  );
}
