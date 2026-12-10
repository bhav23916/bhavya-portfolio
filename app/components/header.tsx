// Top bar + the intro block at the top of the page.
export default function Header() {
  return (
    <>
      <nav className="nav">
        <div className="nav-logo">
          <div className="nav-logo-name">Bhavya Sharma</div>
          <div className="nav-logo-role">Full-Stack Developer</div>
        </div>
        <ul className="nav-links">
          <li><a href="#experience">Experience</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#leadership">Leadership</a></li>
          <li><a href="#education">Education</a></li>
          <li><a href="#skills">Skills</a></li>
        </ul>
      </nav>

      <section className="hero">
        <h1>Hi, I&rsquo;m Bhavya</h1>
        <p className="hero-role">
          I&rsquo;m a CSE (AI &amp; ML) student at JIET, Jodhpur. I build full-stack web
          apps and Android apps. Right now I&rsquo;m working on PhoneBridge, a parental
          control app I made from scratch.
        </p>
        <p className="hero-role">Based in Jodhpur, India. Open to relocating.</p>

        <div className="hero-contacts">
          <a className="hero-contact-item" href="tel:+918306114849">
            +91 8306114849
          </a>
          <a className="hero-contact-item" href="mailto:bhav23916@gmail.com">
            bhav23916@gmail.com
          </a>
          <a
            className="hero-contact-item"
            href="https://github.com/bhav23916"
            target="_blank"
            rel="noopener noreferrer"
          >
            github.com/bhav23916
          </a>
          <a
            className="hero-contact-item"
            href="https://phonebridge.in"
            target="_blank"
            rel="noopener noreferrer"
          >
            phonebridge.in
          </a>
          <a
            className="hero-contact-item"
            href="/Bhavya_Sharma_Resume.pdf"
            target="_blank"
            rel="noopener noreferrer"
          >
            Resume (PDF)
          </a>
        </div>
      </section>
    </>
  );
}
