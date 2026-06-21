function Skills() {
  const skills = [
    "C",
    "C++",
    "JavaScript",
    "Python",
    "React.js",
    "Node.js",
    "HTML",
    "CSS",
    "Bootstrap",
    "Tailwind CSS",
    "Firebase",
    "MySQL",
    "Git",
    "GitHub",
    "VS Code"
  ];

  return (
    <section id="skills">
      <h2>Skills</h2>

      <div className="skills-grid">
        {skills.map((skill) => (
          <div key={skill} className="skill-card">
            {skill}
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;