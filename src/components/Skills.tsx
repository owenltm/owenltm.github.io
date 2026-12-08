import Section from './Section';
import skillsData from '../data/skills.json';

type Pillar = {
  title: string;
  claims: string[];
  chips: string[];
};

const Chip = ({ label }: { label: string }) => (
  <span className="px-3 py-1 bg-white border border-gray-900 rounded-full text-sm text-gray-900">
    {label}
  </span>
);

const Skills = () => {
  const pillars: Pillar[] = skillsData;

  return (
    <Section id="skills" title="Skills & Technologies">
      <div className="border-t-2 border-gray-900 w-full">
        {pillars.map((pillar, index) => (
          <div
            key={pillar.title}
            className="flex flex-col md:flex-row gap-6 md:gap-12 py-10 border-b-2 border-gray-900"
          >
            <div className="md:w-80 shrink-0">
              <p className="text-sm font-mono text-gray-500 mb-2">
                {String(index + 1).padStart(2, '0')}
              </p>
              <h3 className="text-2xl font-semibold text-gray-900">{pillar.title}</h3>
            </div>
            <div className="flex-1 space-y-5">
              <div className="space-y-2">
                {pillar.claims.map((claim) => (
                  <p key={claim} className="text-lg text-gray-600">
                    {claim}
                  </p>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {pillar.chips.map((chip) => (
                  <Chip key={chip} label={chip} />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
