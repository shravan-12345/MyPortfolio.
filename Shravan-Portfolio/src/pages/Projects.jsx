function Projects() {
  return (
    <div className="section">
      <h1>Projects</h1>

      <div className="grid">
        <div className="card">
          <h2>CI/CD DevOps Project</h2>

          <p>
            Automated Java Application Deployment
            using Jenkins, Maven, Tomcat and AWS.
          </p>
        </div>

        <div className="card">
          <h2>Registration WebApp Pipeline</h2>

          <p>
            Docker, Kubernetes, Jenkins,
            Ansible and Prometheus.
          </p>
        </div>

        <div className="card">
          <h2>Student Management Portal</h2>

          <p>
            React application deployed on AWS S3.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Projects;