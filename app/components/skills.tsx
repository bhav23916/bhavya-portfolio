// The tools and languages I know, grouped by type.
const skillGroups = [
  {
    name: "Frontend",
    skills: ["HTML", "CSS", "JavaScript", "TypeScript", "React", "Next.js", "Tailwind CSS"],
  },
  {
    name: "Backend",
    skills: ["Node.js", "Express", "REST APIs", "WebSockets", "Google OAuth"],
  },
  {
    name: "Android",
    skills: ["Kotlin", "Android SDK"],
  },
  {
    name: "Databases",
    skills: ["PostgreSQL", "Supabase", "MongoDB", "Mongoose"],
  },
  {
    name: "Cloud & hosting",
    skills: ["Cloudflare Pages", "Cloudflare R2", "Render", "Vercel"],
  },
  {
    name: "Tools I use",
    skills: ["Git", "GitHub", "VS Code", "Postman", "Figma"],
  },
];

export default function Skills() {
  return (
    <section className="section-shell" id="skills">
      <div className="section-label">Skills</div>
      <h2 className="section-title">What I work with</h2>

      <div className="skills-grid">
        {skillGroups.map((group) => (
          <div className="skill-card" key={group.name}>
            <div className="skill-category">{group.name}</div>
            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span className="skill-tag" key={skill}>{skill}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
