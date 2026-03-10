import { ExternalLink, Github } from "lucide-react";

const ProjectsSection = () => {
  return (
    <section id="projects" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-heading mb-4">Projects</h2>
        <div className="w-16 h-1 bg-accent rounded mb-10" />

        <div className="rounded-2xl bg-card border border-border p-8 md:p-10 hover:shadow-lg transition-shadow">
          <span className="text-xs font-medium text-accent uppercase tracking-wider">Mini Project</span>
          <h3 className="text-2xl font-heading mt-2 mb-4">ML Fraudulent Detection — Fake Job Detection</h3>
          <p className="text-muted-foreground leading-relaxed mb-6">
            This project focuses on detecting fake job offers using machine learning techniques. The goal is to help job seekers identify fraudulent job postings and avoid scams. The system analyzes job-related information and identifies patterns that indicate whether a job offer might be fake.
          </p>

          <div className="flex flex-wrap gap-2 mb-6">
            {["Machine Learning", "Python", "Data Analysis", "Research Paper"].map((t) => (
              <span key={t} className="text-xs bg-secondary px-3 py-1 rounded-full font-medium">
                {t}
              </span>
            ))}
          </div>

          <ul className="text-sm text-muted-foreground space-y-1.5 mb-6 list-disc pl-5">
            <li>Built using Machine Learning tools</li>
            <li>Focused on identifying fake job recruitment messages</li>
            <li>Research paper prepared and submitted</li>
            <li>Project successfully evaluated</li>
          </ul>

          <div className="flex gap-3">
            <a
              href="https://github.com/pawanpillalamarri-byte"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-secondary transition-colors"
            >
              <Github size={16} /> GitHub
            </a>
            <a
              href="#"
              className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-medium hover:bg-secondary transition-colors"
            >
              <ExternalLink size={16} /> Documentation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ProjectsSection;
