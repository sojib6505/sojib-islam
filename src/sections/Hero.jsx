import { ArrowRight, Download, ChevronDown } from "lucide-react";
import { Button } from "../components/Button";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";
import { BsGithub, BsInstagram, BsLinkedin } from "react-icons/bs";

const skills = [
  "HTML",
  "CSS",
  "Tailwind CSS",
  "JavaScript",
  "React",
  "Firebase",
  "Next.js",
  "Node.js",
  "Git",
  "Express.js",
  "MongoDB",
  "daisyUI",
];

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* background */}
      <div className="absolute inset-0 ">
        <img
          src="/hero-bg.jpg"
          alt="hero image"
          className="w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-linear-to-b  from-background/20 via-background/80 to-background "></div>
        {/* Green dot */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(20)].map((_, index) => (
            <div
              key={index}
              className="absolute w-1.5 h-1.5 rounded-full opacity-60"
              style={{
                backgroundColor: "#20B2A6",
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animation: `slow-drift ${15 + Math.random() * 20}s ease-in-out infinite`,
                animationDelay: `${Math.random() * 5}s`,
              }}
            ></div>
          ))}
        </div>
      </div>
      {/* content */}
      <div className="container mx-auto px-6 pt-32 pb-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          {/* left column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <span className="inline-flex items-center px-4 py-2 rounded-full glass text-sm text-primary">
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse" />
                Frontend web developer
              </span>
            </div>
            {/* Headline */}
            <div className="space-y-4">
              <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold leading-tight animate-fade-in animation-deley-100">
                Passionate about
                <br />
                <span className="text-primary glow-text">modern digital </span>
                <br />
                <span className="font-serif italic font-normal text-white">
                  experiences
                </span>
              </h1>
              <p className="text-lg text-muted-foreground mx-w-lg animate-fade-in animation-deley-200">
                Hi, I am Sojib Islam. I’m a React and Next.js developer who
                builds modern, responsive, and user-friendly web experiences
                with clean design and powerful functionality.
              </p>
            </div>
            {/* CTA buttons */}
            <div className="flex flex-wrap gap-4 animate-fade-in animation-deley-300">
              <Button
                onClick={() => {
                  document.getElementById("contact")?.scrollIntoView({
                    behavior: "smooth",
                  });
                }}
                size="lg"
              >
                Contact Me <ArrowRight size={20} />{" "}
              </Button>
              <AnimatedBorderButton>
                <Download /> Download CV
              </AnimatedBorderButton>
            </div>
            {/* Social Links */}
            <div className="flex items-center gap-4 animate-fade-in animation-deley-400">
              <span className="text-sm text-muted-foreground">Follow me: </span>
              {[
                {
                  icon: BsLinkedin,
                  href: "https://www.linkedin.com/in/md-sojib-islam-b80a80271",
                },
                { icon: BsGithub, href: "https://github.com/sojib6505" },
                {
                  icon: BsInstagram,
                  href: "https://www.instagram.com/sojib.dev.26/",
                },
              ].map((socila, idx) => (
                <a
                  key={idx}
                  href={socila.href}
                  className="p-2 rounded-full glass hover:bg-primary/10 hover:text-primary transition-all duration-300"
                >
                  {<socila.icon size={20} />}
                </a>
              ))}
            </div>
          </div>
          {/* right column */}
          <div className="relative animate-fade-in animation-deley-300">
            {/* profile images */}
            <div className="relative max-w-md mx-auto">
              <div className="absolute inset-0 rounded-3xl bg-linear-to-br from-primary/30 via-transparent to-primary/10 blur-2xl animate-pulse" />
              <div className="relative glass rounded-3xl p-2 glow-border">
                <img
                  src="/profile_photo.jpg"
                  alt="Sojib Islam"
                  className="w-full aspect-4/5 object-cover rounded-2xl "
                />

                {/* floating badge */}
                <div className="absolute -bottom-4 -right-4 glass rounded-xl px-4 py-3 animate-float">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                    <span className="text-sm font-medium">
                      Avaiable for work
                    </span>
                  </div>
                </div>
                {/* stats badge */}
                <div className="absolute -top-4 -left-4 glass rounded-xl px-4 py-3 animate-float animation-deley-500">
                  <p className="text-xl font-bold text-primary">React</p>
                  <p className="text-lg font-semibold text-muted-foreground">
                    Developer
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
        {/* skills */}
        <div className="mt-20 animate-fade-in animation-deley-600">
          <p className="text-lg font-semibold text-muted-foreground mb-6 text-center">
            Technologies I work with
          </p>
          <div className="relative overflow-hidden">
            <div className="flex animate-marquee ">
              {[...skills, ...skills].map((skill, idx) => (
                <div key={idx} className="shrink-0 px-8 py-4">
                  <span className="text-lg font-semibold text-muted-foreground/50 hover:text-muted-foreground transition-colors ">
                    {skill}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div
        className="absolute bottom-8 left-1/2 -translate-x-1/2 
            animate-fade-in animation-delay-800"
      >
        <a
          href="#about"
          className="flex flex-col items-center gap-2 text-muted-foreground hover:text-primary transition-colors group"
        >
          <span className="text-xs uppercase tracking-wider">Scroll</span>
          <ChevronDown className="w-6 h-6 animate-bounce" />
        </a>
      </div>
    </section>
  );
}
