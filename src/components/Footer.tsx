import { Heart, ArrowUp } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <footer className="bg-gradient-to-b from-gray-900 to-black text-gray-300 py-12">
      <div className="container mx-auto px-6">
        {/* Top Section */}
        <div className="flex flex-col md:flex-row items-center justify-between">
          {/* Info */}
          <div className="text-center md:text-left mb-6 md:mb-0">
            <h3 className="font-playfair text-3xl font-bold text-white mb-2">
              Anagha O
            </h3>
            <p className="text-gray-400 max-w-md">
              Full Stack Developer | Passionate about building clean, 
              scalable, and user-friendly applications.
            </p>
            <p className="text-gray-500 mt-3 text-sm">
              Currently available for freelance & full-time opportunities.  
              Let’s create something amazing together.
            </p>
            <p className="text-gray-500 mt-1 text-sm ">
              Based in Calicut, Kerala • Open to remote work worldwide.!
            </p>
          </div>

          {/* Scroll to Top */}
          <button
            onClick={scrollToTop}
            className="p-3 bg-primary rounded-full hover:scale-110 transition-transform"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-5 h-5 text-primary-foreground" />
          </button>
        </div>

        {/* Bottom Section */}
        <div className="mt-10 pt-6 border-t border-gray-700 text-center text-gray-500">
          <p className="flex items-center justify-center gap-1">
            Made with <Heart className="w-4 h-4 text-red-500" /> by Anagha O
          </p>
          <p className="mt-2 text-sm">© 2025 All Rights Reserved</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
