import { forwardRef } from 'react';
import { FaSearch, FaTimes } from 'react-icons/fa';
import { JOB_TYPES } from '../data/jobs';
import { SORTS } from '../lib/jobs';

const Filters = forwardRef(function Filters(
  { query, onQueryChange, type, onTypeChange, savedOnly, onSavedOnlyChange, sort, onSortChange },
  searchRef,
) {
  return (
    <div className="filters" role="search">
      <div className="search-field">
        <FaSearch className="search-icon" aria-hidden="true" />
        <label htmlFor="job-search" className="visually-hidden">Search jobs</label>
        <input
          id="job-search"
          ref={searchRef}
          type="search"
          placeholder="Search title, company, location…"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Escape' && query) {
              e.preventDefault();
              onQueryChange('');
            }
          }}
          autoComplete="off"
        />
        {query ? (
          <button type="button" className="clear-btn" aria-label="Clear search" onClick={() => { onQueryChange(''); searchRef?.current?.focus(); }}>
            <FaTimes aria-hidden="true" />
          </button>
        ) : (
          <kbd className="search-hint" aria-hidden="true">/</kbd>
        )}
      </div>

      <div className="filter-row">
        <div className="chips" role="group" aria-label="Job type">
          {['All', ...JOB_TYPES].map((t) => (
            <button
              key={t}
              type="button"
              className={`chip ${type === t ? 'active' : ''}`}
              aria-pressed={type === t}
              onClick={() => onTypeChange(t)}
            >
              {t}
            </button>
          ))}
          <button
            type="button"
            className={`chip ${savedOnly ? 'active' : ''}`}
            aria-pressed={savedOnly}
            onClick={() => onSavedOnlyChange(!savedOnly)}
          >
            Saved only
          </button>
        </div>

        <label className="sort">
          <span>Sort</span>
          <select value={sort} onChange={(e) => onSortChange(e.target.value)}>
            {Object.entries(SORTS).map(([key, { label }]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </label>
      </div>
    </div>
  );
});

export default Filters;
