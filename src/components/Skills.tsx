import Section from './Section';
import skillsData from '../data/skills.json';

type Pillar = {
  title: string;
  claims: string[];
  chips: string[];
};

const Chip = ({ label }: { label: string }) => (
  <span className="px-3 py-1 bg-[var(--surface-2)] rounded-full text-sm text-[var(--ink)]">
    {label}
  </span>
);

const Skills = () => {
  const pillars: Pillar[] = skillsData;

  return (
    <Section id="skills" title="Skills & Technologies">
      <div className="bg-[var(--surface)] rounded-xl shadow-sm overflow-hidden divide-y divide-[var(--line)] w-full">
        {pillars.map((pillar, index) => (
          <div
            key={pillar.title}
            className="grid md:grid-cols-[3rem_1fr_16rem] gap-x-8 gap-y-3 p-6 md:p-8 hover:bg-black/[0.02] transition-colors"
          >
            <span className="font-mono text-xl text-[var(--accent-ink)]">
              {String(index + 1).padStart(2, '0')}
            </span>
            <div>
              <h3 className="text-lg font-semibold text-[var(--ink)]">{pillar.title}</h3>
              <div className="mt-1 space-y-1">
                {pillar.claims.map((claim) => (
                  <p key={claim} className="text-sm text-[var(--ink-muted)]">
                    {claim}
                  </p>
                ))}
              </div>
            </div>
            <div className="flex flex-wrap gap-2 md:justify-end md:content-start">
              {pillar.chips.map((chip) => (
                <Chip key={chip} label={chip} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
