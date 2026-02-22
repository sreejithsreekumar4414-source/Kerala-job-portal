// JobCard Component
// Day 10 Final Project - Sreejith Sreekumar

function JobCard({ job }) {
  const handleApply = () => {
    alert(`Applying for ${job.title} at ${job.company}!\n\nThis is a demo. In a real app, this would open an application form.`);
  };

  return (
    <div className="job-card">
      <div className="job-header">
        <h3 className="job-title">{job.title}</h3>
        <span className="job-type-badge">{job.type}</span>
      </div>

      <p className="company-name">🏢 {job.company}</p>

      <div className="job-details">
        <p className="detail-item">📍 {job.location}</p>
        <p className="detail-item">💼 {job.experience}</p>
        <p className="detail-item">💰 {job.salary}</p>
      </div>

      <p className="job-description">{job.description}</p>

      <button onClick={handleApply} className="apply-btn">
        Apply Now
      </button>
    </div>
  );
}

export default JobCard;
