function Skills() {
  const skills = [
    "C",
    "C++",
    "Java",
    "Object Orient Programming",
    "Leadership",
    "Collaboration",
    "Teamwork",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Express.js",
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