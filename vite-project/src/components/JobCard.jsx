import { FaBookmark, FaRegBookmark, FaCheck, FaMapMarkerAlt } from 'react-icons/fa';
import CompanyLogo from './CompanyLogo';
import { formatPosted } from '../lib/jobs';

export default function JobCard({ job, saved, applied, onToggleSave, onApply }) {
  const titleId = `job-title-${job.id}`;
  return (
    <article className="job-card" aria-labelledby={titleId}>
      <div className="job-card-header">
        <CompanyLogo logo={job.logo} company={job.company} />
        <button
          type="button"
          className={`save-btn ${saved ? 'saved' : ''}`}
          aria-pressed={saved}
          aria-label={`${saved ? 'Unsave' : 'Save'} ${job.title} at ${job.company}`}
          onClick={() => onToggleSave(job.id)}
        >
          <span aria-hidden="true">{saved ? 'Saved' : 'Save'}</span>
          {saved ? <FaBookmark aria-hidden="true" /> : <FaRegBookmark aria-hidden="true" />}
        </button>
      </div>

      <div className="job-company-info">
        <span className="company-name">{job.company}</span>
        <span className="days-ago">{formatPosted(job.postedDaysAgo)}</span>
      </div>

      <h3 className="job-title" id={titleId}>{job.title}</h3>

      <ul className="job-tags" aria-label="Job details">
        <li className="tag tag-type">{job.type}</li>
        {job.tags.map((tag) => (
          <li key={tag} className="tag">{tag}</li>
        ))}
      </ul>

      <div className="job-card-footer">
        <div className="job-salary-location">
          <div className="salary">{job.salary}</div>
          <div className="location">
            <FaMapMarkerAlt aria-hidden="true" /> {job.location}
          </div>
        </div>
        <button
          type="button"
          className={`apply-btn ${applied ? 'applied' : ''}`}
          disabled={applied}
          aria-label={applied ? `Applied to ${job.title} at ${job.company}` : `Apply to ${job.title} at ${job.company}`}
          onClick={() => onApply(job)}
        >
          {applied ? (
            <>
              <FaCheck aria-hidden="true" /> Applied
            </>
          ) : (
            'Apply now'
          )}
        </button>
      </div>
    </article>
  );
}

export function JobCardSkeleton() {
  return (
    <div className="job-card skeleton" aria-hidden="true">
      <div className="job-card-header">
        <div className="sk sk-circle" />
        <div className="sk sk-pill" />
      </div>
      <div className="sk sk-line short" />
      <div className="sk sk-line" />
      <div className="sk sk-line medium" />
      <div className="sk sk-footer" />
    </div>
  );
}
