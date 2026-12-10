// My schooling and college details.
const schools = [
  {
    course: "B.Tech in Computer Science (AI & ML)",
    school: "Jodhpur Institute of Engineering and Technology (JIET), Rajasthan",
    when: "2024 – Apr 2028",
    points: [
      "CGPA: 8.0 out of 10",
      "On the TFWS scholarship, so my full tuition fee is waived.",
      "Subjects I enjoy most: web development, data structures & algorithms, and databases.",
    ],
  },
  {
    course: "Class 12 (Science)",
    school: "CBSE, Rajasthan",
    when: "2023",
    points: ["Scored 80%", "Studied Physics, Chemistry and Maths."],
  },
];

export default function Education() {
  return (
    <section className="section-shell" id="education">
      <div className="section-label">Education</div>
      <h2 className="section-title">Where I studied</h2>

      {schools.map((item) => (
        <div className="card" key={item.course}>
          <div className="card-header">
            <span className="card-title">{item.course}</span>
            <span className="card-date">{item.when}</span>
          </div>
          <div className="card-sub">{item.school}</div>
          <div className="card-body">
            <ul>
              {item.points.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
        </div>
      ))}
    </section>
  );
}
