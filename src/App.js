import React, { useState } from "react";
import "./App.css";

function App() {
  const [filter, setFilter] = useState("All");

  const skills = [
    "Python",
    "Django",
    "React.js",
    "JavaScript",
    "HTML5",
    "CSS3",
    "MySQL",
    "Git & GitHub",
  ];

  const projects = [
    {
      number: "01",
      title: "Student Management System", link: "https://github.com/balahardik05-cloud/django-student-management",
      category: "Python",
      description: "Full stack student management system built with Django and MySQL. Login authentication, dashboard, and complete CRUD operations with search and filtering.",
      tech: ["Python", "Django", "MySQL", "HTML", "CSS"],
    },
    {
      number: "02",
      title: "AI Chatbot", link: "https://github.com/balahardik05-cloud/django-ai-chatbot",
      category: "Python",
      description: "Portfolio assistant chatbot built with Django. Rule-based intent matching answers questions about skills, projects and education with an AJAX chat interface.",
      tech: ["Python", "Django", "JavaScript", "HTML", "CSS"],
    },
    {
      number: "03",
      title: "Notes API", link: "https://github.com/balahardik05-cloud/django-notes-api",
      category: "Python",
      description: "REST API built with Django REST Framework and MySQL. Token authentication, complete CRUD, search, ordering and pagination.",
      tech: ["Python", "Django", "REST API", "MySQL"],
    },
    {
      number: "04",
      title: "Expense Tracker", link: "https://github.com/balahardik05-cloud/react-expense-tracker",
      category: "React.js",
      description: "Expense tracker built with React.js. Add, edit and delete expenses, filter by category and view monthly spending summary.",
      tech: ["React.js", "JavaScript", "CSS"],
    },
    {
      number: "05",
      title: "Bala AI Chat", link: "https://bala-ai-chat.vercel.app",
      category: "Python",
      description: "AI chatbot built with Gemini API and deployed on Vercel. Answers in English and Tanglish.",
      tech: ["JavaScript", "Gemini API", "Vercel"],
    },
    {
      number: "06",
      title: "Wedding Invitation Website", link: "https://spontaneous-puffpuff-9c244e.netlify.app",
      category: "HTML & CSS",
      description: "Live wedding invitation website with couple details, reception and muhurtham schedule, venues and guest guide. Deployed on Netlify.",
      tech: ["HTML", "CSS", "JavaScript"],
    },
    {
      number: "06",
      title: "eKart",
      category: "React.js",
      description: "An e-commerce web application built using React.js.",
      tech: ["React.js", "JavaScript", "CSS"],
    },
    {
      number: "06",
      title: "Color Theme Switcher",
      category: "React.js",
      description: "A web application to switch between different themes.",
      tech: ["React.js", "CSS"],
    },
    {
      number: "07",
      title: "Counter History",
      category: "React.js",
      description: "A counter application with history tracking.",
      tech: ["React.js", "JavaScript"],
    },
    {
      number: "08",
      title: "To-Do List App",
      category: "React.js",
      description: "A task management application.",
      tech: ["React.js", "CSS", "JavaScript"],
    },
    {
      number: "09",
      title: "Attendance Dashboard", link: "https://github.com/balahardik05-cloud/attendance-dashboard",
      category: "HTML & CSS",
      description: "An attendance dashboard user interface.",
      tech: ["HTML", "CSS"],
    },
    {
      number: "10",
      title: "Chat Login", link: "https://github.com/balahardik05-cloud/chat-login",
      category: "HTML & CSS",
      description: "A modern chat login page design.",
      tech: ["HTML", "CSS"],
    },
    {
      number: "11",
      title: "Google Form", link: "https://github.com/balahardik05-cloud/google-from",
      category: "HTML & CSS",
      description: "A Google Forms inspired web form.",
      tech: ["HTML", "CSS"],
    },
    {
      number: "12",
      title: "Login Form", link: "https://github.com/balahardik05-cloud/login-from",
      category: "HTML & CSS",
      description: "A responsive login form design.",
      tech: ["HTML", "CSS"],
    },
    {
      number: "13",
      title: "Netflix UI Clone", link: "https://github.com/balahardik05-cloud/netflix",
      category: "HTML & CSS",
      description: "A Netflix inspired streaming website interface.",
      tech: ["HTML", "CSS"],
    },
    {
      number: "14",
      title: "Age Calculator", link: "https://github.com/balahardik05-cloud/age-calulator",
      category: "JavaScript",
      description: "Calculate age using date of birth.",
      tech: ["HTML", "CSS", "JavaScript"],
    },
    {
      number: "15",
      title: "Pomodoro Timer", link: "https://github.com/balahardik05-cloud/Pomodoro-Timer-Project",
      category: "JavaScript",
      description: "A productivity timer for focused work sessions.",
      tech: ["JavaScript", "HTML", "CSS"],
    },
    {
      number: "16",
      title: "Python Web Application",
      category: "Python",
      description: "A web application developed using Python.",
      tech: ["Python"],
    },
  ];

  const categories = [
    "All",
    "React.js",
    "HTML & CSS",
    "JavaScript",
    "Python",
  ];

  const filteredProjects =
    filter === "All"
      ? projects
      : projects.filter(
          (project) => project.category === filter
        );

  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <a href="#home" className="logo">
          Bala<span>.</span>
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#experience">Experience</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">
          Hire Me
        </a>
      </nav>

      {/* HOME */}
      <section id="home" className="hero section">
        <div className="hero-content">
          <p className="welcome">WELCOME TO MY PORTFOLIO</p>

          <h1>
            Hi, I'm <span>Balasubramani D.</span>
          </h1>

          <h2>
            Python Full Stack <span>Developer</span>
          </h2>

          <p className="hero-description">Fresher Full Stack Developer — Open to Work in Chennai & Bengaluru. 
            I am a passionate developer interested in building
            modern, responsive and user-friendly web applications.
            I love learning new technologies and solving problems
            through programming.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work ↗️
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me</a><a href="/balasubramani-resume.pdf" download className="secondary-btn">Download Resume
            </a>
          </div>

          <div className="social-links"><a href="https://www.linkedin.com/in/balasubramani-d-fullstack/" target="_blank" rel="noreferrer">in LinkedIn</a>
            <a
              href="https://github.com/balahardik05-cloud"
              target="_blank"
              rel="noreferrer"
            >
              🐙 GitHub ↗
            </a>

            <a href="mailto:balahardik05@gmail.com">
              ✉️ Email ↗
            </a>
          </div>
        </div>

        <div className="hero-image">
          <div className="profile-circle">
            <img src="/profile.jpg" alt="Balasubramani D" style={{width:"100%",height:"100%",objectFit:"cover",borderRadius:"50%"}} />
          </div>

          <div className="floating-card">
            <span className="online-dot"></span>
            Developer Portfolio
          </div>
        </div>
      </section>

      {/* ABOUT */}
      <section id="about" className="section about">
        <p className="section-label">GET TO KNOW ME</p>

        <h2 className="section-title">
          About <span>Me</span>
        </h2>

        <div className="about-card">
          <div className="about-icon">{"</>"}</div>

          <div>
            <h3>Python Full Stack Developer</h3>

            <p>
              Hello! I'm Balasubramani D., a B.Sc. Artificial
              Intelligence graduate and currently pursuing MCA
              through Distance Education.

              I have learned Python, Django, React.js, MySQL,
              HTML, CSS and JavaScript.

              My goal is to become a skilled Software Engineer
              and build useful real-world applications.
            </p>

            <div className="about-details">
              <p><strong>Name:</strong> Balasubramani D.</p>
              <p><strong>Degree:</strong> B.Sc. Artificial Intelligence</p>
              <p><strong>Current Study:</strong> MCA</p>
              <p><strong>Career:</strong> Software Development</p>
              <p><strong>Location:</strong> Villupuram, Tamil Nadu</p>
              <p><strong>Availability:</strong> Immediate Joiner</p>
              <p><strong>Preferred:</strong> Chennai, Bengaluru, Remote</p>
            </div>
          </div>
        </div>
      </section>

      {/* SKILLS */}
      <section id="skills" className="section skills">
        <p className="section-label">MY TECHNICAL EXPERTISE</p>

        <h2 className="section-title">
          My <span>Skills</span>
        </h2>

        <div className="skills-grid">
          {skills.map((skill, index) => (
            <div className="skill-card" key={skill}>
              <span className="skill-number">
                0{index + 1}
              </span>

              <h3>{skill}</h3>
               
            </div>
          ))}
        </div>
      </section>

      {/* PROJECTS */}
      <section id="projects" className="section projects">
        <p className="section-label">WHAT I HAVE BUILT</p>

        <h2 className="section-title">
          My <span>Projects</span>
        </h2>

        <div className="filter-buttons">
          {categories.map((category) => (
            <button
              key={category}
              className={
                filter === category
                  ? "filter-btn active"
                  : "filter-btn"
              }
              onClick={() => setFilter(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="projects-grid">
          {filteredProjects.map((project) => (
            <div className="project-card" key={project.number}>
              <div className="project-top">
                <span className="project-number">
                  {project.number}
                </span>

                {project.link && (<a className="project-arrow" href={project.link} target="_blank" rel="noreferrer" aria-label={project.title + " GitHub repository"}>View on GitHub ↗</a>)}
              </div>

              <span className="project-category">
                {project.category}
              </span>

              <h3>{project.title}</h3>

              <p>{project.description}</p>

              <div className="tech-list">
                {project.tech.map((tech) => (
                  <span key={tech}>{tech}</span>
                ))}
              </div>

              <div className="project-status">
                {["01","02","03","04"].includes(project.number) ? "⭐ Featured Project" : "Practice Project"}
                {project.title === "Expense Tracker" && (<> · <a href="https://react-expense-tracker-inky-rho.vercel.app" target="_blank" rel="noreferrer">Live Demo ↗</a></>)}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* EXPERIENCE */}
      <section id="experience" className="section education">
        <p className="section-label">MY JOURNEY</p>
        <h2 className="section-title">Experience & <span>Training</span></h2>
        <div className="education-card"><span>Jun - Dec 2026</span><div><h3>Full Stack Developer Training</h3><p>Coderz Academy, Panruti — Python, Django, React.js, MySQL. Built full stack projects with authentication, REST APIs and CRUD operations.</p></div></div>
        <div className="education-card"><span>Jan - Feb 2026</span><div><h3>Web Development Intern</h3><p>Pondy IT Solutions — Developed responsive web pages using HTML, CSS and JavaScript.</p></div></div>
        <div className="education-card"><span>Jun 2024</span><div><h3>Advanced Python Intern</h3><p>VEI Technologies, Chennai — Python programming and application development.</p></div></div>
        <div className="education-card"><span>Certifications</span><div><h3>Infosys Springboard & Great Learning</h3><p>Python for Data Science, Data Visualisation using Python, Introduction to Data Science, Data Science Foundations.</p></div></div>
      </section>

      {/* EDUCATION */}
      <section id="education" className="section education">
        <p className="section-label">MY LEARNING JOURNEY</p>

        <h2 className="section-title">
          My <span>Education</span>
        </h2>

        <div className="education-card">
          <span>2026 - 2028 · Pursuing</span>

          <div>
            <h3>Master of Computer Applications (MCA)</h3>
            <p>Bharathidasan University - Distance Education</p>
          </div>
        </div>

        <div className="education-card">
          <span>2023 - 2026 · Completed</span>

          <div>
            <h3>B.Sc. Artificial Intelligence</h3>
            <p>ES Arts and Science College, Villupuram - Annamalai University</p>
          </div>
        </div>
      </section>

      {/* CONTACT */}
      <section id="contact" className="section contact">
        <p className="section-label">LET'S CONNECT</p>

        <h2 className="section-title">
          Contact <span>Me</span>
        </h2>

        <p className="contact-description">
          Have an opportunity or project in mind?
          Let's connect and build something great together.
        </p>

        <div className="contact-card">
          <div>
            <span>Email Address</span>
            <h3>balahardik05@gmail.com</h3>
          </div>

          <a href="mailto:balahardik05@gmail.com">
            Send ✉️ Email ↗
          </a>
        </div>

        <div className="contact-card">
          <div>
            <span>LinkedIn Profile</span><h3>Balasubramani D</h3></div><a href="https://www.linkedin.com/in/balasubramani-d-fullstack/" target="_blank" rel="noreferrer">Connect on LinkedIn</a></div><div className="contact-card"><div><span>GitHub Profile</span>
            <h3>balahardik05-cloud</h3>
          </div>

          <a
            href="https://github.com/balahardik05-cloud"
            target="_blank"
            rel="noreferrer"
          >
            Visit 🐙 GitHub ↗
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="logo">
          Bala<span>.</span>
        </a>

        <p>
          © 2026 Balasubramani D. All Rights Reserved.
        </p>

        <a href="#home">Back to Top ↑</a>
      </footer>

    </div>
  );
}

export default App;
