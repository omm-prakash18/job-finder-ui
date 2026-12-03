import { describe, it, expect, vi } from 'vitest';
import { render, screen, within, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App';
import { jobs } from './data/jobs';

const loadOk = () => Promise.resolve(jobs);

async function renderApp(loadJobs = loadOk) {
  const user = userEvent.setup();
  render(<App loadJobs={loadJobs} />);
  await screen.findByRole('list', { name: 'Job listings' });
  return user;
}

const cards = () => within(screen.getByRole('list', { name: 'Job listings' })).getAllByRole('article');

describe('App', () => {
  it('shows a loading state, then every job', async () => {
    render(<App loadJobs={loadOk} />);
    expect(screen.getByText('Loading jobs…')).toBeInTheDocument();
    await screen.findByRole('list', { name: 'Job listings' });
    expect(cards()).toHaveLength(jobs.length);
    expect(screen.getByRole('status')).toHaveTextContent(`${jobs.length} of ${jobs.length} jobs`);
  });

  // Regression: the Save button used to be static and did nothing on click.
  it('toggles saved state, updates the header count and persists it', async () => {
    const user = await renderApp();
    const savedBtn = screen.getByRole('button', { name: /Saved jobs \(3\)/ });
    const save = screen.getByRole('button', { name: 'Save Senior UI/UX Designer at Amazon' });
    expect(save).toHaveAttribute('aria-pressed', 'false');

    await user.click(save);

    expect(screen.getByRole('button', { name: 'Unsave Senior UI/UX Designer at Amazon' })).toHaveAttribute('aria-pressed', 'true');
    expect(savedBtn).toHaveAccessibleName('Saved jobs (4)');
    expect(JSON.parse(localStorage.getItem('jobfinder:saved'))).toContain('amazon-senior-uiux');
  });

  it('restores saved jobs from localStorage', async () => {
    localStorage.setItem('jobfinder:saved', JSON.stringify(['dribbble-motion']));
    const user = await renderApp();
    await user.click(screen.getByRole('button', { name: 'Saved only' }));
    expect(cards()).toHaveLength(1);
    expect(screen.getByRole('heading', { name: 'Senior Motion Designer' })).toBeInTheDocument();
  });

  it('survives corrupt localStorage data', async () => {
    localStorage.setItem('jobfinder:saved', '{not json');
    await renderApp();
    expect(screen.getByRole('button', { name: /Saved jobs \(3\)/ })).toBeInTheDocument();
  });

  it('filters by search text and shows an empty state that can be cleared', async () => {
    const user = await renderApp();
    const search = screen.getByRole('searchbox', { name: 'Search jobs' });

    await user.type(search, 'motion');
    expect(cards()).toHaveLength(1);
    expect(screen.getByRole('status')).toHaveTextContent(`1 of ${jobs.length} jobs`);

    await user.clear(search);
    await user.type(search, 'zzz-nothing');
    expect(screen.getByText('No jobs match your filters')).toBeInTheDocument();

    await user.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(cards()).toHaveLength(jobs.length);
    expect(search).toHaveValue('');
  });

  it('clears the search with Escape and the clear button', async () => {
    const user = await renderApp();
    const search = screen.getByRole('searchbox', { name: 'Search jobs' });
    await user.type(search, 'apple{Escape}');
    expect(search).toHaveValue('');
    await user.type(search, 'apple');
    await user.click(screen.getByRole('button', { name: 'Clear search' }));
    expect(search).toHaveValue('');
    expect(search).toHaveFocus();
  });

  it('filters by job type chip', async () => {
    const user = await renderApp();
    await user.click(screen.getByRole('button', { name: 'Full-Time' }));
    expect(screen.getByRole('button', { name: 'Full-Time' })).toHaveAttribute('aria-pressed', 'true');
    expect(cards()).toHaveLength(jobs.filter((j) => j.type === 'Full-Time').length);
  });

  it('sorts by company', async () => {
    const user = await renderApp();
    await user.selectOptions(screen.getByRole('combobox', { name: 'Sort' }), 'company');
    const companies = cards().map((c) => within(c).getByText(/^(Airbnb|Amazon|Apple|Dribbble|Figma|Google)$/).textContent);
    expect(companies).toEqual([...companies].sort());
  });

  it('shows an empty saved state when nothing is saved', async () => {
    localStorage.setItem('jobfinder:saved', '[]');
    const user = await renderApp();
    await user.click(screen.getByRole('button', { name: /Saved jobs \(0\)/ }));
    expect(screen.getByText('No saved jobs yet')).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'Saved jobs' })).toBeInTheDocument();
  });

  // Regression: "Apply now" was a no-op.
  it('applies to a job, disables the button and shows a toast', async () => {
    const user = await renderApp();
    await user.click(screen.getByRole('button', { name: 'Apply to UX Designer at Figma' }));
    const applied = screen.getByRole('button', { name: 'Applied to UX Designer at Figma' });
    expect(applied).toBeDisabled();
    expect(screen.getByText('Application sent to Figma for UX Designer.')).toBeInTheDocument();
    await user.click(screen.getByRole('button', { name: 'Dismiss notification' }));
    expect(screen.queryByText('Application sent to Figma for UX Designer.')).not.toBeInTheDocument();
  });

  it('shows an error state and retries', async () => {
    const loadJobs = vi.fn().mockRejectedValueOnce(new Error('offline')).mockResolvedValueOnce(jobs);
    const user = userEvent.setup();
    render(<App loadJobs={loadJobs} />);
    expect(await screen.findByRole('alert')).toHaveTextContent("Couldn't load jobs");
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    await screen.findByRole('list', { name: 'Job listings' });
    expect(loadJobs).toHaveBeenCalledTimes(2);
  });

  it('toggles dark mode and remembers it', async () => {
    const user = await renderApp();
    await user.click(screen.getByRole('button', { name: 'Switch to dark mode' }));
    expect(document.documentElement.dataset.theme).toBe('dark');
    expect(JSON.parse(localStorage.getItem('jobfinder:theme'))).toBe('dark');
    expect(screen.getByRole('button', { name: 'Switch to light mode' })).toBeInTheDocument();
  });

  it('focuses search when "/" is pressed', async () => {
    const user = await renderApp();
    await user.keyboard('/');
    await waitFor(() => expect(screen.getByRole('searchbox')).toHaveFocus());
  });

  // Regression: header links pointed at #jobs / #companies anchors that did not exist.
  it('every in-page link points at an element that exists', async () => {
    await renderApp();
    for (const link of document.querySelectorAll('a[href^="#"]')) {
      const id = link.getAttribute('href').slice(1);
      expect(document.getElementById(id), `#${id}`).not.toBeNull();
    }
  });
});
