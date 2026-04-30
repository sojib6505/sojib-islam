import ecoBanglaImg from "../assets/projects/eco_bangla.png";
import dragonNewsImg from "../assets/projects/dragon_news.png";
import e_commerce from "../assets/projects/e-commerce.png";
import { ArrowUpRight } from "lucide-react";
import { FaGithub, FaServer } from "react-icons/fa";
import { AnimatedBorderButton } from "../components/AnimatedBorderButton";

const projects = [
  {
    name: "EcoBangla Adventure",
    image: ecoBanglaImg,
    description:
      "A modern eco-tourism website showcasing Bangladesh’s natural beauty with a clean UI and smooth user experience..",
    tech: ["React", "Tailwind", "Firebase"],
    live: "https://eco-bangla-adventure.web.app/",
    github: "https://github.com/sojib6505/eco-bangla-adventure",
  },
   {
    name: "E-commerce Website",
    image: e_commerce,
    description: `KAELORA is a responsive fashion eCommerce website with modern UI, product browsing, and secure order features `,
    tech: ["React", "Tailwind", "NodeJS", "Express", "Mongodb"],
    live: "https://caelora-ui.vercel.app/",
    github: "https://github.com/sojib6505/caelora_ui",
    github2: "https://github.com/sojib6505/kaelora_server",
  },
  {
    name: "Dragon News – News Portal",
    image: dragonNewsImg,
    description: "A news portal website with real-time updates and a clean UI.",
    tech: ["React", "Firebase", "Tailwind"],
    live: "https://the-dragon-news-b022c.web.app/category/1",
    github: "https://github.com/sojib6505/the-dragon-news",
  }
 
];

export default function Projects() {
  return (
    <section id="projects" className="py-20 relative overflow-hidden">
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10"> 
      {/* section header */}
      <div className="text-center mx-auto max-w-3xl mb-16">
        <span className="text-secondary-foreground text-sm font-medium tracking-wider uppercase animate-fade-in">Featured Work</span>
        <h2 className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-deley-100 text-secondary-foreground">Projects that 
            <span className="font-serif italic font-normal text-white"> make an impact.</span>
        </h2>
        <p className="text-muted-foreground animate-fade-in animation-deley-200">
           A selection of my recent work, from complex web applications to innovative tools that solve real-world problems.
        </p>
      </div>
      {/* project grid */}
      <div className="grid md:grid-cols-2 gap-8">
        {projects.map((project,idx)=>(
            <div key={idx} 
            className="group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
            style={{animationDelay: `${(idx + 1)*100}ms`}}
            >
                {/* image */}
                <div className="relative overflow-hidden aspect-video">
                    <img src={project.image} alt={project.name} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />
                </div>
                <div
                 className="absolute inset-0 bg-linear-to-t from-card via-crad/50 to-transparent opacity-60"
                />
                {/* overlay links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ">
                    <a href={project.live} className="p-3 rounded-full glass hover:bg-primary/50 hover:text-primary-foreground transition-all">
                        <ArrowUpRight className="w-5 h-5"/>
                    </a>
                     <a href={project.github} className="p-3 rounded-full glass hover:bg-primary/50 hover:text-primary-foreground transition-all">
                        <FaGithub size={20}/>
                    </a>
                    {project.github2 && 
                      <a href={project.github2} className="p-3 rounded-full glass hover:bg-primary/50 hover:text-primary-foreground transition-all">
                        <FaServer size={20}/>
                    </a>
                    }
                </div>
                {/* content */}
                <div className="p-6 space-y-4">
                    <div className="flex items-center justify-between">
                        <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">{project.name}</h3>
                        <ArrowUpRight 
                         className="w-5 h-5 text-muted-foreground  group-hover:text-primary group-hover:translate-x-1  group-hover:translate-y-1 transition-all"
                        />
                    </div>
                    <p className="text-muted-foreground text-sm">{project.description}</p>
                    <div className="flex flex-wrap gap-2">
                        {project.tech.map((tech,techIdx)=>(
                            <span className="px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground group-hover:border-primary/50 group-hover:text-primary" key={techIdx} >{tech}</span>
                        ))}
                    </div>
                </div>
            </div>
        ))}
      </div>
      {/* animated border btn */}
      <div className="text-center mt-12 animate-fade-in animation-deley-400 hidden">
        <AnimatedBorderButton>
          View All Projects
          <ArrowUpRight className="w-5 h-5"/>
        </AnimatedBorderButton>
      </div>
     </div>
    </section>
  );
}
