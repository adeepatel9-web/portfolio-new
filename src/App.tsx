import "./App.css";

function App() {
  const skills = [
    "Hardware Troubleshooting",
    "AutoCAD & Revit",
    "Front-End Web Development",
    "Java & C++ Programming",
    "Technical Communication",
    "Audience Awareness",
  ];

  const showcaseItems = [
    {
      title: "Showcase 1: Professional Cover Letter (IBM)",
      type: "ENG 2003 Assignment 1",
      image: "/cover-letter.png", 
      desc: [
        "I selected this assignment because it demonstrates my ability to adhere to strict professional formats and tailor my message to a specific audience (IBM Hiring Managers).",
        "It highlights my growth in using the 7 C's—specifically being Concise and Concrete—when translating my unique hardware/architecture background into software engineering value.",
        "This pushed me out of my comfort zone by forcing me to shift from technical academic writing to persuasive, business-oriented communication.",
        "This represents my best professional writing, as it successfully bridges my past experience with my future career goals without relying on generic templates."
      ],
    },
    {
      title: "Showcase 2: VidCruiter Online Interview",
      type: "ENG 2003 Assignment 2",
      image: "/interview.png",
      desc: [
        "I selected this one-way interview to showcase my verbal communication and on-camera professionalism.",
        "It demonstrates my ability to think on my feet and articulate my engineering skills clearly under a strict time constraint.",
        "This pushed me out of my comfort zone because speaking to a camera without real-time human feedback requires immense confidence, self-awareness, and control over vocal fillers.",
        "While I can still improve my pacing, this is a strong piece of work that proves my ability to extract forward-looking value from my prior experiences."
      ],
    },
    {
      title: "Showcase 3: AI Safety Brochure",
      type: "ENG 2003 Assignment 3",
      image: "/brochure.png",
      desc: [
        "I selected this brochure on AI Alignment to demonstrate my ability to communicate complex engineering ethics to different demographics.",
        "It shows my development in audience-centered design, proving I can adjust technical jargon, tone, and visual layout depending on whether the reader is a high school student or an industry expert.",
        "This challenged me to synthesize peer-reviewed research into highly accessible, visual formats.",
        "This is my best visual communication work, as the layout is clean, professional, and utilizes graphics that actively support the text rather than just decorating it."
      ],
    },
    {
      title: "Showcase 4: Physics-Math-Tool (C++)",
      type: "Independent Technical Project",
      image: "/github.png",
      desc: [
        "I selected this repository to demonstrate my ability to translate abstract physical and mathematical concepts into clean, documented C++ code.",
        "It highlights my growth in technical communication, specifically using clear variable naming and structured comments so other developers can easily follow my logic.",
        "This pushed me out of my comfort zone by forcing me to design a user experience that was both Clear and Courteous (applying the 7 C's to software design).",
        "This is my best independent coding work because it successfully turns complex logic into a Concrete, highly functional tool."
      ],
    },
  ];

  const interests = [
    {
      title: "Architectural Design & CAD",
      text: "Drawing on my Honours diploma as an Architectural Technician, I utilize engineering design software like AutoCAD and Revit. This discipline requires extreme precision and the ability to visually communicate complex structural logic.",
    },
    {
      title: "Hardware Diagnostic Repair",
      text: "My time as an Apple Care Micro Repair Technician fostered a deep interest in computer hardware. Diagnosing and resolving complex mechanical issues taught me how to communicate technical solutions clearly to non-technical users.",
    },
    {
      title: "Algorithm & Software Development",
      text: "I am passionate about building efficient tools, ranging from interactive web apps to C++ and Java data structures. Writing clean code allows me to practice the ultimate form of technical communication—making complex logic understandable to both machines and other developers.",
    },
  ];

  return (
    <div className="app">
      <nav className="navbar">
        <div className="logo">Aditi Patel</div>
        <div className="nav-links">
          <a href="#about">About</a>
          <a href="#showcase">Showcase</a>
          <a href="#reflection">Reflection</a>
          <a href="#linkedin">LinkedIn</a>
          <a href="#contact">Contact</a>
        </div>
      </nav>

      <section className="hero">
        <div className="hero-left" style={{ width: '60%', padding: '40px', display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center' }}>
          <p className="portfolio-label">ENG 2003 COMMUNICATION PORTFOLIO</p>
          
          <h1 style={{ 
            fontSize: "clamp(28px, 5.5vw, 60px)", 
            lineHeight: "1.1", 
            marginTop: "10px", 
            width: '100%',
            whiteSpace: 'nowrap' 
          }}>
            Hi, I&apos;m <span style={{ color: "#f2c400" }}>Aditi Patel</span>
          </h1>

          <p className="subtitle" style={{ fontSize: 'clamp(18px, 3vw, 24px)', maxWidth: '90%' }}>
            Honours Computer Engineering Student | Architectural Technician | Hardware Enthusiast
          </p>
          
          <p className="intro" style={{ maxWidth: '85%', margin: '0 auto 28px auto', fontSize: '18px' }}>
            This portfolio highlights my communication growth through ENG 2003, showcasing how my multidisciplinary background in hardware repair, architectural design, and software development translates into effective, audience-focused professional communication.
          </p>

          <div className="skills" style={{ justifyContent: 'center' }}>
            {skills.map((skill) => (
              <span key={skill} className="skill">
                {skill}
              </span>
            ))}
          </div>

          <div className="hero-buttons" style={{ justifyContent: 'center' }}>
            <a href="#showcase" className="primary-btn">
              View My Work
            </a>
            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>
        </div>

        <div className="hero-right" style={{ width: '40%' }}>
          <div className="yellow-shape"></div>
          <div className="image-card">
            <img
              src="/photo.jpg"
              alt="Aditi Patel"
            />
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          Hi, I'm Aditi Patel, a second-year Honours Computer Engineering student at York University. Holding an additional Honours diploma as an Architectural Technician, my background uniquely blends hardware troubleshooting—gained as a former Apple Care Micro Repair Technician—with complex structural design and software development. 
        </p>
        <p>
          This website serves as my ENG 2003 Communication Portfolio. Throughout this course, I have improved my ability to organize ideas, explain complex technical systems clearly, and communicate effectively for different audiences. I have learned that successful engineering relies heavily on the 7 C's of communication, particularly the importance of being clear, concise, and courteous when structuring professional messages.
        </p>
      </section>

      <section id="showcase" className="section">
        <h2>Showcase</h2>
        <p className="section-intro">
          A curated selection of my best academic and technical communication work from ENG 2003 and the 2025-2026 academic year.
        </p>

        <div className="card-grid">
          {showcaseItems.map((item) => (
            <div className="card" key={item.title}>
              <div className="card-image" style={{ padding: 0, overflow: 'hidden' }}>
                <img 
                  src={item.image} 
                  alt={item.title} 
                  style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'top' }} 
                />
              </div>
              <p className="card-type">{item.type}</p>
              <h3>{item.title}</h3>
              <p style={{ fontStyle: 'italic', fontSize: '0.9rem', color: '#f2c400', marginBottom: '10px' }}>
                Reflection Checklist:
              </p>
              <ol style={{ textAlign: 'left', paddingLeft: '20px', margin: '0', color: '#d4d4d4', fontSize: '15px', lineHeight: '1.6' }}>
                {item.desc.map((point, index) => (
                  <li key={index} style={{ marginBottom: '10px' }}>
                    {point}
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Uniquely Tailored: Passion Projects</h2>
        <p className="section-intro" style={{ marginBottom: "2rem" }}>
          Exploring how my personal hobbies develop transferable engineering and communication skills.
        </p>
        <div className="card-grid">
          {interests.map((item) => (
            <div className="card" key={item.title}>
              <div className="interest-box" style={{ height: '4px', backgroundColor: '#f2c400', marginBottom: '1rem', width: '40px' }}></div>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="reflection" className="section">
        <h2>Final Reflection</h2>
        <div className="reflection-grid">
          <div className="reflection-box">
            <h3>Part A — Course Experience</h3>
            <p>
              My overall experience in ENG 2003 has been highly transformative, shifting my perspective on engineering from purely technical problem-solving to audience-centered communication. Initially, I expected the course to focus strictly on grammar and formatting for lab reports. However, it far exceeded my expectations by diving into the psychology of how technical information is received. 
            </p>
            <p style={{ marginTop: '10px' }}>
              The most useful content for me was learning the 7 C's of Communication. For example, applying the principle of being "Concise" helped me trim unnecessary jargon from my IBM cover letter, making my multidisciplinary background in hardware repair and AutoCAD much clearer to a recruiter. Another example of useful content was the focus on document design; learning how to use whitespace and headings directly improved the readability of my AI Safety Brochure.
            </p>
            <p style={{ marginTop: '10px' }}>
              The topic I found most interesting was the Axioms of Communication, specifically the concept that "one cannot not communicate." This was a breakthrough moment for me. It made me realize that even the visual layout of my C++ Physics-Math-Tool code or the background environment during my VidCruiter interview were actively communicating my level of professionalism, even when I wasn't speaking. Using the Gibbs Reflective Cycle to evaluate my work this semester, I recognize that my initial feelings of apprehension toward public speaking have transitioned into a structured, analytical approach to presenting information.
            </p>
          </div>

          <div className="reflection-box">
            <h3>Part B — Professional Growth</h3>
            <p>
              My development as a communicator has grown significantly, particularly in my ability to tailor complex information to diverse audiences. Before ENG 2003, my communication was highly rigid and overly technical, heavily influenced by my diagnostic work at Apple Care where precision was prioritized over accessibility. 
            </p>
            <p style={{ marginTop: '10px' }}>
              Through this course, the communication skill I improved the most was audience adaptation. For instance, when designing the AI Safety Brochure, I successfully translated dense IEEE research into an engaging, "Clear" and "Concrete" format suitable for high school students. A second example of my growth is my persuasive writing; crafting the formal cover letter taught me how to extract forward-looking value from my past experiences rather than just listing facts. A third example is my non-verbal communication, which improved drastically through the video interview assignment, where I learned to establish ethos through eye contact and pacing. 
            </p>
            <p style={{ marginTop: '10px' }}>
              The skill I still need to work on is extemporaneous speaking. While I excel at prepared documents, I occasionally rely on vocal fillers when formulating technical answers on the spot. Moving forward, this course has permanently changed my approach to engineering practice. I now understand that a C++ algorithm or an AutoCAD structural layout is useless if I cannot persuasively and clearly communicate its value to stakeholders. Good engineering is not just about making things work; it is about ensuring the audience understands how and why they work.
            </p>
          </div>
        </div>
      </section>

      <section id="linkedin" className="section">
        <h2>Professional Network</h2>
        <p>
          Connect with me to see my full professional history, skills, and endorsements.
        </p>
        <a
          className="primary-btn linkedin-btn"
          href="https://www.linkedin.com/in/aditi-patel/" 
          target="_blank"
          rel="noreferrer"
        >
          View My LinkedIn
        </a>
      </section>

      <section id="contact" className="section contact-section">
        <h2>Contact</h2>
        <p>
          Email: adeepatel9@gmail.com <br /> 
          GitHub: github.com/adeepatel9-web
        </p>

        <div className="hero-buttons center-buttons">
          <a className="primary-btn" href="mailto:adeepatel9@gmail.com">
            Email Me
          </a>
          <a
            className="secondary-btn"
            href="https://github.com/adeepatel9-web" 
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>
        </div>
      </section>
    </div>
  );
}

export default App;