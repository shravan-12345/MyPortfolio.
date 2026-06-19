import profile from "../assets/profile.jpg";

function Home() {
  return (
    <>
      <section className="hero">
      <img
         src={profile}
         alt="Shravan Nevarekar"
        className="profile"
      />
      

        <h1>Shravan Nevarekar</h1>

        <h2>DevOps Engineer | AWS Cloud Engineer</h2>

        <p>
          Passionate about AWS, Docker, Kubernetes,
          Jenkins, Terraform, Linux and CI/CD Automation.
        </p>

        <div>
          <a
            href="https://github.com/shravan-12345"
            target="_blank"
            className="btn"
          >
            GitHub
          </a>

          <a
            href="https://www.linkedin.com/in/shravan-nevarekar-2bb5432bb/"
            target="_blank"
            className="btn"
          >
            LinkedIn
          </a>

          <a
            href="/Shravan_Resume.pdf"
            download
            className="btn"
          >
            Resume
          </a>
        </div>
      </section>

      <section className="section">
        <h1>About Me</h1>

        <div className="card">
          <p>
            Dedicated DevOps Engineer with experience in
            AWS, Docker, Kubernetes, Jenkins, Terraform,
            Ansible, Git and Linux Administration.
          </p>
        </div>
      </section>

      <section className="section">
        <h1>Technical Skills</h1>

        <div className="grid">
          <div className="skill">AWS</div>
          <div className="skill">Docker</div>
          <div className="skill">Kubernetes</div>
          <div className="skill">Jenkins</div>
          <div className="skill">Terraform</div>
          <div className="skill">Ansible</div>
          <div className="skill">Linux</div>
          <div className="skill">GitHub</div>
          <div className="skill">Prometheus</div>
          <div className="skill">Maven</div>
        </div>
      </section>

      <section className="section">
        <h1>Education</h1>

        <div className="card">
          <h2>B.Tech Computer Science</h2>
          <p>Shivaji University Kolhapur</p>
          <p>CGPA : 7.50</p>
          <p>2020 - 2024</p>
        </div>
      </section>

      <section className="section">
        <h1>Experience</h1>

        <div className="card">
          <h2>Ubuntu Engineer - Sujata Computers</h2>

          <p>Feb 2025 - Apr 2025</p>

          <ul>
            <li>Ubuntu Administration</li>
            <li>User Management</li>
            <li>Package Installation</li>
            <li>Troubleshooting</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <h1>Certifications</h1>

        <div className="grid">
          <div className="skill">AWS Cloud Practitioner</div>
          <div className="skill">RHCSA</div>
          <div className="skill">DevOps Certification</div>
        </div>
      </section>
    </>
  );
}

export default Home;