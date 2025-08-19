import { useState, useEffect } from "react";
import "./Profile.css";

const Profile = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);
  const [greeting, setGreeting] = useState("");

  useEffect(() => {
    const hour = new Date().getHours();
    if (hour < 12) {
      setGreeting("Good Morning");
    } else if (hour < 18) {
      setGreeting("Good Afternoon");
    } else {
      setGreeting("Good Evening");
    }

    const savedTheme = localStorage.getItem("theme");
    if (savedTheme === "dark") {
      setIsDarkMode(true);
      document.body.classList.add("dark-mode");
    }
  }, []);

  const toggleDarkMode = () => {
    setIsDarkMode(!isDarkMode);
    if (!isDarkMode) {
      document.body.classList.add("dark-mode");
      localStorage.setItem("theme", "dark");
    } else {
      document.body.classList.remove("dark-mode");
      localStorage.setItem("theme", "light");
    }
  };

  return (
    <div className="profile-container">
      {/* Header Section */}
      <header className="profile-header">
        <nav className="profile-nav">
          <ul>
            <li>
              <a href="#about">About</a>
            </li>
            <li>
              <a href="#skills">Skills</a>
            </li>
            <li>
              <a href="#projects">Projects</a>
            </li>
            <li>
              <a href="#contact">Contact</a>
            </li>
          </ul>
          <button className="theme-toggle" onClick={toggleDarkMode}>
            {isDarkMode ? "☀️" : "🌙"}
          </button>
        </nav>
        <div className="hero-section">
          <div className="profile-image">
            <img
              src="/placeholder.svg?height=200&width=200"
              alt="Abd Elrahman Saeed"
            />
          </div>
          <h1>Abd Elrahman Saeed</h1>
          <h2>Full-Stack Developer</h2>
          <p className="tagline">
            {greeting}! Welcome to my digital portfolio.
          </p>
        </div>
      </header>

      {/* Main Content */}
      <main className="profile-main">
        {/* About Section */}
        <section id="about" className="profile-section">
          <h3>About Me</h3>
          <article>
            <p>
              I'm a passionate full-stack developer with a keen eye for design
              and user experience. With over 3 years of experience in web
              development, I specialize in creating responsive, accessible, and
              performant web applications using modern technologies like React,
              Node.js, and TypeScript.
            </p>
            <p>
              When I'm not coding, you can find me exploring new technologies,
              contributing to open-source projects, or enjoying outdoor
              activities. I believe in continuous learning and staying
              up-to-date with the latest industry trends and best practices.
            </p>
          </article>
        </section>

        {/* Skills Section */}
        <section id="skills" className="profile-section">
          <h3>Technical Skills</h3>
          <div className="skills-container">
            <div className="skill-category">
              <h4>Frontend</h4>
              <ul>
                <li>
                  <span>React.js</span>
                  <div className="skill-bar">
                    <div className="skill-progress" data-skill="90"></div>
                  </div>
                </li>
                <li>
                  <span>JavaScript/TypeScript</span>
                  <div className="skill-bar">
                    <div className="skill-progress" data-skill="85"></div>
                  </div>
                </li>
                <li>
                  <span>HTML5 & CSS3</span>
                  <div className="skill-bar">
                    <div className="skill-progress" data-skill="95"></div>
                  </div>
                </li>
                <li>
                  <span>Responsive Design</span>
                  <div className="skill-bar">
                    <div className="skill-progress" data-skill="90"></div>
                  </div>
                </li>
              </ul>
            </div>
            <div className="skill-category">
              <h4>Backend</h4>
              <ul>
                <li>
                  <span>Node.js</span>
                  <div className="skill-bar">
                    <div className="skill-progress" data-skill="80"></div>
                  </div>
                </li>
                <li>
                  <span>Express.js</span>
                  <div className="skill-bar">
                    <div className="skill-progress" data-skill="75"></div>
                  </div>
                </li>
                <li>
                  <span>MongoDB</span>
                  <div className="skill-bar">
                    <div className="skill-progress" data-skill="70"></div>
                  </div>
                </li>
                <li>
                  <span>RESTful APIs</span>
                  <div className="skill-bar">
                    <div className="skill-progress" data-skill="85"></div>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section id="projects" className="profile-section">
          <h3>Featured Projects</h3>
          <div className="projects-grid">
            <article className="project-card">
              <h4>E-Commerce Platform</h4>
              <p>
                A full-stack e-commerce solution built with React, Node.js, and
                MongoDB. Features include user authentication, payment
                processing, and admin dashboard.
              </p>
              <div className="project-tech">
                <span>React</span>
                <span>Node.js</span>
                <span>MongoDB</span>
                <span>Stripe</span>
              </div>
            </article>
            <article className="project-card">
              <h4>Task Management App</h4>
              <p>
                A collaborative task management application with real-time
                updates, drag-and-drop functionality, and team collaboration
                features.
              </p>
              <div className="project-tech">
                <span>React</span>
                <span>Socket.io</span>
                <span>Express</span>
                <span>PostgreSQL</span>
              </div>
            </article>
            <article className="project-card">
              <h4>Weather Dashboard</h4>
              <p>
                A responsive weather application that provides current
                conditions and forecasts with beautiful data visualizations and
                location-based services.
              </p>
              <div className="project-tech">
                <span>JavaScript</span>
                <span>Chart.js</span>
                <span>Weather API</span>
                <span>CSS Grid</span>
              </div>
            </article>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="profile-section">
          <h3>Get In Touch</h3>
          <div className="contact-info">
            <div className="contact-item">
              <strong>Email:</strong>
              <a href="mailto:abdelrahmansaeed26022020@gmail.com">
                abdelrahmansaeed26022020@gmail.com
              </a>
            </div>
            <div className="contact-item">
              <strong>LinkedIn:</strong>
              <a
                href="https://www.linkedin.com/in/abd-elrahman-saeed/"
                target="_blank"
                rel="noopener noreferrer"
              >
                linkedin.com/in/abd-elrahman-saeed
              </a>
            </div>
            <div className="contact-item">
              <strong>GitHub:</strong>
              <a
                href="https://github.com/Abdelrahmansaeed2"
                target="_blank"
                rel="noopener noreferrer"
              >
                github.com/Abdelrahmansaeed2
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="profile-footer">
        <p>&copy; 2025 Abd Elrahman Saeed. All rights reserved.</p>
        <p>Built with React.js and modern web technologies.</p>
      </footer>
    </div>
  );
};

export default Profile;
