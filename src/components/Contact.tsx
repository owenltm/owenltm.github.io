import Section from './Section';
import { socials } from '../data/socials';

const Contact = () => {
  return (
    <Section id="contact" title="Contact">
      <div className="w-full">
        <p className="text-lg text-[var(--ink-muted)] max-w-2xl mb-10">
          Open to full-stack roles and interesting projects, here is the fastest way to reach me:
        </p>
        <div className="grid sm:grid-cols-3 gap-4">
          {socials.map(({ label, value, href, Icon }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-[var(--surface)] rounded-xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <span className="shrink-0">
                <Icon />
              </span>
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                  {label}
                </span>
                <span className="block truncate text-[var(--ink)]">{value}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Contact;
