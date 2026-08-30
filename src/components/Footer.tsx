import { socialLinks } from "@/data/constants";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="w-full py-16 md:py-[120px] bg-surface-lowest border-t border-on-surface/5">
      <div className="max-w-[1440px] mx-auto px-5 md:px-6 flex flex-col md:flex-row justify-between items-center gap-8">
        <a
          href="#"
          className="font-[var(--font-display)] text-xl md:text-2xl font-extrabold tracking-tighter text-on-surface"
        >
          PRINCE EDITING STUDIO
        </a>

        <nav
          className="flex gap-6 font-[var(--font-body)] text-sm flex-wrap justify-center"
          aria-label="Footer social links"
        >
          {socialLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-on-surface-variant hover:text-primary-container transition-colors duration-400"
              target={link.href.startsWith("http") ? "_blank" : undefined}
              rel={
                link.href.startsWith("http")
                  ? "noopener noreferrer"
                  : undefined
              }
            >
              {link.label}
            </a>
          ))}
        </nav>

        <p className="text-on-surface-variant font-[var(--font-body)] text-xs text-center md:text-right">
          © {currentYear} PRINCE EDITING STUDIO. ALL RIGHTS RESERVED.
        </p>
      </div>
    </footer>
  );
}
