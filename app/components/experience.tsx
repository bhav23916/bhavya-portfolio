// My work experience. To add a new job, just add another object to this list.
// `link` is optional, if it's there the company name becomes clickable.
const jobs = [
  {
    title: "Founder & Developer",
    company: "PhoneBridge",
    link: "https://phonebridge.in",
    place: "Jodhpur, Rajasthan",
    when: "Aug 2026 – Now",
    points: [
      "PhoneBridge is a parental control app. Parents pair their kid's Android phone once, then see what's going on from a web dashboard.",
      "I built the whole thing on my own: the Android app in Kotlin, the backend in TypeScript/Node.js and the dashboard.",
      "Live phone status (battery, network, screen, online or not) comes through WebSockets and reconnects by itself on Wi-Fi or mobile data.",
      "Pairing uses a 6-digit code and Google sign-in through Supabase, with the data in PostgreSQL.",
      "Media is encrypted with AES-GCM before it goes to Cloudflare R2. Site is on Cloudflare Pages, API on Render.",
      "Launched in December 2026 and got 20+ users in the first week. Play Store release is next.",
    ],
  },
  {
    title: "Full-Stack Web Development Intern",
    company: "JIET Jodhpur (on-campus)",
    place: "Jodhpur, Rajasthan",
    when: "May 2026",
    points: [
      "Three week internship run by the college.",
      "Built three projects during it: a to-do list app, an e-commerce website and a personal portfolio.",
    ],
  },
];

export default function Experience() {
  return (
    <section className="section-shell" id="experience">
      <div className="section-label">Experience</div>
      <h2 className="section-title">Where I&rsquo;ve worked</h2>

      {jobs.map((job) => (
        <div className="card" key={job.title}>
          <div className="card-header">
            <span className="card-title">{job.title}</span>
            <span className="card-date">{job.when}</span>
          </div>
          <div className="card-sub">
            {job.link ? (
              <a href={job.link} target="_blank" rel="noopener noreferrer">
                {job.company}
              </a>
            ) : (
              job.company
            )}
            , {job.place}
          </div>
          <div className="card-body">
            <ul>
              {job.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </section>
  );
}
