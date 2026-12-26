import { qualities } from '../data/portfolio.js';

export default function BodyMap({ selected, onSelect }) {
  const active = qualities.find((item) => item.id === selected) ?? qualities[0];
  const leftQualities = qualities.filter((q) => q.side === 'left');
  const rightQualities = qualities.filter((q) => q.side === 'right');

  return (
    <div className="qualities-layout">
      <div className="body-map-card" aria-label="Interactive map of personal qualities">
        <div className="body-map-side left">
          {leftQualities.map((q) => {
            const isActive = active.id === q.id;
            return (
              <button
                key={q.id}
                type="button"
                className={`quality-pin${isActive ? ' is-active' : ''}`}
                style={{ top: `${q.topPercent}%` }}
                onClick={() => onSelect(q.id)}
                aria-pressed={isActive}
              >
                <span className="pin-dot" aria-hidden="true" />
                <span>{q.label}</span>
              </button>
            );
          })}
        </div>

        <div className="body-map-center">
          <svg
            className="body-silhouette"
            viewBox="0 0 240 380"
            role="img"
            aria-label="Abstract geometric silhouette linked to six personal qualities"
          >
            <defs>
              <linearGradient id="navyFigure" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#1E3A5F" />
                <stop offset="100%" stopColor="#13294B" />
              </linearGradient>
            </defs>

            {/* Subtle architectural grid axis */}
            <line
              x1="120"
              y1="14"
              x2="120"
              y2="366"
              stroke="#CBD5E1"
              strokeWidth="1"
              strokeDasharray="3 5"
            />
            <circle cx="120" cy="190" r="106" fill="none" stroke="#E2E8F0" strokeWidth="1" />

            {/* Stylized silhouette figure */}
            <circle cx="120" cy="54" r="24" fill="url(#navyFigure)" />
            <path
              d="M93 90 Q120 78 147 90 L166 136 L152 194 L147 262 L156 352 L130 352 L120 272 L110 352 L84 352 L93 262 L88 194 L74 136 Z"
              fill="url(#navyFigure)"
            />
            <path
              d="M80 110 L52 184 L64 192 L92 140 M160 110 L188 184 L176 192 L148 140"
              fill="none"
              stroke="#1E3A5F"
              strokeWidth="15"
              strokeLinecap="round"
            />
            {/* Tailored collar/tie accent echoing Tanush's finance profile */}
            <path
              d="M106 86 L120 118 L134 86"
              fill="none"
              stroke="#93C5FD"
              strokeOpacity="0.45"
              strokeWidth="1.5"
            />
            <line
              x1="120"
              y1="118"
              x2="120"
              y2="195"
              stroke="#60A5FA"
              strokeOpacity="0.3"
              strokeWidth="1.5"
            />

            {/* Leader lines & anchor dots connecting outer pins to figure without covering face */}
            <g className="leader-lines">
              {qualities.map((q) => {
                const ax = (q.anchorX / 100) * 240;
                const ay = (q.anchorY / 100) * 380;
                const edgeX = q.side === 'left' ? 4 : 236;
                const edgeY = (q.topPercent / 100) * 380 + 14;
                const isActive = active.id === q.id;
                return (
                  <g key={q.id}>
                    <path
                      d={`M ${edgeX} ${edgeY} L ${ax} ${ay}`}
                      stroke={isActive ? '#1D4B8F' : '#94A3B8'}
                      strokeWidth={isActive ? 1.8 : 1}
                      strokeDasharray={isActive ? undefined : '3 3'}
                      fill="none"
                    />
                    <circle
                      cx={ax}
                      cy={ay}
                      r={isActive ? 6 : 4}
                      fill={isActive ? '#3B82F6' : '#CBD5E1'}
                      stroke="#FFFFFF"
                      strokeWidth="2"
                    />
                  </g>
                );
              })}
            </g>
          </svg>
        </div>

        <div className="body-map-side right">
          {rightQualities.map((q) => {
            const isActive = active.id === q.id;
            return (
              <button
                key={q.id}
                type="button"
                className={`quality-pin${isActive ? ' is-active' : ''}`}
                style={{ top: `${q.topPercent}%` }}
                onClick={() => onSelect(q.id)}
                aria-pressed={isActive}
              >
                <span>{q.label}</span>
                <span className="pin-dot" aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </div>

      <div className="quality-panel" aria-live="polite" aria-atomic="true">
        <div className="quality-panel-header">
          <span className="eyebrow">Selected Quality</span>
          <span className="quality-index">
            {String(qualities.findIndex((q) => q.id === active.id) + 1).padStart(2, '0')} / 0
            {qualities.length}
          </span>
        </div>
        <h3>{active.label}</h3>
        <p className="quality-subtitle">{active.subtitle}</p>
        <p className="quality-detail">{active.detail}</p>

        <div className="quality-selector" role="group" aria-label="Select a personal quality">
          {qualities.map((quality) => {
            const isActive = active.id === quality.id;
            return (
              <button
                type="button"
                key={quality.id}
                className={isActive ? 'is-active' : ''}
                onClick={() => onSelect(quality.id)}
                aria-pressed={isActive}
              >
                <span className="selector-dot" aria-hidden="true" />
                {quality.label}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
