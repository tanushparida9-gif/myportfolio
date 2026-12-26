import SkillGlobe from './SkillGlobe.jsx';
import { useCallback, useLayoutEffect, useRef, useState } from 'react';
import { qualities, skillGroups, skills } from '../data/portfolio.js';
import { IconChevronDown, IconChevronLeft, IconChevronRight, IconLeaf } from './Icons.jsx';
import './LeafletTree.css';

const skillsById = new Map(skills.map(skill => [skill.id, skill]));
const branches = [
  ...skillGroups.map(group => ({
    name: group.name,
    kind: 'skills',
    items: group.ids.map(id => skillsById.get(id)).filter(Boolean),
  })),
  { name: 'Personal traits', kind: 'traits', items: qualities },
].filter(branch => branch.items.length);

const filters = [
  ['all', 'All', skills.length + qualities.length],
  ['skills', 'Skills', skills.length],
  ['traits', 'Traits', qualities.length],
];

function Evidence({ item }) {
  const description = item.subtitle || item.level;
  return (
    <>
      {description && description !== 'Resume-listed' && (
        <p className="folio-sub">{description}</p>
      )}
      <p className="folio-detail">{item.evidence || item.detail}</p>
    </>
  );
}

export default function LeafletTree({ mode = 'all', onModeChange }) {
  const [selectedId, setSelectedId] = useState('corporate-finance');
  const [collapsed, setCollapsed] = useState(false);
  const chooseNode = useCallback(id => {
    setSelectedId(id);
    setCollapsed(false);
  }, []);
  const selectedRow = useRef(null);
  const revealSelection = useRef(false);
  const visibleBranches = branches.filter(branch => mode === 'all' || branch.kind === mode);
  const items = visibleBranches.flatMap(branch => branch.items);
  const activeIndex = Math.max(0, items.findIndex(item => item.id === selectedId));
  const active = items[activeIndex];
  const currentBranch = visibleBranches.find(branch => branch.items.includes(active));

  // Expanding a branch can move the selected row above the sticky header.
  useLayoutEffect(() => {
    if (revealSelection.current) {
      selectedRow.current?.scrollIntoView({ block: 'nearest', behavior: 'instant' });
      revealSelection.current = false;
    }
  }, [active, collapsed]);

  if (!active) return null;

  function select(item) {
    if (!collapsed && active === item) return;
    revealSelection.current = true;
    setSelectedId(item.id);
    setCollapsed(false);
  }

  function filter(nextMode) {
    onModeChange?.(nextMode);
    setCollapsed(false);
    if (nextMode !== 'all' && nextMode !== currentBranch.kind) {
      setSelectedId(branches.find(branch => branch.kind === nextMode).items[0].id);
    }
  }

  return (
    <div className={`leaflet-spread skill-explorer ${currentBranch.kind}`}>
      <div className="leaflet-bar">
        <div className="leaflet-tabs" role="group" aria-label="Show skills or traits">
          {filters.map(([key, label, count]) => (
            <button
              type="button"
              key={key}
              className={`leaflet-tab${mode === key ? ' is-active' : ''}`}
              aria-pressed={mode === key}
              onClick={() => filter(key)}
              disabled={!count}
            >
              {label} <span className="tabular">{count}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="leaflet-body">
        <div className="tree-canvas">
          <div className="trunk-branches">
            {visibleBranches.map(branch => {
              const open = branch === currentBranch && !collapsed;
              const index = branches.indexOf(branch);
              const listId = `skill-group-${index}`;
              return (
                <div key={branch.name} className={`tree-branch${open ? ' is-active-path' : ''}`}>
                  <button
                    type="button"
                    className="branch-toggle"
                    aria-controls={listId}
                    aria-expanded={open}
                    onClick={() => {
                      if (open) setCollapsed(true);
                      else select(branch === currentBranch ? active : branch.items[0]);
                    }}
                  >
                    <span className="branch-idx tabular" aria-hidden="true">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                    <span className="branch-title">{branch.name}</span>
                    <span className="branch-count tabular">{branch.items.length}</span>
                    <IconChevronDown width={16} height={16} className={`branch-chevron${open ? ' is-open' : ''}`} />
                  </button>
                  <ul id={listId} className="leaf-list" hidden={!open}>
                    {branch.items.map(item => {
                      const selected = active === item;
                      return (
                        <li
                          key={item.id}
                          ref={selected ? selectedRow : null}
                          className={`leaf-row${selected ? ' is-active' : ''}`}
                        >
                          <button
                            type="button"
                            className="leaf-btn"
                            aria-pressed={selected}
                            onClick={() => select(item)}
                          >
                            <span className="leaf-mark" aria-hidden="true" />
                            <span className="leaf-text">{item.label}</span>
                            {selected && <IconChevronRight width={16} height={16} />}
                          </button>
                          {selected && (
                            <div className="inline-evidence">
                              <Evidence item={item} />
                            </div>
                          )}
                        </li>
                      );
                    })}
                  </ul>
                </div>
              );
            })}
          </div>
        </div>

        <aside className="leaflet-folio" aria-label="Selected example">
          <div className="folio-sticky">
            {currentBranch.kind === 'skills' && (
              <SkillGlobe skills={skills} selectedId={active.id}
                onSelect={chooseNode} />
            )}
            <div aria-live="polite" aria-atomic="true">
              <div className="folio-copy" key={active.id}>
                <div className="folio-title-row">
                  <IconLeaf width={18} height={18} />
                  {currentBranch.name}
                </div>
                <h3 className="folio-heading">{active.label}</h3>
                <Evidence item={active} />
              </div>
            </div>
            <div className="folio-footer">
              <span className="folio-count tabular">
                {activeIndex + 1} of {items.length}
              </span>
              <div className="folio-nav">
                {[-1, 1].map(delta => (
                  <button
                    type="button"
                    key={delta}
                    className="folio-nav-btn"
                    onClick={() => select(items[(activeIndex + delta + items.length) % items.length])}
                    aria-label={delta < 0 ? 'Previous example' : 'Next example'}
                  >
                    {delta < 0 ? <IconChevronLeft /> : <IconChevronRight />}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
