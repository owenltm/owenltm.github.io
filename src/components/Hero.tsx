import Link from 'next/link';

const Hero = () => {
  return (
    <section className="min-h-screen w-full flex flex-col justify-center items-center bg-[#f5f5f5] text-gray-900 pt-24 md:pt-0">
      <div className="w-full">
        <div className="container mx-auto px-6">
          <div className="max-w-3xl mx-auto space-y-8 text-center">
            <div className="space-y-4">
              <p className="text-lg md:text-xl text-gray-600">
                Hi, I&apos;m <span className="font-semibold text-gray-900">Owen Lwiantoro</span>
              </p>
              <div className="space-y-2">
                <h1 className="text-5xl sm:text-6xl md:text-7xl font-extrabold tracking-tight">
                  Full-Stack Engineer
                </h1>
                <p className="text-xl md:text-2xl text-gray-600 font-light">
                  building Websites, Mobile Apps & AI Agents
                </p>
              </div>
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                I turn business requirements into software — data models, APIs, and
                mobile apps for teams that need visibility and control over their workflows.
              </p>
            </div>
            <div className="flex gap-4 pt-4 justify-center">
              <Link
                href="#works"
                className="px-6 py-3 bg-gray-900 text-gray-50 rounded-lg hover:bg-gray-800 transition-colors"
              >
                See my works
              </Link>
              <Link
                href="#about-me"
                className="px-6 py-3 border border-gray-300 rounded-lg hover:bg-gray-100 transition-colors"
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
