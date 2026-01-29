export default function ProjectCard({ title, description }) {
  return (
    <div className="card">
      <h3>{title}</h3>
      <p>{description}</p>
      <div className="card-buttons">
        <button>Live</button>
        <button>Code</button>
      </div>
    </div>
  );
}
