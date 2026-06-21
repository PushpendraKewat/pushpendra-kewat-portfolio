function Projects() {
  const projects = [
    {
      title: "BinaryLab",
      description:
        "Binary ↔ Decimal Converter with manual conversion algorithms, conversion history, and step-by-step explanations.",
      tech: "React, JavaScript, Vite, CSS",
      demo: "https://binarylab-xi.vercel.app",
      github: "https://github.com/PushpendraKewat/binarylab",
    },
    {
      title: "Weather Forecast App",
      description:
        "Weather application with API integration and Firebase authentication.",
        demo : "https://pushpendrakewat.github.io/weather1/",
      tech: "HTML, CSS, JavaScript, Firebase",
    },
    
    {
      title: "Shortest Path Finder",
      description:
        "Visualization tool for Dijkstra, BFS, DFS, Bellman-Ford and A* algorithms.",
      tech: "React, JavaScript, Algorithms",
    },
  ];

  return (
    <section id="projects">
      <h2>Projects</h2>

      <div className="projects-grid">
        {projects.map((project) => (
          <div key={project.title} className="project-card">
            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <p>
              <strong>Tech:</strong> {project.tech}
            </p>

            {project.demo && (
              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
              >
                Live Demo
              </a>
            )}

            {project.github && (
              <>
                {" | "}
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
              </>
            )}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;