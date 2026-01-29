import ProjectCard from "./ProjectCard";

export default function Projects() {
  return (
    <section className="projects">
      <h2>Projects</h2>
      <div className="project-grid">
        <ProjectCard
          title="Portfolio Website"
          description="A personal portfolio built with React."
        />
        <ProjectCard
          title="Todo App"
          description="A simple todo app with React hooks."
        />
        <ProjectCard
          title="Landing Page"
          description="A responsive landing page design."
        />
      </div>
    </section>
  );
}
