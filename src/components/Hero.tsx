import Link from 'next/link';

const Hero = () => {
  return (
    <section className="min-h-screen w-full flex flex-col justify-center items-center bg-[var(--bg)] text-[var(--ink)] pt-24 md:pt-0">
      <div className="w-full">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto space-y-8 text-center">
            <div className="space-y-4">
              <p className="text-lg md:text-xl text-[var(--ink-muted)]">
                Hi, I&apos;m <span className="font-semibold text-[var(--ink)]">Owen Lwiantoro</span>
              </p>
              <div className="space-y-2">
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight">
                  Full-Stack Engineer
                </h1>
                <p className="text-xl md:text-2xl text-[var(--ink-muted)] font-light">
                  building Websites, Mobile Apps & AI Agents
                </p>
              </div>
              <p className="text-lg md:text-xl text-[var(--ink-muted)] max-w-2xl mx-auto">
                I turn business requirements into software — data models, APIs, and
                mobile apps for teams that need visibility and control over their workflows.
              </p>
            </div>
            <div className="flex flex-wrap gap-4 pt-4 justify-center">
              <Link
                href="#works"
                className="px-6 py-3 bg-[var(--accent)] text-black rounded-full font-medium hover:brightness-95 transition"
              >
                See my works
              </Link>
              <Link
                href="#about-me"
                className="px-6 py-3 border-2 border-[var(--ink)] rounded-full font-medium hover:border-[var(--accent-ink)] hover:text-[var(--accent-ink)] transition"
              >
                About me
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
