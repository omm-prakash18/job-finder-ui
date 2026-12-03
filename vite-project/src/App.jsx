import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { FaExclamationTriangle, FaSearch } from 'react-icons/fa';
import Header from './Header';
import Filters from './components/Filters';
import JobCard, { JobCardSkeleton } from './components/JobCard';
import { fetchJobs, jobs as allJobs } from './data/jobs';
import { filterJobs, sortJobs } from './lib/jobs';
import { useSavedJobs } from './hooks/useSavedJobs';
import { useTheme } from './hooks/useTheme';
import './App.css';

const DEFAULT_SAVED = allJobs.filter((j) => j.savedByDefault).map((j) => j.id);

const App = ({ loadJobs = fetchJobs }) => {
  const [status, setStatus] = useState('loading');
  const [jobs, setJobs] = useState([]);
  const [attempt, setAttempt] = useState(0);
  const [query, setQuery] = useState('');
  const [type, setType] = useState('All');
  const [savedOnly, setSavedOnly] = useState(false);
  const [sort, setSort] = useState('newest');
  const [appliedIds, setAppliedIds] = useState(() => new Set());
  const [toast, setToast] = useState(null);
  const searchRef = useRef(null);
  const { savedIds, toggleSaved } = useSavedJobs(DEFAULT_SAVED);
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    let cancelled = false;
    Promise.resolve()
      .then(() => loadJobs())
      .then((data) => {
        if (cancelled) return;
        setJobs(Array.isArray(data) ? data : []);
        setStatus('ready');
      })
      .catch(() => {
        if (!cancelled) setStatus('error');
      });
    return () => {
      cancelled = true;
    };
  }, [loadJobs, attempt]);

  const retry = () => {
    setStatus('loading');
    setAttempt((n) => n + 1);
  };

  // "/" focuses search from anywhere (except while typing in a field).
  useEffect(() => {
    const onKey = (e) => {
      const tag = e.target?.tagName;
      if (e.key === '/' && !e.metaKey && !e.ctrlKey && tag !== 'INPUT' && tag !== 'TEXTAREA' && tag !== 'SELECT') {
        e.preventDefault();
        searchRef.current?.focus();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const id = setTimeout(() => setToast(null), 3500);
    return () => clearTimeout(id);
  }, [toast]);

  const visibleJobs = useMemo(
    () => sortJobs(filterJobs(jobs, { query, type, savedOnly }, savedIds), sort),
    [jobs, query, type, savedOnly, savedIds, sort],
  );

  const handleApply = useCallback((job) => {
    setAppliedIds((prev) => new Set(prev).add(job.id));
    setToast({ id: Date.now(), message: `Application sent to ${job.company} for ${job.title}.` });
  }, []);

  const clearFilters = () => {
    setQuery('');
    setType('All');
    setSavedOnly(false);
  };

  const hasFilters = query !== '' || type !== 'All' || savedOnly;

  return (
    <>
      <a href="#jobs" className="skip-link">Skip to job listings</a>
      <Header
        savedCount={savedIds.size}
        savedOnly={savedOnly}
        onShowSaved={() => setSavedOnly((v) => !v)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onLogin={() => setToast({ id: Date.now(), message: 'Sign-in is not available in this demo yet.' })}
      />
      <main className="app-container">
        <section className="hero" aria-labelledby="hero-title">
          <h1 id="hero-title">Find your next design role</h1>
          <p className="hero-sub">Browse hand-picked openings from top product teams. Save the ones you like and apply in one click.</p>
          <Filters
            ref={searchRef}
            query={query}
            onQueryChange={setQuery}
            type={type}
            onTypeChange={setType}
            savedOnly={savedOnly}
            onSavedOnlyChange={setSavedOnly}
            sort={sort}
            onSortChange={setSort}
          />
        </section>

        <section id="jobs" className="results" aria-labelledby="results-title" tabIndex={-1}>
          <div className="results-bar">
            <h2 id="results-title" className="results-title">
              {savedOnly ? 'Saved jobs' : 'Recommended jobs'}
            </h2>
            <p className="results-count" role="status" aria-live="polite">
              {status === 'ready' && `${visibleJobs.length} of ${jobs.length} jobs`}
              {status === 'loading' && 'Loading jobs…'}
            </p>
          </div>

          {status === 'loading' && (
            <div className="jobs-grid" aria-busy="true">
              {Array.from({ length: 6 }, (_, i) => <JobCardSkeleton key={i} />)}
            </div>
          )}

          {status === 'error' && (
            <div className="state-panel" role="alert">
              <FaExclamationTriangle className="state-icon error" aria-hidden="true" />
              <h3>Couldn&apos;t load jobs</h3>
              <p>Check your connection and try again.</p>
              <button type="button" className="primary-btn" onClick={retry}>Try again</button>
            </div>
          )}

          {status === 'ready' && visibleJobs.length === 0 && (
            <div className="state-panel">
              <FaSearch className="state-icon" aria-hidden="true" />
              <h3>{savedOnly && savedIds.size === 0 ? 'No saved jobs yet' : 'No jobs match your filters'}</h3>
              <p>
                {savedOnly && savedIds.size === 0
                  ? 'Tap “Save” on any job to keep it here.'
                  : 'Try a different keyword or clear the filters.'}
              </p>
              {hasFilters && (
                <button type="button" className="primary-btn" onClick={clearFilters}>Clear filters</button>
              )}
            </div>
          )}

          {status === 'ready' && visibleJobs.length > 0 && (
            <ul className="jobs-grid" aria-label="Job listings">
              {visibleJobs.map((job) => (
                <li key={job.id}>
                  <JobCard
                    job={job}
                    saved={savedIds.has(job.id)}
                    applied={appliedIds.has(job.id)}
                    onToggleSave={toggleSaved}
                    onApply={handleApply}
                  />
                </li>
              ))}
            </ul>
          )}
        </section>
      </main>

      <div className="toast-region" aria-live="polite">
        {toast && (
          <div className="toast" key={toast.id}>
            <span>{toast.message}</span>
            <button type="button" className="toast-close" aria-label="Dismiss notification" onClick={() => setToast(null)}>×</button>
          </div>
        )}
      </div>
    </>
  );
};

export default App;
