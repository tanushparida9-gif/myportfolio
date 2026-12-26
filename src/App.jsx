import BodyMap from './components/BodyMap.jsx';
import { qualities } from './data/portfolio.js';
import { useEffect, useState } from 'react';
import LeafletTree from './components/LeafletTree.jsx';
import {
  IconArrowUp,
  IconArrowUpRight,
  IconAward,
  IconBriefcase,
  IconChart,
  IconClose,
  IconDownload,
  IconLayers,
  IconLinkedIn,
  IconMail,
  IconMenu,
  IconUsers,
  InterestIcon,
} from './components/Icons.jsx';
import {
  achievements,
  activities,
  coursework,
  featuredResearch,
  interests,
  milestones,
  profile,
} from './data/portfolio.js';

const NAV_LINKS = [
  ['#about', 'About'],
  ['#experience', 'Journey'],
  ['#research', 'Research'],
  ['#skills', 'Skills'],
  ['#education', 'Education'],
  ['#interests', 'Interests'],
  ['#qualities', 'Qualities'],
  ['#contact', 'Contact'],
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        document.querySelector('.mobile-menu-btn')?.focus();
      }
    };
    const closeOutside = (event) => {
      if (!event.target.closest('.header')) setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    document.addEventListener('pointerdown', closeOutside);
    document.addEventListener('focusin', closeOutside);
    document.querySelector('#primary-navigation a')?.focus({ preventScroll: true });
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      document.removeEventListener('pointerdown', closeOutside);
      document.removeEventListener('focusin', closeOutside);
    };
  }, [menuOpen]);

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="header-inner">
        <a className="brand" onClick={() => setMenuOpen(false)} href="#top" aria-label="Tanush Parida — Home">
          <span className="brand-mark" aria-hidden="true">
            {profile.initials}
          </span>
          <span className="brand-name">{profile.displayName}</span>
        </a>

        <nav
          id="primary-navigation"
          className={`navigation${menuOpen ? ' is-open' : ''}`}
          aria-label="Primary navigation"
        >
          {NAV_LINKS.map(([url, label]) => (
            <a key={label} href={url} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a
            className="mobile-resume-link"
            href={profile.resumeUrl}
            download={profile.resumeFileName}
            onClick={() => setMenuOpen(false)}
          >
            <IconDownload width={16} height={16} />
            Download resume
          </a>
        </nav>

        <div className="header-actions">
          <a
            className="btn-resume-nav"
            href={profile.resumeUrl}
            download={profile.resumeFileName}
          >
            <IconDownload width={15} height={15} />
            Resume
          </a>

          <button
            type="button"
            className="mobile-menu-btn"
            onClick={() => setMenuOpen((open) => !open)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
          >
            {menuOpen ? <IconClose width={20} height={20} /> : <IconMenu width={20} height={20} />}
          </button>
        </div>
      </div>
    </header>
  );
}

function Hero() {
  const [imgSrc, setImgSrc] = useState('/tanush-portrait.png');
  const [imgFailed, setImgFailed] = useState(false);

  const handleImageError = () => {
    if (imgSrc === '/tanush-portrait.png') {
      setImgSrc('/tanush.jpeg');
    } else {
      setImgFailed(true);
    }
  };

  return (
    <section className="hero-band">
      <div className="container">
        <div className="hero-leaflet">
          <div className="hero-copy">
            <p className="hero-kicker">BBA · {profile.specialization} <span /> {profile.location}</p>
            <h1 className="hero-title">Tanush <em>Parida</em></h1>
            <p className="hero-role">Aspiring investment banker</p>
            <p className="hero-summary">{profile.introduction}</p>

            <div className="hero-actions">
              <a
                className="btn btn-primary"
                href={profile.resumeUrl}
                download={profile.resumeFileName}
              >
                <IconDownload width={16} height={16} />
                Résumé
              </a>
              <a className="btn btn-secondary" href="#research">
                View research
                <IconArrowUpRight width={16} height={16} />
              </a>
            </div>

            <div className="hero-links">
              <a href={`mailto:${profile.email}`} className="inline-link">
                <IconMail width={15} height={15} />
                <span>{profile.email}</span>
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-link"
              >
                <IconLinkedIn width={15} height={15} />
                <span>LinkedIn</span>
                <IconArrowUpRight width={13} height={13} />
              </a>
            </div>
          </div>

          <div className="hero-visual">
            <svg className="engraving" viewBox="0 0 720 440" fill="none" aria-hidden="true">
              {Array.from({length: 42}, (_, i) => (
                <path key={i} d={`M0 ${320+i*1.8} C130 ${330-i*2.7} 172 ${92+i*6} 342 ${242+i*3} S550 ${442-i*7} 720 ${56+i*3.5}`} />
              ))}
            </svg>
            <div className="portrait-stage">
              <div className="portrait-backdrop" aria-hidden="true" />
              {!imgFailed ? (
                <img
                  className={`portrait-img${imgSrc.endsWith('.jpeg') ? ' is-photo-fallback' : ''}`}
                  src={imgSrc}
                  alt="Portrait of Tanush Parida in formal business attire"
                  width="1054"
                  height="1065"
                  onError={handleImageError}
                />
              ) : (
                <div className="portrait-fallback" role="img" aria-label="Tanush Parida initials">
                  <span>{profile.initials}</span>
                </div>
              )}
            </div>
          </div>
        </div>

      </div>
      <div className="spotlight">
        <a className="container report-link" href="#research">
          <div><small>Featured equity research</small><strong>{featuredResearch.company} <span>({featuredResearch.ticker})</span></strong></div>
          <div><small>{featuredResearch.reportDate}</small><b>{featuredResearch.program}</b></div>
          <div><small>Target price</small><b>{featuredResearch.targetPrice}</b></div>
          <div><small>Recommendation</small><b>{featuredResearch.recommendation}</b></div>
          <span className="report-arrow"><IconArrowUpRight width={23} height={23} /></span>
        </a>
      </div>
    </section>
  );
}

function SectionHeading({ index, label, title, description }) {
  return (
    <div className="section-heading">
      <div className="section-index-row">
        <span className="section-num tabular">{index}</span>
        <span className="section-rule" aria-hidden="true" />
        <span className="section-label">{label}</span>
      </div>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function About() {
  const facts = [
    ['Degree', `${profile.degree}`],
    ['Institution', profile.institution],
    ['Specialization', profile.specialization],
    ['Expected graduation', profile.graduation],
    ['Career direction', profile.careerDirection],
    ['Prior background', 'Class XII · Science (CBSE, 2026)'],
    ['Location', profile.location],
  ];

  return (
    <section className="section section-paper" id="about">
      <div className="container">
        <SectionHeading
          index="01"
          label="About me"
          title="From science to finance"
        />
        <div className="about-grid">
          <div className="about-narrative">
            <p className="about-lead">How much is a business worth, and which assumptions change the answer?</p>
            <p>In physics and chemistry, I learned to check a model against the evidence. I took that habit into finance, by reading ledgers and financial statements at ADA &amp; Co., and by working on a valuation of Keppel Ltd.</p>
            <p>For the CFA Institute Research Challenge, our team compared the value of Keppel’s individual businesses with what their future cash flows could support. I want to keep working on questions like these in investment banking.</p>
          </div>
          <aside className="leaflet-sheet ledger-sheet" aria-label="Profile overview">
            <div className="ledger-head">Profile summary</div>
            <dl className="ledger-list">
              {facts.map(([label, value]) => (
                <div className="ledger-row" key={label}>
                  <dt>{label}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </div>
    </section>
  );
}

function Journey() {
  const events = [
    ...milestones.slice().reverse().sort((a,b)=>parseInt(a.year.match(/\d{4}/)[0])-parseInt(b.year.match(/\d{4}/)[0])),
    { year: profile.graduation, title: 'Expected graduation', place: profile.institution,
      detail: 'I expect to complete my BBA in Finance in 2030. My career goal is investment banking.' },
  ];
  const [index, setIndex] = useState(events.length - 2);
  const event = events[index];
  return (
    <div className="journey" id="timeline">
      <div className="journey-track" role="group" aria-label="Career timeline">
        {events.map((entry,i) => (
          <button type="button" key={entry.title} aria-pressed={index === i}
            onClick={() => setIndex(i)}>
            <span>{entry.type === 'Education' ? entry.year.split('–')[0] : entry.year}</span>
            {entry.type === 'Education' ? (entry.year.includes('–') ? 'BBA begins' : 'Class XII · Science') : entry.type === 'Research' ? 'Keppel research' : entry.title}
          </button>
        ))}
      </div>
      <div aria-live="polite" className="journey-caption">
        <article key={index}><h4>{event.title} · {event.place}</h4><p>{event.detail}</p></article>
      </div>
    </div>
  );
}

function Experience() {
  const items = milestones.filter(
    (item) => item.type === 'Experience' || item.type === 'Research',
  );

  const getIcon = (type, index) => {
    if (type === 'Research') return <IconChart width={17} height={17} />;
    if (index === 1) return <IconBriefcase width={17} height={17} />;
    return <IconLayers width={17} height={17} />;
  };

  return (
    <section className="section section-tint" id="experience">
      <div className="container">
        <SectionHeading
          index="02"
          label="Education &amp; experience"
          title="My journey"
        />

        <Journey />
        <h3 className="work-heading">Research and internships</h3>
        <div className="experience-grid">
          {items.map((item, index) => (
            <article className="leaflet-sheet experience-card" key={item.title}>
              <div className="exp-card-top">
                <div className="exp-icon">{getIcon(item.type, index)}</div>
                <div className="exp-meta">
                  <span className="exp-type">{item.type}</span>
                  <span className="exp-year tabular">{item.year}</span>
                </div>
              </div>

              <h3>{item.title}</h3>
              <p className="exp-org">{item.place}</p>
              <p className="exp-detail">{item.detail}</p>

              <div className="tag-list">
                {item.tags.map((tag) => (
                  <span className="tag" key={tag}>
                    {tag}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function FeaturedResearch() {
  const [activeMethodId, setActiveMethodId] = useState(featuredResearch.methods[0].id);
  const activeMethod =
    featuredResearch.methods.find((m) => m.id === activeMethodId) ??
    featuredResearch.methods[0];

  return (
    <section className="section section-paper" id="research">
      <div className="container">
        <SectionHeading
          index="03"
          label="Featured equity research"
          title={`${featuredResearch.company} (${featuredResearch.ticker})`}
          description={`${featuredResearch.program} · ${featuredResearch.role} · Report dated ${featuredResearch.reportDate}`}
        />

        <div className="leaflet-sheet research-sheet">
          <div className="research-metrics-bar">
            <div className="research-metric">
              <span className="research-label">Recommendation</span>
              <span className="rating-badge">{featuredResearch.recommendation}</span>
            </div>
            <div className="research-metric">
              <span className="research-label">Target price</span>
              <strong className="research-value tabular">{featuredResearch.targetPrice}</strong>
            </div>
            <div className="research-metric">
              <span className="research-label">Indicated upside</span>
              <strong className="research-value upside tabular">
                {featuredResearch.indicatedUpside}
              </strong>
            </div>
            <div className="research-metric">
              <span className="research-label">Report date</span>
              <strong className="research-value-sm tabular">{featuredResearch.reportDate}</strong>
            </div>
          </div>

          <div className="research-body">
            <div className="research-overview">
              <h3>Research scope</h3>
              <p>{featuredResearch.summary}</p>
              <div className="research-ticker-meta">
                <span>Exchange: SGX</span>
                <span>Ticker: BN4</span>
                <span>5 valuation methods</span>
              </div>
            </div>

            <div className="research-methods">
              <div
                className="method-tabs"
                role="tablist"
                onKeyDown={(event) => {
                  const tabs = Array.from(event.currentTarget.querySelectorAll('button'));
                  const i = tabs.indexOf(event.target);
                  const next = { ArrowLeft: (i + tabs.length - 1) % tabs.length,
                    ArrowRight: (i + 1) % tabs.length, Home: 0, End: tabs.length - 1 }[event.key];
                  if (next === undefined) return;
                  event.preventDefault();
                  tabs[next].focus();
                  tabs[next].click();
                }}
                aria-label="Valuation methodologies used for Keppel Ltd"
              >
                {featuredResearch.methods.map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    role="tab"
                    id={`method-${method.id}`} aria-controls="method-details"
                    tabIndex={method.id === activeMethodId ? 0 : -1}
                    aria-selected={method.id === activeMethodId}
                    className={`method-tab${method.id === activeMethodId ? ' is-active' : ''}`}
                    onClick={() => setActiveMethodId(method.id)}
                  >
                    {method.shortLabel}
                  </button>
                ))}
              </div>

              <div key={activeMethodId} className="method-panel" id="method-details" aria-labelledby={`method-${activeMethodId}`} role="tabpanel" aria-live="polite">
                <span className="method-role">{activeMethod.role}</span>
                <h4>{activeMethod.title}</h4>
                <p>{activeMethod.description}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function SkillsAndTraits() {
  const [treeMode, setTreeMode] = useState('all');

  return (
    <section className="section section-tint" id="skills">
      <div className="container">
        <SectionHeading
          index="04"
          label="Skills & traits"
          title="Skills in practice"
          description="Rotate the globe or choose a skill in the tree to see how I’ve used it."
        />

        <LeafletTree mode={treeMode} onModeChange={setTreeMode} />
      </div>
    </section>
  );
}

function Education() {
  const educationItems = milestones.filter((item) => item.type === 'Education');

  return (
    <section className="section section-paper" id="education">
      <div className="container">
        <SectionHeading
          index="05"
          label="Education"
          title="Academic foundations"
          description="Current undergraduate studies in Singapore following a rigorous science-stream preparation."
        />

        <div className="education-list">
          {educationItems.map((item) => (
            <article className="leaflet-sheet education-card" key={item.title}>
              <div className="education-year tabular">{item.year}</div>
              <div className="education-content">
                <h3>{item.title}</h3>
                <p className="education-place">{item.place}</p>
                <p className="education-detail">{item.detail}</p>
                <div className="tag-list">
                  {item.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        <div className="education-subgrid">
          <div className="coursework-block">
            <div className="subblock-header">
              <span className="subblock-title">Current BBA coursework</span>
              <span className="subblock-count tabular">{coursework.length} modules</span>
            </div>
            <div className="coursework-grid">
              {coursework.map(([name, detail], index) => (
                <article className="coursework-card" key={name}>
                  <span className="coursework-num tabular">
                    {String(index + 1).padStart(2, '0')}
                  </span>
                  <h3>{name}</h3>
                  <p>{detail}</p>
                </article>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

function Interests() {
  return (
    <section className="section section-tint" id="interests">
      <div className="container">
        <SectionHeading
          index="06"
          label="Interests"
          title="Beyond coursework and models"
          description="Disciplines, historical subjects, and systems that keep my perspective broad and inquisitive."
        />

        <div className="interests-grid">
          {interests.map((item, index) => (
            <article className="leaflet-sheet interest-card" key={item.id}>
              <div className="interest-card-top">
                <div className="interest-icon">
                  <InterestIcon id={item.id} width={18} height={18} />
                </div>
                <span className="interest-index tabular">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3>{item.title}</h3>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function AchievementsAndActivities() {
  return (
    <section className="section section-paper" id="achievements">
      <div className="container">
        <SectionHeading
          index="07"
          label="Achievements & activities"
          title="Recognition, debate, and community"
          description="Academic Olympiad participation alongside sustained extracurricular involvement."
        />

        <div className="achievements-grid">
          <div className="leaflet-sheet record-panel">
            <div className="panel-head">
              <div className="panel-icon">
                <IconAward width={17} height={17} />
              </div>
              <div>
                <span className="panel-kicker">Academic Olympiads</span>
                <h3>SOF Olympiad rankings</h3>
              </div>
            </div>

            <div className="record-list">
              {achievements.map((item) => (
                <article className="record-item" key={item.title}>
                  <div className="record-item-top">
                    <strong>{item.title}</strong>
                    <span className="record-year tabular">{item.years}</span>
                  </div>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>

          <div className="leaflet-sheet record-panel">
            <div className="panel-head">
              <div className="panel-icon">
                <IconUsers width={17} height={17} />
              </div>
              <div>
                <span className="panel-kicker">Leadership &amp; community</span>
                <h3>Activities &amp; clubs</h3>
              </div>
            </div>

            <div className="record-list">
              {activities.map((item) => (
                <article className="record-item" key={item.title}>
                  <div className="record-item-top">
                    <strong>{item.title}</strong>
                    <span className="record-year">{item.meta}</span>
                  </div>
                  <p>{item.detail}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Qualities() {
  const [selected, setSelected] = useState(qualities[0].id);
  return (
    <section className="section section-tint" id="qualities">
      <div className="container">
        <SectionHeading index="08" label="Personal qualities" title="How I work"
          description="Choose a point on the figure to explore a working habit." />
        <BodyMap selected={selected} onSelect={setSelected} />
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer className="footer-band" id="contact">
      <div className="container">
        <div className="connect-main">
          <span className="connect-eyebrow">LET'S CONNECT</span>

          <h2 className="connect-heading">
            <span className="connect-serif">Have an opportunity</span>
            <span className="connect-accent">in mind?</span>
          </h2>

          <p className="connect-copy">
            I'm always interested in meaningful conversations, learning opportunities
            and professional connections.
          </p>

          <a className="btn-connect" href={`mailto:${profile.email}`}>
            <span>Get in touch</span>
            <IconArrowUpRight width={15} height={15} />
          </a>
        </div>

        <div className="connect-grid">
          <a className="connect-item" href={`mailto:${profile.email}`}>
            <div>
              <span className="connect-label">EMAIL</span>
              <strong className="connect-value">{profile.email}</strong>
            </div>
            <IconArrowUpRight className="connect-arrow" width={16} height={16} />
          </a>

          <a
            className="connect-item"
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <div>
              <span className="connect-label">LINKEDIN</span>
              <strong className="connect-value">Connect professionally</strong>
            </div>
            <IconArrowUpRight className="connect-arrow" width={16} height={16} />
          </a>
        </div>

        <div className="footer-bottom">
          <div className="footer-brand">
            <span className="brand-mark" aria-hidden="true">
              {profile.initials}
            </span>
            <span>
              {profile.displayName} · {profile.title}
            </span>
          </div>

          <a className="back-to-top" href="#top">
            <span>Back to top</span>
            <IconArrowUp width={14} height={14} />
          </a>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  return (
    <div className="portfolio" id="top">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <About />
        <Experience />
        <FeaturedResearch />
        <SkillsAndTraits />
        <Education />
        <Interests />
        <AchievementsAndActivities />
        <Qualities />
      </main>

      <Contact />
    </div>
  );
}
