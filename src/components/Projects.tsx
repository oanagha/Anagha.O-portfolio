import { Database, Globe, Smartphone, BarChart3 } from "lucide-react";

const Projects = () => {
  const projects = [
    {
      title: "Library Management App",
      description: "Full-stack application with MongoDB, Express, and Node.js for browsing, adding, updating, and deleting books, with a responsive frontend.",
      icon: Database,
      technologies: ["MongoDB", "Express.js", "Node.js", "React","JavaScript"]
    },
    {
      title: "Frontend Clone of Boat Website",
      description: "Responsive front-end clone using HTML, CSS, and Bootstrap, replicating the modern design and user experience.",
      icon: Globe,
      technologies: ["HTML", "CSS", "Bootstrap", "JavaScript"]
    },
    {
      title: "Asset Manager",
      description: "Platform for asset rental, user assignment, and revenue tracking using Firebase, Express, and Node.js with a dynamic dashboard.",
      icon: BarChart3,
      technologies: ["Firebase", "Express.js", "Node.js", "React","Tailwind CSS"]
    },
    {
      title: "Staffing (Employee Handling CRM)",
      description: "Lightweight CRM for managing staff profiles, roles, and daily operations with a responsive UI and efficient workflow management.",
      icon: Smartphone,
      technologies: ["React", "Node.js", "Firebase", "Express.js","Tailwind CSS"]
    }
  ];

  return (
    <section className="section-padding bg-muted/30" id="projects">
      <div className="container-max">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4 text-gradient">
            Featured Projects
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            A showcase of my recent work in full-stack development and web applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, index) => {
            const Icon = project.icon;
            return (
              <div 
                key={index} 
                className={`project-card fade-in-up ${index % 2 === 1 ? 'stagger-delay-1' : ''}`}
              >
                {/* Project Image Placeholder */}
                <div className="h-48 bg-gradient-to-br from-primary/10 to-primary/20 flex items-center justify-center">
                  <Icon className="w-16 h-16 text-primary" />
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {project.description}
                  </p>
                  
                  {/* Technologies */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {project.technologies.map((tech) => (
                      <span 
                        key={tech}
                        className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Projects;