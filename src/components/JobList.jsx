// JobList Component
// Day 10 Final Project - Sreejith Sreekumar

import JobCard from './JobCard';

function JobList({ jobs }) {
  if (jobs.length === 0) {
    return (
      <div className="no-results">
        <div className="no-results-icon">😕</div>
        <h3>No Jobs Found</h3>
        <p>Try adjusting your search or filters</p>
      </div>
    );
  }

  return (
    <div className="job-list">
      <p className="results-count">
        {jobs.length} {jobs.length === 1 ? 'job' : 'jobs'} found
      </p>
      <div className="jobs-grid">
        {jobs.map(job => (
          <JobCard key={job.id} job={job} />
        ))}
      </div>
    </div>
  );
}

export default JobList;
