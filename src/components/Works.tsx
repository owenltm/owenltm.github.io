import Section from './Section';
import projectsData from '../data/projects.json';
import Image from 'next/image';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  imageUrl?: string | null;
  index: number;
}

const Chips = ({ technologies }: { technologies: string[] }) => (
  <div className="flex flex-wrap gap-2">
    {technologies.map((tech) => (
      <span
        key={tech}
        className="px-3 py-1 bg-[var(--surface-2)] rounded-full text-sm text-[var(--ink)]"
      >
        {tech}
      </span>
    ))}
  </div>
);

const ProjectCard = ({ title, description, technologies, imageUrl, index }: ProjectCardProps) => (
  <article className="bg-[var(--surface)] rounded-xl shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all duration-200 overflow-hidden flex flex-col">
    {imageUrl && (
      <div className="p-3">
        <div className="relative aspect-[16/9] bg-[var(--surface-2)] rounded-lg overflow-hidden">
          <Image
            src={imageUrl}
            alt={title}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-contain"
          />
        </div>
      </div>
    )}
    <div className={`px-6 pb-6 space-y-3 ${imageUrl ? '' : 'pt-6'}`}>
      <div className="flex items-start justify-between gap-4">
        <h3 className="text-xl font-semibold text-[var(--ink)]">{title}</h3>
        <span className="pt-1 font-mono text-xs text-[var(--accent-ink)]">
          {String(index + 1).padStart(2, '0')}
        </span>
      </div>
      <p className="text-sm text-[var(--ink-muted)] leading-relaxed">{description}</p>
      <Chips technologies={technologies} />
    </div>
  </article>
);

const Works = () => {
  const projects: Omit<ProjectCardProps, 'index'>[] = projectsData;

  return (
    <Section id="works" title="Recent Works">
      <div className="grid lg:grid-cols-2 gap-6 w-full">
        {projects.map((project, index) => (
          <ProjectCard key={project.title} index={index} {...project} />
        ))}
      </div>
    </Section>
  );
};

export default Works;
