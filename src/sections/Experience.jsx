const experiences = [
  {
    period: "2025 — 3 Months",
    role: "Web Development & Professional Web Design",
    company: "Creative IT Institute",
    description:
      "Completed a 3-month industrial attachment program focused on professional web development and design. Worked on real-world projects and gained hands-on experience in modern web technologies.",
    technologies: ["HTML", "CSS", "JavaScript", "React", "Web Design"],
    current: false,
  },
  {
    period: "2026",
    role: "Freelance Web Developer",
    company: "Kaelora",
    description:
      "Developed a fully functional e-commerce website for a local business client acquired through Facebook. Handled everything from design to deployment including product listing, cart, and checkout features.",
    technologies: [
      "HTML",
      "Tailwind",
      "React",
      "Node.js",
      "Express",
      "MongoDB",
    ],
    current: false,
  },
];

export default function Experience() {
  return (
    <section id="experience" className="py-20 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-3xl -translate-y-1/2"></div>
      <div className="container mx-auto relative px-6 z-10">
        {/* section header */}
        <div className="max-w-3xl mb-16">
          <span className="text-secondary-foreground text-sm uppercase font-medium tracking-wider animate-fade-in">
            Career Journey
          </span>
          <h2 className="text-4xl text-primary md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-deley-100">
            Experience that{" "}
            <span className="text-white italic font-serif font-normal">
              {" "}
              speaks volumes.
            </span>
          </h2>
          <p className="text-muted-foreground animate-fade-in animation-deley-200">
            A self-driven developer with hands-on experience in building web
            solutions — from personal projects to freelance work.
          </p>
        </div>
        {/* Timeline */}
        <div className="relative">
           <div className="timeline-glow absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5 bg-linear-to-b from-primary/70 via-primary/30 to-transparent md:-translate-x-1/2 shadow-[0_0_25px_rgba(32,178,166,0.8)]"></div>
           {/* Experience items would go here */}
           <div className="space-y-12">
            {experiences.map((exp,idx)=>(
              <div key={idx} 
              className="relative grid md:grid-cols-2 gap-8 animate-fade-in"
              style={{animationDelay: `${(idx + 1)*150}ms`}}
              >
                {/* timeline dot */}
                <div className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary rounded-full -translate-x-1/2 ring-4 ring-background z-10">

                </div>
                {/* content */}
                <div className={`pl-8 md:pl-0 ${idx % 2 === 0 ? "md:pr-16 md:text-right" : "md:col-start-2 md:pl-16"}`}>
                  <div className={`glass p-6 rounded-2xl border border-primary/30 hover:border-primary/60 transition-all duration-500`}>
                    <span className="text-sm text-primary font-medium">
                      {exp.period}
                    </span>
                    <h3 className="text-sm font-semibold mt-2">{exp.role}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                    <p className="text-sm text-muted-foreground mt-4">{exp.description}</p>
                    <div className={`flex flex-wrap gap-2 mt-4 ${idx % 2 === 0 ? "md:justify-end":""}`}>
                      {exp.technologies.map((tech,techIdx)=>(
                        <span className="px-3 py-2 bg-surface text-xs rounded-full text-muted-foreground" key={techIdx}>{tech}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
           </div>
        </div>
      </div>
    </section>
  );
}
