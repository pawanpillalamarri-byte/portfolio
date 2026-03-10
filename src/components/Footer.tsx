import { Github, Linkedin, Mail } from "lucide-react";

const Footer = () => {
  return (
    <footer className="border-t border-border py-10">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-4">
        <p className="text-sm text-muted-foreground">
          © 2026 Pillalamarri Pavanteja — Portfolio
        </p>
        <div className="flex items-center gap-4">
          {[
            { icon: Github, href: "https://github.com/pawanpillalamarri-byte" },
            { icon: Linkedin, href: "https://www.linkedin.com/in/pawanpillalamarri/" },
            { icon: Mail, href: "mailto:pawanpillalamarri@gmail.com" },
          ].map((s) => (
            <a
              key={s.href}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="p-2 rounded-full border border-border text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
            >
              <s.icon size={16} />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
};

export default Footer;
