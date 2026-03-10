import { ArrowRight, Download } from "lucide-react";
import profileImg from "@/assets/profile.jpg";

const HeroSection = () => {
  return (
    <section id="home" className="min-h-screen flex items-center pt-16">
      <div className="max-w-6xl mx-auto px-6 py-20 w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="order-2 md:order-1 space-y-6">
            <p className="text-muted-foreground text-lg">Hello! I'm</p>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-heading leading-[1.1] tracking-tight font-bold">
              Pillalamarri Pavanteja
            </h1>
            <p className="text-xl md:text-2xl text-muted-foreground font-medium">
              Aspiring Software Developer | Python Enthusiast | B.Tech Student
            </p>
            <p className="text-3xl md:text-4xl font-heading leading-tight mt-2">
              Designing{" "}
              <span className="text-accent">software</span>{" "}
              solutions with passion
            </p>
            <p className="text-muted-foreground max-w-lg leading-relaxed">
              B.Tech student passionate about Python and software development. Learning today, building tomorrow.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-full bg-primary text-primary-foreground px-6 py-3 text-sm font-medium hover:bg-primary/90 transition-colors"
              >
                View Portfolio <ArrowRight size={16} />
              </a>
              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:bg-secondary transition-colors"
              >
                Contact Me
              </a>
              <a
                href="#"
                className="inline-flex items-center gap-2 rounded-full border border-border px-6 py-3 text-sm font-medium hover:bg-secondary transition-colors"
              >
                <Download size={16} /> Resume
              </a>
            </div>
          </div>
          <div className="order-1 md:order-2 flex justify-center">
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-full overflow-hidden border-4 border-secondary shadow-lg">
              <img
                src={profileImg}
                alt="Pillalamarri Pavanteja"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
