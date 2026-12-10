// Stuff I do outside of coding: student council, startup programs, ideathons.
const roles = [
  {
    title: "Brand Partnerships Manager",
    org: "Student Council, JIET",
    when: "Current",
    points: [
      "I handle sponsors, performing artists and their managers for our college fests and events.",
      "Most of it is outreach, negotiating deals and making sure everything is in place on the day.",
    ],
  },
  {
    title: "Founder, AI Deepfake Detection Startup",
    org: "iStart Rajasthan",
    when: "Startup program",
    points: [
      "Took part in iStart Rajasthan, the state government's startup program, with an app idea to detect deepfake videos.",
    ],
  },
  {
    title: "Team Leader, Ideathon",
    org: "JIET",
    when: "1st year",
    points: ["Led my team through coming up with the idea, planning it out and pitching it."],
  },
];

export default function Leadership() {
  return (
    <section className="section-shell" id="leadership">
      <div className="section-label">Leadership</div>
      <h2 className="section-title">Outside of code</h2>

      {roles.map((role) => (
        <div className="card" key={role.title}>
          <div className="card-header">
            <span className="card-title">{role.title}</span>
            <span className="card-date">{role.when}</span>
          </div>
          <div className="card-sub">{role.org}</div>
          <div className="card-body">
            <ul>
              {role.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </section>
  );
}
