const qualities = [
  { id: 'reason', label: 'Reason', subtitle: 'Quantitative & analytical thinking', detail: 'A science foundation in mathematics and sciences, paired with quantitative and analytical work in finance research.', x: 50, y: 21 },
  { id: 'voice', label: 'Voice', subtitle: 'Communication & speaking', detail: 'Business communication coursework, executive presentations, and active membership in the Ignited Minds debate club.', x: 70, y: 42 },
  { id: 'craft', label: 'Craft', subtitle: 'Tools & technical making', detail: 'Excel, Word and PowerPoint; Python scripting; plus a 3D design and digital fabrication internship using AutoCAD and Blender.', x: 28, y: 56 },
  { id: 'team', label: 'Team', subtitle: 'Leadership & collaboration', detail: 'Chairman’s Club membership, team coordination coursework, internship collaboration, and school event volunteering.', x: 71, y: 69 },
  { id: 'drive', label: 'Drive', subtitle: 'Adaptability & initiative', detail: 'Experience across science, business studies, finance research, accounting, digital fabrication, debate, and event operations.', x: 50, y: 88 },
];

export default function BodyMap({ selected, onSelect }) {
  const active = qualities.find((item) => item.id === selected) ?? qualities[0];
  return (
    <div className="body-map-layout">
      <div className="body-map-figure" aria-label="Interactive map of personal qualities">
        <svg className="body-silhouette" viewBox="0 0 200 380" role="img" aria-label="Abstract human silhouette with five quality markers">
          <defs>
            <linearGradient id="figureTint" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#74684e" stopOpacity=".72" />
              <stop offset="1" stopColor="#2a2823" stopOpacity=".92" />
            </linearGradient>
          </defs>
          <circle cx="100" cy="46" r="27" fill="url(#figureTint)" stroke="#9a8250" strokeOpacity=".6" />
          <path d="M73 83 Q100 68 127 83 L146 128 L133 190 L128 258 L139 353 L110 353 L100 271 L90 353 L61 353 L72 258 L67 190 L54 128 Z" fill="url(#figureTint)" stroke="#9a8250" strokeOpacity=".58" strokeWidth="1.4" />
          <path d="M59 104 L29 182 L42 193 L75 137 M141 104 L171 182 L158 193 L125 137" fill="none" stroke="#7d704f" strokeWidth="17" strokeLinecap="round" />
          <path d="M81 96 L100 117 L119 96 M100 117 L100 246" fill="none" stroke="#d6c58d" strokeOpacity=".25" strokeWidth="1.2" />
          <path d="M79 201 Q100 186 121 201 M74 250 Q100 265 126 250" fill="none" stroke="#d6c58d" strokeOpacity=".22" strokeWidth="1" />
        </svg>
        {qualities.map((quality) => (
          <button
            className={`body-marker${active.id === quality.id ? ' is-active' : ''}`}
            key={quality.id}
            type="button"
            style={{ left: `${quality.x}%`, top: `${quality.y}%` }}
            onClick={() => onSelect(quality.id)}
            aria-pressed={active.id === quality.id}
            aria-label={`${quality.label}: ${quality.subtitle}`}
          ><span>{quality.label}</span></button>
        ))}
      </div>
      <div className="quality-panel" aria-live="polite" aria-atomic="true">
        <span className="eyebrow">A field guide to strengths</span>
        <h3>{active.subtitle}</h3>
        <p>{active.detail}</p>
        <div className="quality-selector" aria-label="Select a quality">
          {qualities.map((quality) => (
            <button type="button" key={quality.id} className={active.id === quality.id ? 'is-active' : ''} onClick={() => onSelect(quality.id)} aria-pressed={active.id === quality.id}>
              <span className="selector-mark" />{quality.label}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
