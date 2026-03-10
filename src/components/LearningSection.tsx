import { Rocket, Brain, BarChart3, Code2 } from "lucide-react";

const current = [
  { icon: Code2, label: "Python Programming" },
  { icon: Rocket, label: "Software Development" },
  { icon: Brain, label: "Machine Learning Concepts" },
  { icon: BarChart3, label: "Problem Solving with Code" },
];

const future = ["AI & Machine Learning", "Software Development", "Data Analysis"];

const LearningSection = () => {
  return (
    <section className="py-24 bg-secondary/50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-heading mb-4">Currently Learning</h2>
        <div className="w-16 h-1 bg-accent rounded mb-10" />

        <div className="grid md:grid-cols-2 gap-12">
          <div>
            <h3 className="text-lg font-semibold mb-6">Expanding My Skills</h3>
            <div className="grid grid-cols-2 gap-4">
              {current.map((c) => (
                <div
                  key={c.label}
                  className="rounded-xl bg-background border border-border p-5 hover:shadow-md transition-shadow flex flex-col items-start gap-3"
                >
                  <c.icon size={22} className="text-accent" />
                  <span className="text-sm font-medium">{c.label}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold mb-6">Future Interests</h3>
            <div className="space-y-3">
              {future.map((f) => (
                <div
                  key={f}
                  className="rounded-xl bg-background border border-border p-5 flex items-center gap-3 hover:shadow-md transition-shadow"
                >
                  <div className="w-2 h-2 rounded-full bg-accent" />
                  <span className="text-sm font-medium">{f}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default LearningSection;
