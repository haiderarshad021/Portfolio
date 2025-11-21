/* src/App.jsx */
import React, { useState, useEffect, useRef } from 'react';
import './App.css';

function App() {
  // State Management
  const [theme, setTheme] = useState('dark');
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeFilter, setActiveFilter] = useState('all');
  const [activeSection, setActiveSection] = useState('home');
  const [typewriterText, setTypewriterText] = useState('');
  
  // Refs for DOM manipulation/observers
  const backToTopRef = useRef(null);
  const navRef = useRef(null);

  // --- Theme Logic ---
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme) {
      setTheme(savedTheme);
    }
  }, []);

  useEffect(() => {
    document.body.classList.toggle('light-theme', theme === 'light');
    localStorage.setItem('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // --- Scroll Logic (Navbar & Back to Top) ---
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // --- Active Section Highlight ---
  useEffect(() => {
    const handleScrollSpy = () => {
      const sections = document.querySelectorAll('section[id]');
      let current = '';
      
      sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.scrollY >= (sectionTop - 100)) {
          current = section.getAttribute('id');
        }
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScrollSpy);
    return () => window.removeEventListener('scroll', handleScrollSpy);
  }, []);

  // --- Typewriter Effect ---
  useEffect(() => {
    const words = ['Full Stack Developer', 'Software Engineer', 'Tech Innovator', 'Problem Solver'];
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let timeoutId;

    const type = () => {
      const currentWord = words[wordIndex];
      
      if (isDeleting) {
        setTypewriterText(currentWord.substring(0, charIndex - 1));
        charIndex--;
      } else {
        setTypewriterText(currentWord.substring(0, charIndex + 1));
        charIndex++;
      }
      
      let typeSpeed = isDeleting ? 50 : 100;

      if (!isDeleting && charIndex === currentWord.length) {
        isDeleting = true;
        typeSpeed = 2000; // Pause at end
      } else if (isDeleting && charIndex === 0) {
        isDeleting = false;
        wordIndex = (wordIndex + 1) % words.length;
        typeSpeed = 500; // Pause before new word
      }

      timeoutId = setTimeout(type, typeSpeed);
    };

    type();
    return () => clearTimeout(timeoutId);
  }, []);

  // --- Intersection Observer for Animations ---
  useEffect(() => {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                
                // Trigger progress bar animations
                if (entry.target.classList.contains('skills-progress')) {
                    const progressFills = entry.target.querySelectorAll('.progress-fill');
                    progressFills.forEach(fill => {
                        fill.style.animation = 'fillProgress 2s ease-out forwards';
                    });
                }
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const hiddenElements = document.querySelectorAll('.fade-in');
    hiddenElements.forEach((el) => observer.observe(el));
    
    const skillsProgress = document.querySelector('.skills-progress');
    if(skillsProgress) observer.observe(skillsProgress);

    return () => observer.disconnect();
  }, []);

  // --- Form Handler ---
  const handleFormSubmit = (e) => {
    e.preventDefault();
    alert('Thank you for your message! I will get back to you soon.');
    e.target.reset();
  };

  // --- Smooth Scroll Helper ---
  const scrollToSection = (e, id) => {
    e.preventDefault();
    setIsMobileMenuOpen(false);
    const element = document.querySelector(id);
    if (element) {
      const offsetTop = element.offsetTop - 80;
      window.scrollTo({
        top: offsetTop,
        behavior: 'smooth'
      });
    }
  };

  // Data for rendering
  const projectCategories = ['all', 'web', 'mobile', 'fullstack'];
  
  const projects = [
    {
        title: "My RPM Project",
        desc: "A comprehensive full-stack application built with the MERN stack for robust performance management.",
        tech: ["MERN Stack", "React.js", "Node.js", "MongoDB"],
        category: "fullstack",
        icon: "fas fa-tasks"
    },
    {
        title: "TraveSync",
        desc: "Advanced travel coordination application combining mobile and web technologies for seamless synchronization.",
        tech: ["Flutter", "Django", "Firebase", "PostgreSQL"],
        category: "mobile",
        icon: "fas fa-plane-departure"
    },
    {
        title: "EMNIST Digit Classifier",
        desc: "High-accuracy digit classification system trained on 800k+ images using deep learning techniques.",
        tech: ["Python", "CNN", "TensorFlow", "Deep Learning"],
        category: "fullstack",
        icon: "fas fa-brain"
    },
    {
        title: "Adventure Companion and Travels",
        desc: "Mobile application designed for travel enthusiasts to discover and plan adventures efficiently.",
        tech: ["Flutter", "MySQL", "Dart", "Mobile App"],
        category: "mobile",
        icon: "fas fa-hiking"
    },
    {
        title: "Evitals",
        desc: "Healthcare monitoring and management system providing vital statistics tracking and patient data analysis.",
        tech: ["MERN Stack", "Express.js", "React.js", "Node.js"],
        category: "web",
        icon: "fas fa-heartbeat"
    }
  ];

  return (
    <div className="App">
      <nav id="navbar" ref={navRef} className={scrolled ? 'scrolled' : ''}>
        <div className="nav-container">
            <div className="logo" onClick={(e) => scrollToSection(e, '#home')}>HA</div>
            <ul className="nav-links">
                {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Services', 'Contact'].map((item) => (
                   <li key={item}>
                       <a 
                        href={`#${item.toLowerCase()}`} 
                        className={activeSection === item.toLowerCase() ? 'active' : ''}
                        onClick={(e) => scrollToSection(e, `#${item.toLowerCase()}`)}
                       >
                           {item}
                       </a>
                   </li> 
                ))}
            </ul>
            <button className="theme-toggle" onClick={toggleTheme} aria-label="Toggle theme">
                <i className={`fas ${theme === 'dark' ? 'fa-moon' : 'fa-sun'}`} id="themeIcon"></i>
            </button>
            <button className="menu-toggle" onClick={() => setIsMobileMenuOpen(true)} aria-label="Open menu">
                <i className="fas fa-bars"></i>
            </button>
        </div>
      </nav>

      <div className={`mobile-menu ${isMobileMenuOpen ? 'active' : ''}`} id="mobileMenu">
        <div className="mobile-menu-header">
            <div className="logo">HA</div>
            <button className="close-menu" onClick={() => setIsMobileMenuOpen(false)} aria-label="Close menu">
                <i className="fas fa-times"></i>
            </button>
        </div>
        <ul className="mobile-nav-links">
            {['Home', 'About', 'Skills', 'Experience', 'Projects', 'Services', 'Contact'].map((item) => (
                <li key={item}>
                    <a href={`#${item.toLowerCase()}`} onClick={(e) => scrollToSection(e, `#${item.toLowerCase()}`)}>{item}</a>
                </li>
            ))}
        </ul>
      </div>

      <section id="home" className="hero">
        <div className="hero-background">
            <div className="gradient-orb"></div>
            <div className="gradient-orb"></div>
        </div>
        <div className="hero-content">
            <div className="hero-text fade-in">
                <h1>Hi, I'm <span className="gradient-text">Haider Arshad</span></h1>
                <p className="subtitle">I'm a <span className="typewriter">{typewriterText}</span><span style={{borderRight: '2px solid var(--primary)'}}>&nbsp;</span></p>
                <p>Passionate Full Stack Developer with 2+ years of experience crafting innovative web and mobile solutions. Currently working at Revive Medicl Technologies Inc. (RMT), Rawat.</p>
                <div className="hero-buttons">
                    <a href="#contact" onClick={(e) => scrollToSection(e, '#contact')} className="btn btn-primary">
                        <i className="fas fa-paper-plane"></i> Get In Touch
                    </a>
                    <a href="#projects" onClick={(e) => scrollToSection(e, '#projects')} className="btn btn-secondary">
                        <i className="fas fa-briefcase"></i> View Portfolio
                    </a>
                </div>
                <div className="hero-stats">
                    <div className="stat-item">
                        <div className="stat-number">2+</div>
                        <div className="stat-label">Years Experience</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-number">20+</div>
                        <div className="stat-label">Projects Done</div>
                    </div>
                    <div className="stat-item">
                        <div className="stat-number">10+</div>
                        <div className="stat-label">Happy Clients</div>
                    </div>
                </div>
            </div>
            <div className="hero-image fade-in">
                <div className="profile-card">
                    <div className="profile-image">
                        <i className="fas fa-user"></i>
                    </div>
                    <h3>Haider Arshad</h3>
                    <p>Full Stack Developer</p>
                    <p>Software Engineer</p>
                    <div className="social-links">
                        <a href="#" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                            <i className="fab fa-linkedin"></i>
                        </a>
                        <a href="#" target="_blank" rel="noreferrer" aria-label="GitHub">
                            <i className="fab fa-github"></i>
                        </a>
                        <a href="mailto:haiderarshad021@gmail.com" aria-label="Email">
                            <i className="fas fa-envelope"></i>
                        </a>
                        <a href="tel:+923320477115" aria-label="Phone">
                            <i className="fas fa-phone"></i>
                        </a>
                    </div>
                </div>
            </div>
        </div>
      </section>

      <section id="about" className="section">
        <h2 className="section-title">About Me</h2>
        <p className="section-subtitle">Passionate Developer Creating Digital Solutions</p>
        
        <div className="about-content">
            <div className="about-image fade-in">
                <div className="about-img-wrapper">
                    <i className="fas fa-code" style={{fontSize: '4rem', color: 'var(--primary)'}}></i>
                    <h3>Code is Poetry</h3>
                    <div className="code-window">
                        <div className="code-header">
                            <span className="code-dot"></span>
                            <span className="code-dot"></span>
                            <span className="code-dot"></span>
                        </div>
                        <div className="code-content">
                            <span className="code-keyword">const</span> developer = {'{'}<br/>
                            &nbsp;&nbsp;name: <span className="code-string">"Haider Arshad"</span>,<br/>
                            &nbsp;&nbsp;skills: <span className="code-string">"Full Stack"</span>,<br/>
                            &nbsp;&nbsp;passion: <span className="code-string">"Innovation"</span><br/>
                            {'}'};
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="about-text fade-in">
                <h3>Creating Digital Excellence</h3>
                <p>I'm a passionate Full Stack Developer and Software Engineer with over 2 years of professional experience. Currently pursuing my Engineering Technology degree at Foundation University, Rawalpindi (2022-2026), I've worked with multiple clients creating innovative web and mobile applications.</p>
                
                <p>My proudest achievement is developing Foundation University's first-ever Outcome-Based Education (OBE) system, showcasing my ability to deliver impactful solutions that transform educational processes.</p>
                
                <ul className="info-list">
                    <li><i className="fas fa-chevron-right"></i> <strong>Degree:</strong> Engineering Technology (2022-2026)</li>
                    <li><i className="fas fa-chevron-right"></i> <strong>Phone:</strong> +92 332 04 77115</li>
                    <li><i className="fas fa-chevron-right"></i> <strong>Email:</strong> haiderarshad021@gmail.com</li>
                    <li><i className="fas fa-chevron-right"></i> <strong>City:</strong> Rawalpindi, Pakistan</li>
                    <li><i className="fas fa-chevron-right"></i> <strong>Experience:</strong> 2+ Years</li>
                    <li><i className="fas fa-chevron-right"></i> <strong>Freelance:</strong> Available</li>
                </ul>
                
                <div className="hero-buttons">
                    <a href="#" className="btn btn-primary">
                        <i className="fas fa-download"></i> Download CV
                    </a>
                    <a href="#projects" onClick={(e) => scrollToSection(e, '#projects')} className="btn btn-secondary">
                        <i className="fas fa-eye"></i> View Work
                    </a>
                </div>
            </div>
        </div>
      </section>

      <section id="skills" className="section">
        <h2 className="section-title">Technical Skills</h2>
        <p className="section-subtitle">Expertise in Modern Web Technologies</p>
        
        <div className="skills-container">
            <div className="skill-card fade-in">
                <div className="skill-icon">
                    <i className="fas fa-laptop-code"></i>
                </div>
                <h3>Frontend Development</h3>
                <div className="skill-list">
                    {['React.js', 'Next.js', 'TypeScript', 'JavaScript ES6+', 'HTML5/CSS3', 'Tailwind CSS', 'Material UI', 'Redux Toolkit', 'Responsive Design'].map(skill => (
                        <span key={skill} className="skill-tag">{skill}</span>
                    ))}
                </div>
            </div>
            
            <div className="skill-card fade-in">
                <div className="skill-icon">
                    <i className="fas fa-server"></i>
                </div>
                <h3>Backend Development</h3>
                <div className="skill-list">
                    {['Node.js', 'Express.js', 'Django', 'Python', 'MongoDB', 'MySQL', 'PostgreSQL', 'RESTful APIs', 'JWT Auth'].map(skill => (
                        <span key={skill} className="skill-tag">{skill}</span>
                    ))}
                </div>
            </div>
            
            <div className="skill-card fade-in">
                <div className="skill-icon">
                    <i className="fas fa-mobile-alt"></i>
                </div>
                <h3>Mobile Development</h3>
                <div className="skill-list">
                    {['React Native', 'Flutter', 'Dart', 'Expo', 'Firebase', 'Push Notifications', 'App Store Deploy', 'Google Play Deploy'].map(skill => (
                        <span key={skill} className="skill-tag">{skill}</span>
                    ))}
                </div>
            </div>
            
            <div className="skill-card fade-in">
                <div className="skill-icon">
                    <i className="fas fa-tools"></i>
                </div>
                <h3>DevOps & Tools</h3>
                <div className="skill-list">
                    {['Git/GitHub', 'Docker', 'AWS', 'Heroku', 'Netlify', 'Vercel', 'CI/CD', 'Postman'].map(skill => (
                        <span key={skill} className="skill-tag">{skill}</span>
                    ))}
                </div>
            </div>
        </div>
        
        <div className="skills-progress mt-4 fade-in">
            {[
                {name: "Frontend Development", val: "95%"},
                {name: "Backend Development", val: "90%"},
                {name: "Mobile Development", val: "85%"},
                {name: "Database Management", val: "88%"}
            ].map(prog => (
                <div className="progress-item" key={prog.name}>
                    <div className="progress-header">
                        <span>{prog.name}</span>
                        <span>{prog.val}</span>
                    </div>
                    <div className="progress-bar">
                        <div className="progress-fill" style={{width: prog.val}}></div>
                    </div>
                </div>
            ))}
        </div>
      </section>

      <section id="experience" className="section">
        <h2 className="section-title">Professional Experience</h2>
        <p className="section-subtitle">My Professional Journey</p>
        
        <div className="timeline">
            <div className="timeline-item fade-in">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                    <div className="timeline-date">2023 - Present</div>
                    <h3>Lead Developer - OBE System</h3>
                    <h4>Foundation University, Rawalpindi</h4>
                    <p>Developed the university's first-ever Outcome-Based Education system, revolutionizing academic management.</p>
                    <ul>
                        <li>Led the complete system architecture and implementation</li>
                        <li>Integrated complex assessment and grading modules</li>
                        <li>Reduced manual processing time by 80%</li>
                        <li>Trained 50+ faculty members on the new system</li>
                    </ul>
                </div>
            </div>
            
            <div className="timeline-item fade-in">
                <div className="timeline-dot"></div>
                <div className="timeline-content">
                    <div className="timeline-date">2022 - 2023</div>
                    <h3>Full Stack Developer</h3>
                    <h4>TechSolutions Inc.</h4>
                    <p>Built scalable web applications using MERN stack for enterprise clients.</p>
                    <ul>
                        <li>Developed 15+ production-ready applications</li>
                        <li>Improved system performance by 40%</li>
                        <li>Mentored 5 junior developers</li>
                        <li>Implemented CI/CD pipelines</li>
                    </ul>
                </div>
            </div>
        </div>
      </section>

      <section id="projects" className="section">
        <h2 className="section-title">Featured Projects</h2>
        <p className="section-subtitle">Showcasing My Best Work</p>
        
        <div className="filter-buttons">
            <button className={`filter-btn ${activeFilter === 'all' ? 'active' : ''}`} onClick={() => setActiveFilter('all')}>All Projects</button>
            <button className={`filter-btn ${activeFilter === 'web' ? 'active' : ''}`} onClick={() => setActiveFilter('web')}>Web Apps</button>
            <button className={`filter-btn ${activeFilter === 'mobile' ? 'active' : ''}`} onClick={() => setActiveFilter('mobile')}>Mobile Apps</button>
            <button className={`filter-btn ${activeFilter === 'fullstack' ? 'active' : ''}`} onClick={() => setActiveFilter('fullstack')}>Full Stack</button>
        </div>
        
        <div className="projects-grid">
            {projects.map((project, index) => {
                const isVisible = activeFilter === 'all' || activeFilter === project.category;
                if (!isVisible) return null;
                
                return (
                    <div className="project-card fade-in" key={index} style={{display: 'block'}}>
                        <div className="project-image">
                            <i className={project.icon}></i>
                            <div className="project-overlay">
                                <a href="#" className="project-link" aria-label="View project">
                                    <i className="fas fa-eye"></i>
                                </a>
                                <a href="#" className="project-link" aria-label="Visit website">
                                    <i className="fas fa-link"></i>
                                </a>
                            </div>
                        </div>
                        <div className="project-content">
                            <h3>{project.title}</h3>
                            <p>{project.desc}</p>
                            <div className="project-tech">
                                {project.tech.map(t => (
                                    <span key={t} className="tech-tag">{t}</span>
                                ))}
                            </div>
                        </div>
                    </div>
                );
            })}
        </div>
      </section>

      <section id="services" className="section">
        <h2 className="section-title">Services Offered</h2>
        <p className="section-subtitle">How I Can Help Your Business</p>
        
        <div className="services-grid">
            {[
                {title: "Web Development", icon: "fas fa-laptop-code", desc: "Custom web applications built with modern technologies. From simple websites to complex enterprise solutions."},
                {title: "Mobile Development", icon: "fas fa-mobile-alt", desc: "Cross-platform mobile apps for iOS and Android using React Native and modern development practices."},
                {title: "Backend Development", icon: "fas fa-database", desc: "Scalable and secure backend solutions with RESTful APIs, database design, and cloud integration."},
                {title: "E-Commerce Solutions", icon: "fas fa-shopping-cart", desc: "Complete e-commerce platforms with payment integration, inventory management, and analytics."},
                {title: "Data Visualization", icon: "fas fa-chart-line", desc: "Interactive dashboards and data visualization solutions to help you understand your business metrics."},
                {title: "API Integration", icon: "fas fa-cog", desc: "Seamless integration with third-party APIs and services to extend your application's capabilities."}
            ].map((service, idx) => (
                <div className="service-card fade-in" key={idx}>
                    <div className="service-icon">
                        <i className={service.icon}></i>
                    </div>
                    <h3>{service.title}</h3>
                    <p>{service.desc}</p>
                </div>
            ))}
        </div>
      </section>

      <section id="contact" className="section">
        <h2 className="section-title">Get In Touch</h2>
        <p className="section-subtitle">Let's Discuss Your Next Project</p>
        
        <div className="contact-container">
            <div className="contact-info fade-in">
                <h3>Let's Connect</h3>
                <p>I'm always interested in hearing about new projects and opportunities. Whether you have a question or just want to say hi, feel free to reach out!</p>
                
                <div className="contact-item">
                    <div className="contact-icon">
                        <i className="fas fa-envelope"></i>
                    </div>
                    <div>
                        <h4>Email</h4>
                        <a href="mailto:haiderarshad021@gmail.com">haiderarshad021@gmail.com</a>
                    </div>
                </div>
                
                <div className="contact-item">
                    <div className="contact-icon">
                        <i className="fas fa-phone"></i>
                    </div>
                    <div>
                        <h4>Phone</h4>
                        <a href="tel:+923320477115">+92 332 04 77115</a>
                    </div>
                </div>
                
                <div className="contact-item">
                    <div className="contact-icon">
                        <i className="fas fa-map-marker-alt"></i>
                    </div>
                    <div>
                        <h4>Location</h4>
                        <span>Rawalpindi, Pakistan</span>
                    </div>
                </div>
                
                <div className="contact-item">
                    <div className="contact-icon">
                        <i className="fab fa-linkedin"></i>
                    </div>
                    <div>
                        <h4>LinkedIn</h4>
                        <a href="#" target="_blank" rel="noreferrer">Connect on LinkedIn</a>
                    </div>
                </div>
            </div>
            
            <form className="contact-form fade-in" onSubmit={handleFormSubmit}>
                <div className="form-group">
                    <label htmlFor="name">Your Name</label>
                    <input type="text" className="form-control" id="name" required />
                </div>
                
                <div className="form-group">
                    <label htmlFor="email">Your Email</label>
                    <input type="email" className="form-control" id="email" required />
                </div>
                
                <div className="form-group">
                    <label htmlFor="subject">Subject</label>
                    <input type="text" className="form-control" id="subject" required />
                </div>
                
                <div className="form-group">
                    <label htmlFor="message">Message</label>
                    <textarea className="form-control" id="message" required></textarea>
                </div>
                
                <button type="submit" className="form-button">
                    <i className="fas fa-paper-plane"></i> Send Message
                </button>
            </form>
        </div>
      </section>

      <footer>
        <div className="footer-content">
            <div className="footer-section">
                <h3>Haider Arshad</h3>
                <p>Full Stack Developer passionate about creating innovative digital solutions. Let's build something amazing together!</p>
                <div className="footer-social">
                    <a href="#" target="_blank" rel="noreferrer" aria-label="LinkedIn">
                        <i className="fab fa-linkedin"></i>
                    </a>
                    <a href="#" target="_blank" rel="noreferrer" aria-label="GitHub">
                        <i className="fab fa-github"></i>
                    </a>
                    <a href="mailto:haiderarshad021@gmail.com" aria-label="Email">
                        <i className="fas fa-envelope"></i>
                    </a>
                    <a href="tel:+923320477115" aria-label="Phone">
                        <i className="fas fa-phone"></i>
                    </a>
                </div>
            </div>
            
            <div className="footer-section">
                <h3>Quick Links</h3>
                <ul className="footer-links">
                    <li><a href="#about" onClick={(e) => scrollToSection(e, '#about')}>About Me</a></li>
                    <li><a href="#skills" onClick={(e) => scrollToSection(e, '#skills')}>Skills</a></li>
                    <li><a href="#projects" onClick={(e) => scrollToSection(e, '#projects')}>Projects</a></li>
                    <li><a href="#contact" onClick={(e) => scrollToSection(e, '#contact')}>Contact</a></li>
                </ul>
            </div>
            
            <div className="footer-section">
                <h3>Services</h3>
                <ul className="footer-links">
                    <li><a href="#">Web Development</a></li>
                    <li><a href="#">Mobile Apps</a></li>
                    <li><a href="#">Backend Solutions</a></li>
                    <li><a href="#">Consulting</a></li>
                </ul>
            </div>
            
            <div className="footer-section">
                <h3>Contact Info</h3>
                <ul className="footer-links">
                    <li><i className="fas fa-phone"></i> +92 332 04 77115</li>
                    <li><i className="fas fa-envelope"></i> haiderarshad021@gmail.com</li>
                    <li><i className="fas fa-map-marker-alt"></i> Rawalpindi, Pakistan</li>
                    <li><i className="fas fa-graduation-cap"></i> Foundation University</li>
                </ul>
            </div>
        </div>
        
        <div className="footer-bottom">
            <p>&copy; 2025 Haider Arshad. All rights reserved. | Designed with <i className="fas fa-heart" style={{color: 'var(--accent)'}}></i> by HA</p>
        </div>
      </footer>

      <a 
        href="#home" 
        className={`back-to-top ${scrolled ? 'visible' : ''}`} 
        id="backToTop" 
        aria-label="Back to top"
        onClick={(e) => scrollToSection(e, '#home')}
      >
        <i className="fas fa-arrow-up"></i>
      </a>
    </div>
  );
}

export default App;