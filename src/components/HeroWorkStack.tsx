'use client';

import Image from 'next/image';
import { useState } from 'react';

const projects = [
  {
    src: '/assets/img/vendmin.png',
    name: 'VendMin',
    alt: '',
  },
  {
    src: '/assets/img/grt-studio.png',
    name: 'GratiaStudio',
    alt: '',
  },
];

const HeroWorkStack = ({ className = 'max-w-md' }: { className?: string }) => {
  const [active, setActive] = useState(0);

  const showNext = () => {
    setActive((current) => (current + 1) % projects.length);
  };

  return (
    <div className={`flex w-full flex-col items-center gap-4 lg:items-end ${className}`}>
      <button
        type="button"
        onClick={showNext}
        aria-label="Show next project"
        className="group relative aspect-[16/9] w-full cursor-pointer"
      >
        {projects.map((project, index) => {
          const isFront = index === active;
          return (
            <div
              key={project.src}
              aria-hidden={!isFront}
              className={`absolute inset-0 overflow-hidden rounded-xl shadow-lg transition-all duration-500 ease-out motion-reduce:transition-none ${
                isFront
                  ? 'z-20 translate-x-0 translate-y-0 rotate-0 scale-100 opacity-100'
                  : 'z-10 translate-x-4 -translate-y-5 rotate-2 scale-95 opacity-90'
              }`}
            >
              <Image
                src={project.src}
                alt={project.alt}
                fill
                priority={index === 0}
                sizes="(min-width: 1024px) 60vw, 90vw"
                className="object-cover"
              />
            </div>
          );
        })}
      </button>

      <div className="flex items-center gap-2 pr-1" aria-hidden="true">
        {projects.map((project, index) => (
          <span
            key={project.src}
            className={`h-2 rounded-full transition-all ${
              index === active ? 'w-6 bg-[var(--accent)]' : 'w-2 bg-[var(--line)]'
            }`}
          />
        ))}
      </div>

      <span className="sr-only" aria-live="polite">
        {projects[active].name}
      </span>
    </div>
  );
};

export default HeroWorkStack;
