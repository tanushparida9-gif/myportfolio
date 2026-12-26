import { skillGroups } from '../data/portfolio.js';

export default function SkillTree({ skills, selectedId, onSelect }) {
  const byId = new Map(skills.map((skill) => [skill.id, skill]));
  const selected = byId.get(selectedId);

  return (
    <div className="skill-system">
      <div className="skill-tree" aria-label="Interactive skill tree">
        {skillGroups.map((group, groupIndex) => (
          <section className="skill-branch" key={group.name}>
            <div className="branch-heading">
              <span className="branch-number">0{groupIndex + 1}</span>
              <h3>{group.name}</h3>
            </div>
            <div className="branch-items">
              {group.ids.map((id, index) => {
                const skill = byId.get(id);
                if (!skill) return null;
                return (
                  <button
                    type="button"
                    className={`skill-node${selectedId === id ? ' is-selected' : ''}`}
                    key={id}
                    onClick={() => onSelect(id)}
                    style={{ '--node-delay': `${index * 35}ms` }}
                    aria-pressed={selectedId === id}
                  >
                    <span className="node-pin" aria-hidden="true" />
                    <span className="node-copy">
                      <span className="node-label">{skill.label}</span>
                      <span className="node-level">{skill.level}</span>
                    </span>
                    <span className="node-arrow" aria-hidden="true">↗</span>
                  </button>
                );
              })}
            </div>
          </section>
        ))}
      </div>
      <aside className="skill-detail" aria-live="polite" aria-atomic="true">
        <span className="eyebrow">Selected record</span>
        <h3>{selected?.label}</h3>
        <p className="skill-detail-level">{selected?.level}</p>
        <p>{selected?.evidence}</p>
        <span className="detail-group">{selected?.group}</span>
      </aside>
    </div>
  );
}
