import { GraduationCap } from "lucide-react";

const education = [
  {
    degree: "B.Tech (Bachelor of Technology)",
    school: "Vardhaman College of Engineering",
    period: "2023 – Present (3rd Year)",
    score: "CGPA: 8.0",
  },
  {
    degree: "Intermediate (Class 11 & 12)",
    school: "Narayana Junior College",
    period: "2021 – 2023",
    score: "964 Marks",
  },
  {
    degree: "Secondary School (10th Grade)",
    school: "Indian Public School",
    period: "2021",
    score: "GPA: 10.0",
  },
];

const EducationSection = () => {
  return (
    <section id="education" className="py-24">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-heading mb-4">Education</h2>
        <div className="w-16 h-1 bg-accent rounded mb-10" />

        <div className="relative border-l-2 border-border ml-4 space-y-10">
          {education.map((e, i) => (
            <div key={i} className="relative pl-8">
              <div className="absolute -left-[13px] top-1 w-6 h-6 rounded-full bg-accent flex items-center justify-center">
                <GraduationCap size={14} className="text-accent-foreground" />
              </div>
              <div className="rounded-xl bg-card border border-border p-6 hover:shadow-md transition-shadow">
                <span className="text-xs font-medium text-accent">{e.period}</span>
                <h3 className="text-lg font-semibold mt-1">{e.degree}</h3>
                <p className="text-sm text-muted-foreground">{e.school}</p>
                <span className="inline-block mt-2 text-sm font-medium bg-secondary px-3 py-1 rounded-full">
                  {e.score}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default EducationSection;
