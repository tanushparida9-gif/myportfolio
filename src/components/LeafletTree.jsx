import { useMemo, useState } from 'react';
import { qualities, skillGroups, skills } from '../data/portfolio.js';
import {
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconLeaf,
} from './Icons.jsx';

export default function LeafletTree({ mode = 'all', onModeChange }) {
  const [selected, setSelected] = useState({ kind: 'skill', id: 'corporate-finance' });
  const [expandedGroups, setExpandedGroups] = useState(() => ({
    'Finance & research': true,
    'Quantitative foundations': true,
    'Tools & technology': true,
    'Communication & leadership': true,
    traits: true,
  }));

  const skillsById = useMemo(
    () => new Map(skills.map((item) => [item.id, item])),
    [],
  );

  // Ordered flat list for Prev / Next leaf traversal
  const orderedNodes = useMemo(() => {
    const list = [];
    if (mode === 'all' || mode === 'skills') {
      skillGroups.forEach((group) => {
        group.ids.forEach((id) => {
          const item = skillsById.get(id);
          if (item) {
            list.push({
              kind: 'skill',
              id: item.id,
              branch: group.name,
              label: item.label,
              meta: item.level,
              group: item.group,
              detail: item.evidence,
            });
          }
        });
      });
    }
    if (mode === 'all' || mode === 'traits') {
      qualities.forEach((q) => {
        list.push({
          kind: 'trait',
          id: q.id,
          branch: 'Personal traits',
          label: q.label,
          meta: q.subtitle,
          group: 'Core trait',
          detail: q.detail,
        });
      });
    }
    return list;
  }, [mode, skillsById]);

  const activeIndex = Math.max(
    0,
    orderedNodes.findIndex(
      (node) => node.kind === selected.kind && node.id === selected.id,
    ),
  );
  const activeNode = orderedNodes[activeIndex] ?? orderedNodes[0];

  const handleSelectMode = (nextMode) => {
    onModeChange?.(nextMode);
    if (nextMode === 'traits' && selected.kind !== 'trait') {
      setSelected({ kind: 'trait', id: qualities[0].id });
    } else if (nextMode === 'skills' && selected.kind !== 'skill') {
      setSelected({ kind: 'skill', id: 'corporate-finance' });
    }
  };

  const toggleGroup = (key) => {
    setExpandedGroups((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const stepNode = (delta) => {
    if (!orderedNodes.length) return;
    const nextIdx = (activeIndex + delta + orderedNodes.length) % orderedNodes.length;
    const target = orderedNodes[nextIdx];
    setSelected({ kind: target.kind, id: target.id });
    setExpandedGroups((prev) => ({
      ...prev,
      [target.kind === 'trait' ? 'traits' : target.branch]: true,
    }));
  };

  const activeSkillBranch =
    activeNode?.kind === 'skill' ? activeNode.branch : null;

  return (
    <div className="leaflet-spread">
      {/* Top leaflet header bar */}
      <div className="leaflet-bar">
        <div className="leaflet-tabs" role="tablist" aria-label="Filter taxonomy branches">
          {[
            ['all', `Full tree (${skills.length + qualities.length})`],
            ['skills', `Skills (${skills.length})`],
            ['traits', `Traits (${qualities.length})`],
          ].map(([key, label]) => (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={mode === key}
              className={`leaflet-tab${mode === key ? ' is-active' : ''}`}
              onClick={() => handleSelectMode(key)}
            >
              {label}
            </button>
          ))}
        </div>

        <span className="leaflet-meta tabular">
          {skills.length} capabilities · {qualities.length} traits
        </span>
      </div>

      {/* Main folded leaflet: Branch tree (left) + Folio detail (right) */}
      <div className="leaflet-body">
        <div className="tree-canvas" aria-label="Interactive skills and traits taxonomy tree">
          {/* Root stem node */}
          <div className="tree-root">
            <span className="root-glyph" aria-hidden="true">
              <IconLeaf width={15} height={15} />
            </span>
            <span className="root-label">Tanush Parida</span>
            <span className="root-note">Skills &amp; traits index</span>
          </div>

          <div className="tree-trunks">
            {/* SKILLS TRUNK */}
            {(mode === 'all' || mode === 'skills') && (
              <div
                className={`tree-trunk${activeNode?.kind === 'skill' ? ' has-active' : ''}`}
                id="skills-branch"
              >
                <div className="trunk-heading">
                  <span className="trunk-stem-dot" aria-hidden="true" />
                  <h3>Skills &amp; capabilities</h3>
                  <span className="trunk-count tabular">{skills.length}</span>
                </div>

                <div className="trunk-branches">
                  {skillGroups.map((group, groupIndex) => {
                    const isOpen = expandedGroups[group.name] ?? true;
                    const isBranchActive = activeSkillBranch === group.name;
                    return (
                      <section
                        key={group.name}
                        className={`tree-branch${isBranchActive ? ' is-active-path' : ''}`}
                      >
                        <button
                          type="button"
                          className="branch-toggle"
                          aria-expanded={isOpen}
                          onClick={() => toggleGroup(group.name)}
                        >
                          <span className="branch-idx tabular">
                            {String(groupIndex + 1).padStart(2, '0')}
                          </span>
                          <span className="branch-title">{group.name}</span>
                          <span className="branch-count tabular">
                            {group.ids.length}
                          </span>
                          <IconChevronDown
                            width={15}
                            height={15}
                            className={`branch-chevron${isOpen ? ' is-open' : ''}`}
                          />
                        </button>

                        {isOpen && (
                          <ul className="leaf-list">
                            {group.ids.map((id) => {
                              const skill = skillsById.get(id);
                              if (!skill) return null;
                              const isLeafActive =
                                activeNode?.kind === 'skill' &&
                                activeNode?.id === skill.id;
                              return (
                                <li
                                  key={skill.id}
                                  className={`leaf-row${isLeafActive ? ' is-active' : ''}`}
                                >
                                  <button
                                    type="button"
                                    className="leaf-btn"
                                    aria-pressed={isLeafActive}
                                    onClick={() =>
                                      setSelected({ kind: 'skill', id: skill.id })
                                    }
                                  >
                                    <span className="leaf-mark" aria-hidden="true" />
                                    <span className="leaf-text">{skill.label}</span>
                                    <span className="leaf-level-tag">
                                      {skill.group}
                                    </span>
                                  </button>
                                </li>
                              );
                            })}
                          </ul>
                        )}
                      </section>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TRAITS TRUNK */}
            {(mode === 'all' || mode === 'traits') && (
              <div
                className={`tree-trunk${activeNode?.kind === 'trait' ? ' has-active' : ''}`}
                id="traits-branch"
              >
                <div className="trunk-heading">
                  <span className="trunk-stem-dot" aria-hidden="true" />
                  <h3>Personal traits</h3>
                  <span className="trunk-count tabular">{qualities.length}</span>
                </div>

                <div className="trunk-branches">
                  <section
                    className={`tree-branch${activeNode?.kind === 'trait' ? ' is-active-path' : ''}`}
                  >
                    <button
                      type="button"
                      className="branch-toggle"
                      aria-expanded={expandedGroups.traits ?? true}
                      onClick={() => toggleGroup('traits')}
                    >
                      <span className="branch-idx tabular">05</span>
                      <span className="branch-title">Core working qualities</span>
                      <span className="branch-count tabular">
                        {qualities.length}
                      </span>
                      <IconChevronDown
                        width={15}
                        height={15}
                        className={`branch-chevron${expandedGroups.traits ?? true ? ' is-open' : ''}`}
                      />
                    </button>

                    {(expandedGroups.traits ?? true) && (
                      <ul className="leaf-list leaf-list-traits">
                        {qualities.map((trait) => {
                          const isLeafActive =
                            activeNode?.kind === 'trait' &&
                            activeNode?.id === trait.id;
                          return (
                            <li
                              key={trait.id}
                              className={`leaf-row${isLeafActive ? ' is-active' : ''}`}
                            >
                              <button
                                type="button"
                                className="leaf-btn"
                                aria-pressed={isLeafActive}
                                onClick={() =>
                                  setSelected({ kind: 'trait', id: trait.id })
                                }
                              >
                                <span className="leaf-mark" aria-hidden="true" />
                                <span className="leaf-text">{trait.label}</span>
                                <span className="leaf-level-tag">Trait</span>
                              </button>
                            </li>
                          );
                        })}
                      </ul>
                    )}
                  </section>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Folded right folio sheet — detail inspector */}
        <aside className="leaflet-folio" aria-live="polite" aria-atomic="true">
          <div className="folio-sticky">
            <div className="folio-breadcrumb">
              <span>{activeNode?.kind === 'trait' ? 'Traits' : 'Skills'}</span>
              <span aria-hidden="true">/</span>
              <span>{activeNode?.branch}</span>
            </div>

            <div className="folio-title-row">
              <span className="folio-leaf-badge" aria-hidden="true">
                <IconLeaf width={14} height={14} />
              </span>
              <span className="folio-kind">{activeNode?.group}</span>
            </div>

            <h3 className="folio-heading">{activeNode?.label}</h3>
            <p className="folio-sub">{activeNode?.meta}</p>

            <div className="folio-rule" aria-hidden="true" />

            <p className="folio-evidence-label">Context &amp; evidence</p>
            <p className="folio-detail">{activeNode?.detail}</p>

            <div className="folio-footer">
              <span className="folio-count tabular">
                {String(activeIndex + 1).padStart(2, '0')} of{' '}
                {String(orderedNodes.length).padStart(2, '0')}
              </span>
              <div className="folio-nav">
                <button
                  type="button"
                  className="folio-nav-btn"
                  onClick={() => stepNode(-1)}
                  aria-label="Previous item"
                >
                  <IconChevronLeft width={15} height={15} />
                </button>
                <button
                  type="button"
                  className="folio-nav-btn"
                  onClick={() => stepNode(1)}
                  aria-label="Next item"
                >
                  <IconChevronRight width={15} height={15} />
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
