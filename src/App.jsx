<<<<<<< HEAD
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
  IconLeaf,
  IconLinkedIn,
  IconMail,
  IconMenu,
  IconUsers,
  InterestIcon,
} from './components/Icons.jsx';
=======

import { useEffect, useState } from 'react';

import BodyMap from './components/BodyMap.jsx';
import SkillGlobe from './components/SkillGlobe.jsx';
import SkillTree from './components/SkillTree.jsx';

>>>>>>> origin/main1
import {
  achievements,
  activities,
  coursework,
  featuredResearch,
  heroHighlights,
  interests,
  milestones,
  profile,
  scholastics,
} from './data/portfolio.js';

const NAV_LINKS = [
  ['#about', 'About'],
  ['#experience', 'Experience'],
  ['#research', 'Research'],
  ['#skills', 'Skills & traits'],
  ['#education', 'Education'],
  ['#interests', 'Interests'],
  ['#contact', 'Contact'],
];

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

<<<<<<< HEAD
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);
=======
  const links = [
    ['#top', 'Home'],
    ['#about', 'About'],
    ['#timeline', 'Journey'],
    ['#experience', 'Work'],
    ['#skills', 'Skills'],
    ['#contact', 'Contact'],
  ];
>>>>>>> origin/main1

  return (
    <header className={`header${scrolled ? ' is-scrolled' : ''}`}>
      <div className="header-inner">
        <a className="brand" href="#top" aria-label="Tanush Parida — Home">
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
            <p className="hero-kicker">
              <IconLeaf width={14} height={14} className="kicker-leaf" />
              <span>
                First-year BBA · {profile.specialization} · {profile.academicYear}
              </span>
            </p>

            <h1 className="hero-title">
              Tanush Parida
              <span className="hero-role">Aspiring investment banking professional</span>
            </h1>

            <p className="hero-summary">{profile.introduction}</p>

            <div className="hero-actions">
              <a
                className="btn btn-primary"
                href={profile.resumeUrl}
                download={profile.resumeFileName}
              >
                <IconDownload width={16} height={16} />
                Download resume
              </a>
              <a className="btn btn-secondary" href="#skills">
                Explore skills &amp; traits tree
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

        <div className="hero-metrics" aria-label="Profile highlights">
          {heroHighlights.map((item) => (
            <div className="hero-metric" key={item.label}>
              <span className="metric-label">{item.label}</span>
              <strong className="metric-value">{item.value}</strong>
              <span className="metric-meta">{item.meta}</span>
            </div>
          ))}
        </div>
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
    ['Degree', `${profile.degree} (1st year)`],
    ['Institution', profile.institution],
    ['Specialization', profile.specialization],
    ['Academic year', profile.academicYear],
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
          title="Analytical foundation meets finance ambition"
          description="Combining a quantitative science background with business education and early equity research experience."
        />

        <div className="about-grid">
          <div className="about-narrative">
            <p className="about-lead">
              I focus on understanding how businesses create value, how numbers tell a story, and
              how structured analysis supports sound financial decisions.
            </p>
            <p>
              My academic foundation began in the science stream at Sai International School
              (CBSE), where mathematics, physics, and chemistry developed disciplined quantitative
              reasoning. I am now a first-year BBA student specializing in Finance at{' '}
              {profile.institution} in {profile.location}.
            </p>
            <p>
              My career direction centers on {profile.directionDetail}. Whether analyzing
              financial statements during an accounting internship or contributing to a valuation
              report on Keppel Ltd, I aim to bring curiosity, precision, and accountability to every
              assignment.
            </p>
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
  return (
    <section className="section journey-section" id="timeline">
      <SectionHeading
        label="JOURNEY / FIELD NOTES"
        title="A path in progress."
        description="A chronological record of the education and experiences described in the resume and profile notes."
      />

      <div className="journey-map" aria-label="Conceptual journey from science to finance research">
        <div className="journey-route"><i /><span /><i /><span /><i /></div>
        <div className="journey-route-labels"><span>SCIENCE<br /><small>FOUNDATIONS</small></span><span>BUSINESS<br /><small>EDUCATION</small></span><span>FINANCE<br /><small>RESEARCH</small></span></div>
        <p>Conceptual route · no geography implied</p>
      </div>

      <div className="timeline-list">
        {milestones.map((item, index) => (
          <article className="timeline-item" key={`${item.year}-${item.title}`}>
            <div className="timeline-year"><span>{item.year}</span><i /></div>
            <div className="timeline-card">
              <div className="timeline-top"><span>{item.type}</span><span>RECORD / 0{index + 1}</span></div>
              <h3>{item.title}</h3>
              <h4>{item.place}</h4>
              <p>{item.detail}</p>
              <div className="timeline-tags">{item.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
            </div>
          </article>
        ))}
      </div>
    </section>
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
          label="Experience"
          title="Applied research and practical exposure"
          description="Competitions, internships, and technical work ordered chronologically from most recent."
        />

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
                aria-label="Valuation methodologies used for Keppel Ltd"
              >
                {featuredResearch.methods.map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    role="tab"
                    aria-selected={method.id === activeMethodId}
                    className={`method-tab${method.id === activeMethodId ? ' is-active' : ''}`}
                    onClick={() => setActiveMethodId(method.id)}
                  >
                    {method.shortLabel}
                  </button>
                ))}
              </div>

              <div className="method-panel" role="tabpanel" aria-live="polite">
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
      <div className="container" id="qualities">
        <SectionHeading
          index="04"
          label="Skills & traits tree"
          title="Capabilities and working qualities in one taxonomy"
          description="Branch from core analytical, technical, and communication skills down to the six personal traits shaping how I work. Select any leaf to inspect its verified context."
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

          <aside className="leaflet-sheet scholastics-card" aria-label="Scholastic examinations">
            <span className="subblock-title">Scholastics</span>
            <h3>Recorded status</h3>
            <table className="scholastics-table">
              <thead>
                <tr>
                  <th scope="col">Exam / Class</th>
                  <th scope="col">Status</th>
                </tr>
              </thead>
              <tbody>
                {scholastics.map(([exam, status]) => (
                  <tr key={exam}>
                    <td>{exam}</td>
                    <td>
                      <span className="status-pill">{status}</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="scholastics-note">
              Statuses preserved exactly as reported on the supplied resume.
            </p>
          </aside>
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
  useEffect(() => {
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const targets = document.querySelectorAll(
      '.section-heading, .about-story, .fact-row, .work-card, .research-highlight, .skill-globe, .skill-summary, .skill-tree-wrap, .education-card, .coursework-grid article, .body-map-figure, .quality-panel, .interest-card, .achievement, .activity, .contact-main, .contact-details a, .timeline-item, .journey-map, .timeline-list',
    );

    if (reduceMotion || !('IntersectionObserver' in window)) {
      targets.forEach((target) => target.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });

    targets.forEach((target, index) => {
      target.style.setProperty('--reveal-delay', `${(index % 4) * 65}ms`);
      target.classList.add('scroll-reveal');
      observer.observe(target);
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div className="portfolio" id="top">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <Header />

      <main id="main-content">
        <Hero />
        <About />
        <Journey />
        <Experience />
        <FeaturedResearch />
        <SkillsAndTraits />
        <Education />
        <Interests />
        <AchievementsAndActivities />
      </main>

      <Contact />
    </div>
  );
}
