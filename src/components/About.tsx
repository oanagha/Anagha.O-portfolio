import { Code, Database, Globe, Layers, Server, Smartphone, GitBranch, Palette, Terminal, FileCode, Flame, Boxes } from "lucide-react";
import profile from "../assets/me.jpg"

const About = () => {
  const skills = [{
    name: "HTML",
    icon: FileCode
  }, {
    name: "React",
    icon: Code
  }, {
    name: "JavaScript",
    icon: Terminal
  }, {
    name: "TypeScript",
    icon: Terminal
  }, {
    name: "GitHub",
    icon: GitBranch
  }, {
    name: "Bootstrap",
    icon: Layers
  }, {
    name: "React Bootstrap",
    icon: Layers
  }, {
    name: "Firebase",
    icon: Flame
  }, {
    name: "MongoDB",
    icon: Database
  }, {
    name: "Node.js",
    icon: Server
  }, {
    name: "Express.js",
    icon: Globe
  }, {
    name: "Tailwind CSS",
    icon: Palette
  }, {
    name: "CSS",
    icon: Palette
  }, {
    name: "Shadcn",
    icon: Boxes
  }];
  return <section className="section-padding bg-muted/30" id="about">
      <div className="container-max">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Profile Photo */}
          <div className="flex justify-center lg:justify-start fade-in-up">
            <div className="relative group">
              {/* Animated background rings */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-primary via-blue-500 to-purple-600 p-1 animate-spin-slow">
                <div className="w-full h-full rounded-full bg-background"></div>
              </div>
              <div className="absolute -inset-2 rounded-full bg-gradient-to-r from-primary/30 via-blue-500/30 to-purple-600/30 blur-lg animate-pulse"></div>
              
              {/* Main photo container */}
              <div className="relative w-80 h-80 rounded-full overflow-hidden border-4 border-background shadow-2xl transform transition-all duration-500 group-hover:scale-105 group-hover:shadow-3xl">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent"></div>
                <img src={profile} alt="Anagha O. - MERN Stack Developer" className="w-full h-full object-cover filter brightness-110 contrast-105 transition-all duration-500 group-hover:brightness-125" />
                {/* Overlay gradient */}
                <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>
              
              {/* Floating code icon */}
              <div className="absolute -bottom-4 -right-4 w-24 h-24 bg-gradient-to-br from-primary to-primary/80 rounded-full flex items-center justify-center shadow-lg transform transition-all duration-300 group-hover:scale-110 group-hover:shadow-xl animate-bounce-subtle">
                <Code className="w-12 h-12 text-primary-foreground" />
              </div>
              
              {/* Professional badge */}
              
            </div>
          </div>

          {/* About Content */}
          <div className="fade-in-up stagger-delay-1">
            <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-8 text-gradient">
              About Me
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              I am currently working as a Full Stack Developer Intern at Geesesquads. Prior to this, I completed a MEARN Stack development internship at Luminar Technolab, where I gained hands-on experience in full-stack web development. I hold a Bachelor's degree in Computer Science from Calicut University.
            </p>

            {/* Skills Grid */}
            <div className="fade-in-up stagger-delay-2">
              <h3 className="font-playfair text-2xl font-semibold mb-6">Skills & Technologies</h3>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {skills.map((skill, index) => {
                const Icon = skill.icon;
                return <div key={skill.name} className="skill-badge" style={{
                  animationDelay: `${index * 100}ms`
                }}>
                      <Icon className="w-4 h-4" />
                      <span>{skill.name}</span>
                    </div>;
              })}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>;
};
export default About;