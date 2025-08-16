import { Calendar, MapPin, Briefcase } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      company: "Geesesquads",
      position: "Full Stack Developer Intern",
      duration: "Feb 2025 – Present",
      location: "Remote",
      description: "Worked on real-time projects with scalable and maintainable code in a professional team setting. Developed and maintained dynamic web applications leveraging Firebase, Express.js, React, Typescript, Node.js, Shadcn and Tailwind CSS",
      current: true
    },
    {
      company: "Luminar Technolab",
      position: "ME(A)RN Stack Developer Intern",
      duration: "May 2024 – Jan 2025",
      location: "Kerala, India",
      description: "Created responsive front-end designs to optimize user experience. Implemented back-end services to improve functionality. Developed web applications using MongoDB, Express.js, React, Javascript, Node.js and Bootstrap",
      current: false
    }
  ];

  return (
    <section className="section-padding" id="experience">
      <div className="container-max">
        <div className="text-center mb-16 fade-in-up">
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-4 text-gradient">
            Experience
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            My journey in building scalable web applications and gaining real-world development experience
          </p>
        </div>

        <div className="max-w-4xl mx-auto">
          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-primary/30 hidden md:block"></div>
            
            {experiences.map((exp, index) => (
              <div 
                key={index} 
                className={`relative mb-12 fade-in-up ${index === 0 ? '' : 'stagger-delay-1'}`}
              >
                {/* Timeline Dot */}
                <div className="absolute left-6 w-4 h-4 bg-primary rounded-full border-4 border-background hidden md:block"></div>
                
                <div className="md:ml-16">
                  <div className="experience-card">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
                      <div className="flex items-center gap-3 mb-2 md:mb-0">
                        <div className="p-2 bg-primary/10 rounded-lg">
                          <Briefcase className="w-5 h-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="text-xl font-semibold">{exp.position}</h3>
                          <p className="text-primary font-medium">{exp.company}</p>
                        </div>
                        {exp.current && (
                          <span className="px-3 py-1 bg-primary text-primary-foreground text-sm rounded-full font-medium">
                            Current
                          </span>
                        )}
                      </div>
                      
                      <div className="flex flex-col md:items-end gap-1">
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <Calendar className="w-4 h-4" />
                          <span className="text-sm font-medium">{exp.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-muted-foreground">
                          <MapPin className="w-4 h-4" />
                          <span className="text-sm">{exp.location}</span>
                        </div>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground leading-relaxed">
                      {exp.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;