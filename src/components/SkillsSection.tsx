const techSkills = [
  { name: "Python", level: 75 },
  { name: "C Programming", level: 60 },
  { name: "Java", level: 50 },
];

const softSkills = [
  "Problem Solving",
  "Logical Thinking",
  "Continuous Learning",
  "Team Collaboration",
];

const codingProfiles = [
  {
    name: "GitHub",
    link: "https://github.com/pawanpillalamarri-byte",
  },
  {
    name: "LeetCode",
    link: "https://leetcode.com/",
  },
  {
    name: "HackerRank",
    link: "https://www.hackerrank.com/",
  },
  {
    name: "CodeChef",
    link: "https://www.codechef.com/",
  },
];

const SkillsSection = () => {
  return (
    <section id="skills" className="py-24 bg-secondary/50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-4xl md:text-5xl font-heading mb-4">Skills</h2>
        <div className="w-16 h-1 bg-accent rounded mb-10" />

        <div className="grid md:grid-cols-2 gap-12">
          
          {/* Programming Skills */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Programming</h3>

            <div className="space-y-5">
              {techSkills.map((s) => (
                <div key={s.name}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-sm font-medium">{s.name}</span>
                    <span className="text-xs text-muted-foreground">
                      {s.level}%
                    </span>
                  </div>

                  <div className="w-full h-2 rounded-full bg-border">
                    <div
                      className="h-2 rounded-full bg-accent transition-all duration-700"
                      style={{ width: `${s.level}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Soft Skills + Coding Profiles */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Soft Skills</h3>

            <div className="flex flex-wrap gap-3 mb-8">
              {softSkills.map((s) => (
                <span
                  key={s}
                  className="rounded-full bg-background border border-border px-5 py-2.5 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  {s}
                </span>
              ))}
            </div>

            {/* Coding Profiles */}
            <h3 className="text-lg font-semibold mb-4">Coding Profiles</h3>

            <div className="flex flex-wrap gap-3">
              {codingProfiles.map((profile) => (
                <a
                  key={profile.name}
                  href={profile.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-border px-5 py-2 text-sm font-medium hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  {profile.name}
                </a>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
};

export default SkillsSection;
