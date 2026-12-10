// Projects I've made. Add a new object here to show another project.
const projects = [
  {
    title: "FestPe (in progress)",
    tech: "UPI payments · QR codes",
    points: [
      "Getting rid of paper coupons at college fests.",
      "Students pay through UPI straight to the college's bank account and get digital coupons.",
      "Stalls and vendors take the coupons by scanning their FestPe QR, so every redemption is tracked.",
    ],
  },
  {
    title: "Agent Payment & Collection System",
    tech: "Client project · UPI QR · role-based access",
    points: [
      "Built for a client who needed a hierarchy of agents, each collecting payments.",
      "Every agent can generate their own payment QR code.",
      "The super admin sees all the collections from the whole agent network in one place.",
    ],
  },
  {
    title: "ScholarShelf",
    tech: "Website · Sept 2025",
    points: [
      "My first startup. A website where students could resell their used JEE and NEET books.",
      "Helped students get prep books for cheaper instead of buying everything new.",
    ],
  },
  {
    title: "Online Store",
    tech: "Next.js · Node.js · MongoDB · Tailwind CSS",
    points: [
      "A shopping site where you can browse products, add them to a cart and check out.",
      "Users can sign up and log in (using JWT), and there's an admin page to add or edit products.",
      "Works well on phones too, and loads fast thanks to server-side rendering and optimised images.",
    ],
  },
];

export default function Work() {
  return (
    <section className="section-shell" id="projects">
      <div className="section-label">Projects</div>
      <h2 className="section-title">Things I&rsquo;ve built</h2>

      <div className="projects-grid">
        {projects.map((project, index) => (
          <div className="project-card" key={project.title}>
            <div className="project-number"># 0{index + 1}</div>
            <div className="project-title">{project.title}</div>
            <div className="project-stack">{project.tech}</div>
            <div className="project-body">
              <ul>
                {project.points.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
