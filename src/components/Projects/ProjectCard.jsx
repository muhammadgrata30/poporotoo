import './ProjectCard.css';

export default function ProjectCard({ project, index }) {
  const handleClick = () => {
    window.open(project.github, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className="project-card"
      onClick={handleClick}
      data-cursor-link
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && handleClick()}
    >
      <div className="card-img-wrap">
        <img
          src={project.image}
          alt={project.name}
          className="card-img"
          loading="lazy"
        />
        <div className="card-overlay" />
        <div className="card-hover-content">
          <span className="card-cta">View on GitHub ↗</span>
        </div>
      </div>

      <div className="card-meta">
        <div className="card-meta-left">
          <span className="card-index">
            {String(index + 1).padStart(2, '0')}
          </span>
          <h3 className="card-name">{project.name}</h3>
        </div>
        <div className="card-meta-right">
          <span className={`card-status ${project.status === 'in-progress' ? 'in-progress' : 'completed'}`}>
            {project.status === 'in-progress' ? 'In Progress' : 'Completed'}
          </span>
          <span className="card-year">{project.year}</span>
        </div>
      </div>
    </div>
  );
}
