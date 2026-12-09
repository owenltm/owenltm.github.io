import HeroWorkStack from './HeroWorkStack';
import { socials } from '../data/socials';

const Hero = () => {
  return (
    <section className="min-h-screen w-full flex flex-col justify-center items-center bg-[var(--bg)] text-[var(--ink)] pt-24 md:pt-0">
      <div className="w-full">
        <div className="container mx-auto px-6">
          <div className="grid items-center gap-12 lg:grid-cols-2">
            <div className="max-w-2xl flex flex-col items-center lg:items-start space-y-6 text-center lg:text-left mb-12 lg:mb-0">
              <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight">
                Owen Lwiantoro
                <span className="mt-2 block text-3xl sm:text-4xl md:text-5xl font-light text-[var(--ink)]">
                  Full-Stack Developer
                </span>
              </h1>
              <p className="text-lg md:text-xl text-[var(--ink-muted)]">
                I turn business requirements into web platforms, mobile apps, and AI agents.
              </p>
              <div className="flex flex-wrap gap-4 pt-2">
                <a
                  href="#works"
                  className="inline-flex items-center justify-center leading-none px-6 py-3 bg-[var(--accent)] text-black rounded-full font-medium hover:brightness-95 transition"
                >
                  See my works
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center leading-none px-6 py-3 border-2 border-[var(--ink)] rounded-full font-medium hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)] transition"
                >
                  Get in touch
                </a>
              </div>
            </div>

            <div className="flex w-full justify-center lg:justify-end">
              <HeroWorkStack className="max-w-md sm:max-w-lg xl:max-w-2xl" />
            </div>
          </div>

          <div className="mt-10 flex items-center justify-center gap-6 lg:justify-start">
            {socials.map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={label}
                className="text-[var(--ink-muted)] transition-colors hover:text-[var(--accent-ink)]"
              >
                <Icon />
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
