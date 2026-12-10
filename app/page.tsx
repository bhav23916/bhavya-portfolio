import Header from "./components/header";
import Experience from "./components/experience";
import Work from "./components/work";
import Leadership from "./components/leadership";
import Education from "./components/education";
import Skills from "./components/skills";

// The whole portfolio is one page. Each section lives in its own file in /components.
export default function Home() {
  return (
    <div className="portfolio-page">
      <Header />
      <div className="section-divider" />
      <Experience />
      <div className="section-divider" />
      <Work />
      <div className="section-divider" />
      <Leadership />
      <div className="section-divider" />
      <Education />
      <div className="section-divider" />
      <Skills />
      <footer className="footer">
        © {new Date().getFullYear()} Bhavya Sharma. Made with Next.js.
      </footer>
    </div>
  );
}
