import { useState } from 'react';
import { skillGroups } from '../data/portfolio.js';
import { IconArrowUpRight } from './Icons.jsx';

export default function SkillTree({ skills, selectedId, onSelect }) {
  const [activeGroup, setActiveGroup] = useState('All');
  const byId = new Map(skills.map((skill) => [skill.id, skill]));

  const visibleGroups =
    activeGroup === 'All'
      ? skillGroups
      : skillGroups.filter((group) => group.shortName === activeGroup);

  return (
    <div className="skill-directory">
      <div className="skill-filters" role="tablist" aria-label="Filter skills by category">
        {['All', ...skillGroups.map((g) => g.shortName)].map((filter) => (
          <button
            type="button"
            role="tab"
            key={filter}
            aria-selected={activeGroup === filter}
            className={`filter-pill${activeGroup === filter ? ' is-active' : ''}`}
            onClick={() => setActiveGroup(filter)}
          >
            {filter}
          </button>
        ))}
      </div>

      <div
        className={`skill-tree${activeGroup !== 'All' ? ' is-single' : ''}`}
        aria-label="Interactive skill directory"
      >
        {visibleGroups.map((group) => {
          const groupIndex = skillGroups.findIndex((g) => g.name === group.name);
          return (
            <section className="skill-branch" key={group.name}>
              <div className="branch-heading">
                <span className="branch-number">
                  {String(groupIndex + 1).padStart(2, '0')}
                </span>
                <h3>{group.name}</h3>
                <span className="branch-count">{group.ids.length}</span>
              </div>
              <div className="branch-items">
                {group.ids.map((id) => {
                  const skill = byId.get(id);
                  if (!skill) return null;
                  const isSelected = selectedId === id;
                  return (
                    <button
                      type="button"
                      className={`skill-node${isSelected ? ' is-selected' : ''}`}
                      key={id}
                      onClick={() => onSelect(id)}
                      aria-pressed={isSelected}
                    >
                      <span className="node-pin" aria-hidden="true" />
                      <span className="node-copy">
                        <span className="node-label">{skill.label}</span>
                        <span className="node-level">{skill.level}</span>
                      </span>
                      <IconArrowUpRight className="node-arrow" width={15} height={15} />
                    </button>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
    </div>
  );
}
