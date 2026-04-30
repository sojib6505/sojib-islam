import { Code2, Lightbulb, Rocket, Users } from "lucide-react";

const highlights = [
  {
    icon: Code2,
    title: "Clean Code",
    description:
      "Writing organized, readable, and maintainable code that keeps projects scalable and easy to manage.",
  },
  {
    icon: Rocket,
    title: "Performance Optimization",
    description:
      "Improving website speed and efficiency for a smoother browsing experience.",
  },
  {
    icon: Users,
    title: "Collaboration",
    description:
      "Working effectively with teams and clients to turn ideas into successful digital experiences.",
  },
  {
    icon: Lightbulb,
    title: "Innovation",
    description:
      "Exploring creative ideas and modern technologies to build unique and impactful solutions.",
  },
];

export default function About() {
  return (
    <section id="about" className="py-20 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* left column */}
          <div className="space-y-8 ">
            <div className="animate-fade-in">
              <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase">
                About Me
              </span>
            </div>
            <h2 className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-deley-100 text-secondary-foreground ">
              Building the future,
              <span className="font-serif italic font-normal text-white">
                {" "}
                one component at a time
              </span>
            </h2>
            <div className="space-y-4 text-muted-foreground animate-fade-in animation-deley-200">
              <p>
                I’m a frontend developer passionate about creating modern and
                responsive web experiences.
              </p>

              <p>
                I focus on clean design, smooth performance, and writing
                maintainable code that delivers real value.
              </p>

              <p>
                My goal is to build user-friendly interfaces that combine
                creativity, functionality, and great user experience.
              </p>
            </div>

            <div className="glass rounded-2xl p-6 glow-border animate-fade-in animation-deley-300">
              <p className="text-lg font-medium italic text-foreground">
                My mission is to build modern, responsive, and meaningful
                digital experiences that combine clean code, thoughtful design,
                and smooth user interaction. I aim to create websites that are
                not only visually appealing but also functional, fast, and easy
                to use. Through continuous learning and creativity, I strive to
                deliver solutions that make a positive impact and provide real
                value to users.
              </p>
            </div>
          </div>

          {/* right column */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item,idx)=>(
                <div key={idx} className="glass p-6 rounded-2xl animate-fade-in"
                style={{animationDelay: `${(idx + 1)*100}ms`}}>
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 hover:bg-primary/20">
                        <item.icon className="w-6 h-6 text-primary"/>
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                    <p className="text-sm text-muted-foreground">{item.description}</p>
                </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
