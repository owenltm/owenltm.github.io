import Section from './Section';
import projectsData from '../data/projects.json';
import Image from 'next/image';

interface ProjectCardProps {
  title: string;
  description: string;
  technologies: string[];
  imageUrl?: string | null;
}

const Chips = ({ technologies }: { technologies: string[] }) => (
  <div className="flex flex-wrap gap-2">
    {technologies.map((tech) => (
      <span
        key={tech}
        className="px-3 py-1 bg-white border border-gray-900 rounded-full text-sm text-gray-900"
      >
        {tech}
      </span>
    ))}
  </div>
);

const ProjectCard = ({ title, description, technologies, imageUrl }: ProjectCardProps) => (
  <div className="bg-[#f5f5f5] rounded-lg border-2 border-gray-900 overflow-hidden flex flex-col">
    {imageUrl && (
      <div className="relative aspect-[4/3] bg-white">
        <Image
          src={imageUrl}
          alt={title}
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-contain"
        />
      </div>
    )}
    <div className="p-8 space-y-4">
      <h3 className="text-2xl font-semibold text-gray-900">{title}</h3>
      <p className="text-gray-600 leading-relaxed">{description}</p>
      <Chips technologies={technologies} />
    </div>
  </div>
);

const Works = () => {
  const projects: ProjectCardProps[] = projectsData;

  return (
    <Section id="works" title="Recent Works">
      <div className="grid lg:grid-cols-2 gap-6 w-full">
        {projects.map((project, index) => (
          <ProjectCard key={index} {...project} />
        ))}
      </div>
    </Section>
  );
};

export default Works;
