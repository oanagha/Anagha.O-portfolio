import { ArrowDown, Download } from "lucide-react";
const Hero = () => {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({
      behavior: 'smooth'
    });
  };
  return <section className="min-h-screen flex items-center justify-center section-padding bg-gradient-to-b from-background to-muted/50">
    <div className="container-max text-center">
      <div className="fade-in-up">
        <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6 text-gradient">Hi, I'm Anagha O</h1>
        <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-4xl mx-auto leading-relaxed">Full Stack Developer  | Passionate about building scalable and user-friendly web applications</p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={scrollToProjects} className="btn-hero group">
            View My Work
            <ArrowDown className="ml-2 w-5 h-5 transition-transform group-hover:translate-y-1" />
          </button>
          <a
            href="/Anagha-resume.pdf"
            download="Anagha-Resume"
            className="btn-outline group"
          >
            <Download className="mr-2 w-5 h-5 transition-transform group-hover:translate-y-1" />
            Download Resume
          </a>
        </div>
      </div>

      {/* Floating Animation Elements */}
      <div className="absolute inset-0 -z-10 overflow-hidden pointer-events-none">
        <div className="absolute top-20 left-20 w-32 h-32 bg-primary/10 rounded-full animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-24 h-24 bg-primary/10 rounded-full animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-10 w-16 h-16 bg-primary/10 rounded-full animate-pulse delay-500"></div>
      </div>
    </div>
  </section>;
};
export default Hero;