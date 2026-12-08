import { Mail } from 'lucide-react';
import Section from './Section';

const GithubIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 .5C5.73.5.5 5.73.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56 0-.28-.01-1.02-.02-2-3.2.7-3.88-1.54-3.88-1.54-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.1 11.1 0 0 1 5.8 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.35.78 1.04.78 2.1 0 1.52-.01 2.75-.01 3.12 0 .31.21.68.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.73 18.27.5 12 .5z" />
  </svg>
);

const LinkedinIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={24}
    height={24}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.226.792 24 1.771 24h20.451C23.2 24 24 23.226 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
  </svg>
);

const contacts = [
  {
    label: 'Email',
    value: 'owenlwiantoro01@gmail.com',
    href: 'mailto:owenlwiantoro01@gmail.com',
    icon: <Mail />,
  },
  {
    label: 'GitHub',
    value: 'owenltm',
    href: 'https://github.com/owenltm',
    icon: <GithubIcon />,
  },
  {
    label: 'LinkedIn',
    value: 'Owen Lwiantoro',
    href: 'https://www.linkedin.com/in/owen-lwiantoro-a62a5b192/',
    icon: <LinkedinIcon />,
  },
];

const Contact = () => {
  return (
    <Section id="contact" title="Contact">
      <div className="w-full">
        <p className="text-lg text-[var(--ink-muted)] max-w-2xl mb-10">
          Open to full-stack roles and interesting projects — the fastest way to reach me:
        </p>
        <div className="grid sm:grid-cols-3 gap-4">
          {contacts.map((contact) => (
            <a
              key={contact.label}
              href={contact.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-4 p-5 bg-[var(--surface)] rounded-xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200"
            >
              <span className="shrink-0">{contact.icon}</span>
              <span className="min-w-0">
                <span className="block font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                  {contact.label}
                </span>
                <span className="block truncate text-[var(--ink)]">{contact.value}</span>
              </span>
            </a>
          ))}
        </div>
      </div>
    </Section>
  );
};

export default Contact;
