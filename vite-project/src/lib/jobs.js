export function formatPosted(days) {
  if (!Number.isFinite(days) || days < 0) return '';
  if (days === 0) return 'Today';
  if (days === 1) return '1 day ago';
  return `${days} days ago`;
}

const normalize = (value) => String(value ?? '').toLowerCase().trim();

/**
 * Filter jobs by free-text query (title, company, location, tags), job type and
 * saved state. Pure so it can be unit-tested.
 */
export function filterJobs(list, { query = '', type = 'All', savedOnly = false } = {}, savedIds = new Set()) {
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  return list.filter((job) => {
    if (type !== 'All' && job.type !== type) return false;
    if (savedOnly && !savedIds.has(job.id)) return false;
    if (terms.length === 0) return true;
    const haystack = normalize([job.title, job.company, job.location, job.type, ...job.tags].join(' '));
    return terms.every((term) => haystack.includes(term));
  });
}

// Salary strings look like "$120/hr" or "$150-220k". Normalise to a yearly
// lower bound so they can be compared (hourly assumes 2,080 h/year).
export function salaryValue(salary) {
  const match = /\$(\d+(?:\.\d+)?)/.exec(salary ?? '');
  if (!match) return 0;
  const amount = Number(match[1]);
  if (/\/hr/i.test(salary)) return amount * 2080;
  if (/k\b/i.test(salary)) return amount * 1000;
  return amount;
}

export const SORTS = {
  newest: { label: 'Newest', compare: (a, b) => a.postedDaysAgo - b.postedDaysAgo },
  salary: { label: 'Highest pay', compare: (a, b) => salaryValue(b.salary) - salaryValue(a.salary) },
  company: { label: 'Company A–Z', compare: (a, b) => a.company.localeCompare(b.company) },
};

export function sortJobs(list, sortKey = 'newest') {
  const sort = SORTS[sortKey] ?? SORTS.newest;
  return [...list].sort(sort.compare);
}
