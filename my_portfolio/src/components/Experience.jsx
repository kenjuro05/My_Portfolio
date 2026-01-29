import ExperienceCard from "./ExperienceCard";

function Experience() {
  const experiences = [
    {
      role: "Software Developer – Alliance",
      duration: "August 2023 – Present",
      description:
        "Currently working as a software developer, contributing to ongoing projects and collaborating with teams to build and maintain applications.",
      tech: ["React", "JavaScript", "Team Collaboration", "OutSystems (Low Code)", ".Net (API Integration)"]
    },
    {
      role: "Freelance Web Developer",
      duration: "6 Months",
      description:
        "Built and maintained an ERP-style web application for a freelance client, handling both frontend and backend development.",
      tech: ["PHP", "MySQL", "AJAX"]
    }
  ];

  return (
    <section className="experience">
      <h2>Experience</h2>

      <div className="experience-grid">
        {experiences.map((exp, index) => (
          <ExperienceCard
            key={index}
            role={exp.role}
            duration={exp.duration}
            description={exp.description}
            tech={exp.tech}
          />
        ))}
      </div>
    </section>
  );
}

export default Experience;
