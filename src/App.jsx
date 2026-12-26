
import { useEffect, useState } from 'react';

import BodyMap from './components/BodyMap.jsx';
import SkillGlobe from './components/SkillGlobe.jsx';
import SkillTree from './components/SkillTree.jsx';

import {
  profile,
  milestones,
  coursework,
  skills,
  achievements,
  activities,
  interests,
} from './data/portfolio.js';

function Arrow() {
  return <span aria-hidden="true">↗</span>;
}

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  const links = [
    ['#top', 'Home'],
    ['#about', 'About'],
    ['#timeline', 'Journey'],
    ['#experience', 'Work'],
    ['#skills', 'Skills'],
    ['#contact', 'Contact'],
  ];

  return (
    <header className="header" id="top">
      <a className="logo" href="#top">
        TP<span>.</span>
      </a>

      <nav className={menuOpen ? 'navigation open' : 'navigation'}>
        {links.map(([url, label]) => (
          <a
            href={url}
            key={label}
            onClick={() => setMenuOpen(false)}
          >
            {label}
          </a>
        ))}
      </nav>

      <a className="header-cta" href="#contact">
        Let's Connect <Arrow />
      </a>

      <button
        className="mobile-menu"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation"
        aria-expanded={menuOpen}
      >
        {menuOpen ? '✕' : '☰'}
      </button>
    </header>
  );
}

function Hero() {
  return (
    <section className="hero">
      <div className="hero-photo">
        <img
          src="/tanush.jpeg"
          alt="Portrait of Tanush Parida"
          onError={(event) => {
            event.currentTarget.style.display = 'none';
          }}
        />

        <div className="photo-fallback">
          <span>TP</span>
          <small>YOUR PORTRAIT</small>
        </div>

        <div className="photo-caption">
          <span>01 / PERSONAL PROFILE</span>
          <span>2026 — 2027</span>
        </div>
      </div>

      <div className="hero-content">
        <span className="eyebrow">
          BBA STUDENT · FINANCE · RESEARCH
        </span>

        <h1>
          Hello, I'm
          <br />
          <span>Tanush.</span>
        </h1>

        <h2>
          Building a foundation in finance, business and
          analytical thinking.
        </h2>

        <p>
          I'm a first-year BBA student at S P Jain School
          of Global Management, interested in investment
          banking, financial research and the intersection
          of business and technology.
        </p>

        <div className="hero-buttons">
          <a className="primary-button" href="#about">
            Discover My Journey <Arrow />
          </a>

          <a className="secondary-button" href="#contact">
            Say Hello
          </a>
        </div>

        <div className="hero-social">
          <a href={`mailto:${profile.email}`} aria-label="Email">
            Email ↗
          </a>

          <a
            href={profile.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn ↗
          </a>
        </div>
      </div>
    </section>
  );
}

function Marquee() {
  const items = [
    'Financial Research',
    'Investment Banking',
    'Corporate Finance',
    'Valuation',
    'Business Strategy',
    'Analytical Thinking',
  ];

  return (
    <div className="marquee">
      <div className="marquee-track">
        {[...items, ...items].map((item, index) => (
          <span key={`${item}-${index}`}>
            <i>✦</i> {item}
          </span>
        ))}
      </div>
    </div>
  );
}

function SectionHeading({ label, title, description }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{label}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </div>
  );
}

function About() {
  const facts = [
    ['01', 'Education', 'Bachelor of Business Administration'],
    ['02', 'Specialization', 'Finance'],
    ['03', 'Career direction', 'Investment Banking'],
    ['04', 'Location', 'Singapore'],
  ];

  return (
    <section className="section about-section" id="about">
      <SectionHeading
        label="A LITTLE ABOUT ME"
        title="Curiosity meets ambition."
        description="A background in science, an education in business, and a growing interest in the financial world."
      />

      <div className="about-grid">
        <div className="about-story">
          <span className="large-quote">“</span>

          <p className="about-lead">
            I enjoy understanding how things work —
            whether it's a scientific concept, a financial
            model or a business decision.
          </p>

          <p>
            My academic journey began with a science
            background at Sai International School. I am
            now pursuing a Bachelor of Business
            Administration at S P Jain School of Global
            Management, with Finance as my specialization.
          </p>

          <p>
            I am particularly interested in investment
            banking, equity research, valuation and
            corporate finance. I enjoy combining structured
            reasoning with curiosity and a willingness to
            learn.
          </p>
        </div>

        <div className="about-facts">
          {facts.map(([number, label, value]) => (
            <div className="fact-row" key={number}>
              <span>{number}</span>
              <div>
                <small>{label}</small>
                <strong>{value}</strong>
              </div>
            </div>
          ))}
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
  return (
    <section className="section work-section" id="experience">
      <SectionHeading
        label="EXPERIENCE & RESEARCH"
        title="Learning through doing."
        description="Selected experiences, projects and research that have contributed to my academic and professional development."
      />

      <div className="work-grid">
        {milestones
          .filter(
            (item) =>
              item.type === 'Experience' ||
              item.type === 'Research'
          )
          .map((item, index) => (
            <article className="work-card" key={item.title}>
              <div className="work-card-top">
                <span>{item.type}</span>
                <span>{item.year}</span>
              </div>

              <div className="work-icon">
                {index === 0 ? '✦' : index === 1 ? '◈' : '↗'}
              </div>

              <h3>{item.title}</h3>

              <h4>{item.place}</h4>

              <p>{item.detail}</p>

              <div className="tag-list">
                {item.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
            </article>
          ))}
      </div>

      <div className="research-highlight">
        <div className="research-number">01</div>

        <div className="research-content">
          <span className="eyebrow">FEATURED RESEARCH</span>

          <h3>CFA Institute Research Challenge</h3>

          <p>
            Co-authored an equity research report on
            Keppel Ltd (SGX: BN4), using discounted cash
            flow and sum-of-the-parts valuation, alongside
            peer, scenario and sensitivity analysis.
          </p>

          <div className="research-stats">
            <div>
              <small>RECOMMENDATION</small>
              <strong>HOLD</strong>
            </div>

            <div>
              <small>TARGET PRICE</small>
              <strong>S$11.91</strong>
            </div>

            <div>
              <small>INDICATED UPSIDE</small>
              <strong>13.5%</strong>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Skills() {
  const [selectedId, setSelectedId] = useState(
    'corporate-finance'
  );

  return (
    <section className="section skills-section" id="skills">
      <SectionHeading
        label="SKILLS & CAPABILITIES"
        title="What I'm building."
        description="A growing set of finance, analytical, technical and communication skills."
      />

      <div className="skill-globe-layout">
        <div className="skill-globe">
          <SkillGlobe
            skills={skills}
            selectedId={selectedId}
            onSelect={setSelectedId}
          />
        </div>

        <div className="skill-summary">
          <span className="eyebrow">SELECTED SKILL</span>

          <h3>
            {skills.find((item) => item.id === selectedId)?.label}
          </h3>

          <p>
            {skills.find((item) => item.id === selectedId)?.evidence}
          </p>

          <span className="skill-level">
            {skills.find((item) => item.id === selectedId)?.level}
          </span>
        </div>
      </div>

      <div className="skill-tree-wrap">
        <h3 className="subheading">Explore the skill tree</h3>

        <SkillTree
          skills={skills}
          selectedId={selectedId}
          onSelect={setSelectedId}
        />
      </div>
    </section>
  );
}

function Education() {
  return (
    <section className="section education-section" id="education">
      <SectionHeading
        label="ACADEMIC BACKGROUND"
        title="Education & foundations."
        description="The academic experiences that have shaped my approach to learning."
      />

      <div className="education-list">
        {milestones
          .filter((item) => item.type === 'Education')
          .map((item) => (
            <article className="education-card" key={item.title}>
              <span className="education-year">{item.year}</span>

              <div>
                <h3>{item.title}</h3>
                <h4>{item.place}</h4>
                <p>{item.detail}</p>
                <div className="tag-list">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
              </div>
            </article>
          ))}
      </div>

      <div className="coursework">
        <span className="eyebrow">CURRENT BBA COURSEWORK</span>

        <div className="coursework-grid">
          {coursework.map(([name, detail], index) => (
            <article key={name}>
              <span>0{index + 1}</span>
              <h3>{name}</h3>
              <p>{detail}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function PersonalQualities() {
  const [selected, setSelected] = useState('reason');

  return (
    <section className="section qualities-section" id="qualities">
      <SectionHeading
        label="BEYOND THE RESUME"
        title="The person behind the work."
        description="A few qualities that influence how I approach challenges, collaboration and learning."
      />

      <BodyMap selected={selected} onSelect={setSelected} />
    </section>
  );
}

function BeyondFinance() {
  return (
    <section className="section beyond-section" id="interests">
      <SectionHeading
        label="OUTSIDE THE CLASSROOM"
        title="Things that interest me."
        description="Curiosity doesn't stop at finance. These are some of the subjects and worlds I enjoy exploring."
      />

      <div className="interests-grid">
        {interests.map((item, index) => (
          <article className="interest-card" key={item.title}>
            <span className="interest-index">0{index + 1}</span>
            <div className={`interest-visual visual-${index + 1}`}>
              {index === 0 ? '⌘' : index === 1 ? '⚓' : '✧'}
            </div>
            <h3>{item.title}</h3>
            <p>{item.detail}</p>
          </article>
        ))}
      </div>

      <div className="achievements-layout">
        <div>
          <span className="eyebrow">ACADEMIC ACHIEVEMENTS</span>
          <h3>Olympiad participation.</h3>

          {achievements.map((item) => (
            <article className="achievement" key={item.title}>
              <div>
                <strong>{item.title}</strong>
                <small>{item.years}</small>
              </div>
              <p>{item.detail}</p>
            </article>
          ))}
        </div>

        <div>
          <span className="eyebrow">ACTIVITIES</span>
          <h3>Community & teamwork.</h3>

          {activities.map((item) => (
            <article className="activity" key={item.title}>
              <span>✦</span>
              <div>
                <strong>{item.title}</strong>
                <p>{item.detail}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <footer className="contact-section" id="contact">
      <div className="contact-main">
        <span className="eyebrow">LET'S CONNECT</span>

        <h2>
          Have an opportunity
          <br />
          <span>in mind?</span>
        </h2>

        <p>
          I'm always interested in meaningful conversations,
          learning opportunities and professional connections.
        </p>

        <a
          className="primary-button"
          href={`mailto:${profile.email}`}
        >
          Get in touch <Arrow />
        </a>
      </div>

      <div className="contact-details">
        <a href={`mailto:${profile.email}`}>
          <small>EMAIL</small>
          <strong>{profile.email}</strong>
          <Arrow />
        </a>

        <a
          href={profile.linkedin}
          target="_blank"
          rel="noreferrer"
        >
          <small>LINKEDIN</small>
          <strong>Connect professionally</strong>
          <Arrow />
        </a>
      </div>

      <div className="footer-bottom">
        <a className="logo" href="#top">
          TP<span>.</span>
        </a>

        <span>Designed with intention · {profile.displayName}</span>

        <a href="#top">Back to top ↑</a>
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
    <div className="portfolio">
      <Header />

      <main>
        <Hero />
        <Marquee />
        <About />
        <Journey />
        <Experience />
        <Skills />
        <Education />
        <PersonalQualities />
        <BeyondFinance />
      </main>

      <Contact />
    </div>
  );
}
