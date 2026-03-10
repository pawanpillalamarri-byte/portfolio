import { Code, BookOpen, Target, Users } from "lucide-react";

const highlights = [
  { icon: Code, title: "Python Enthusiast", desc: "Passionate about learning Python and building applications" },
  { icon: BookOpen, title: "Continuous Learner", desc: "Always exploring new coding concepts and technologies" },
  { icon: Target, title: "Goal-Oriented", desc: "Focused on building strong skills for a software career" },
  { icon: Users, title: "Team Player", desc: "Enjoys collaborating and learning from peers" },
];

const AboutSection = () => {
  return (
    <section id="about" className="py-24 bg-secondary/50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-heading mb-4">About Me</h2>
        <div className="w-16 h-1 bg-accent rounded mb-10" />

        <div className="grid md:grid-cols-2 gap-12">
          <div className="space-y-5 text-muted-foreground leading-relaxed">
            <p>
              I'm Pillalamarri Pavanteja, a B.Tech student currently in my third year at Vardhaman College of Engineering. I'm passionate about programming — particularly Python — and I'm working toward building a strong foundation in software development.
            </p>
            <p>
              I believe in the power of continuous learning. Every day I try to push my boundaries, whether it's solving coding challenges, exploring machine learning concepts, or building small projects that strengthen my skills.
            </p>
            <p>
              My goal is to become a skilled software developer who can contribute meaningfully to impactful products and teams.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {highlights.map((h) => (
              <div
                key={h.title}
                className="rounded-xl bg-background border border-border p-5 hover:shadow-md transition-shadow"
              >
                <h.icon size={24} className="text-accent mb-3" />
                <h3 className="font-semibold text-sm mb-1">{h.title}</h3>
                <p className="text-xs text-muted-foreground">{h.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
