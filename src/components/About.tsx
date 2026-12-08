import Section from './Section';

const beats = [
  {
    label: 'What I build',
    text: 'I build data-heavy web platforms and mobile apps, turning business requirements into software. Most of that work lives between the database and the screen — designing data models and REST APIs, building the dashboards that sit on top of them, and integrating third-party services so teams get visibility and control over their workflows.',
  },
  {
    label: 'How I work',
    text: 'From database schema to deployment, I scope, architect, and ship production software — Laravel and AdonisJS on the backend, Next.js and React on the frontend, Flutter when a mobile client is part of the picture. I orchestrate AI coding agents with repo-level contracts and phased task plans to keep delivery fast and consistent.',
  },
  {
    label: 'Outside of work',
    text: 'Outside of coding, I unwind with racing and puzzle games — a fun way to recharge and keep problem-solving sharp.',
  },
];

const facts = [
  { label: 'Focus', value: 'Web platforms · REST APIs · Mobile apps', placeholder: false },
  { label: 'Stack', value: 'Laravel · AdonisJS · Next.js · React · Flutter · MySQL', placeholder: false },
  { label: 'Based in', value: 'Denpasar, Bali', placeholder: false },
];

const About = () => {
  return (
    <Section id="about-me" title="About Me">
      <div className="grid lg:grid-cols-2 gap-12 items-start">
        <div className="space-y-10">
          {beats.map((beat) => (
            <div key={beat.label} className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.2em] text-[var(--accent-ink)]">
                {beat.label}
              </p>
              <p className="text-lg text-[var(--ink-muted)] leading-relaxed">{beat.text}</p>
            </div>
          ))}
        </div>

        <div className="bg-[var(--surface)] rounded-xl shadow-sm p-8 lg:sticky lg:top-28">
          <h3 className="text-xl font-semibold text-[var(--ink)] mb-6">Quick facts</h3>
          <dl className="space-y-5">
            {facts.map((fact) => (
              <div
                key={fact.label}
                className="pb-5 border-b border-[var(--line)] last:border-b-0 last:pb-0"
              >
                <dt className="text-xs font-semibold uppercase tracking-[0.15em] text-[var(--ink-muted)]">
                  {fact.label}
                </dt>
                <dd
                  className={`mt-1.5 ${
                    fact.placeholder ? 'text-[var(--ink-muted)] italic' : 'text-[var(--ink)]'
                  }`}
                >
                  {fact.value}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </Section>
  );
};

export default About;
