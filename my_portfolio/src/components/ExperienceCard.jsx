function ExperienceCard({ role, duration, description, tech }) {
  return (
    <div className="experience-card">
      <h3>{role}</h3>
      <p className="duration">{duration}</p>
      <p>{description}</p>

      <div className="tech-stack">
        {tech.map((item, index) => (
          <span key={index}>{item}</span>
        ))}
      </div>
    </div>
  );
}

export default ExperienceCard;
