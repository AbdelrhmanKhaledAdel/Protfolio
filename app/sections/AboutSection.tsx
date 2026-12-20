import Image from "next/image";
import { LuCode, LuDatabase, LuRocket } from "react-icons/lu";

const AboutSection = () => {
  return (
    <section id="about" className="py-24 overflow-hidden relative">
      {/* Glow */}
      <div
        className="absolute top-1/4 left-1/2 translate-x-1/2
        w-80 h-80 rounded-full blur-3xl bg-primary/10"
      />

      <div
        className="w-[90%] mx-auto grid grid-cols-1
        lg:grid-cols-2 gap-16 items-center"
      >
        {/* Left Side */}
        <div
          data-aos="fade-right"
          data-aos-delay="100"
          data-aos-anchor-placement="top-center"
          className="flex justify-center lg:justify-start"
        >
          <div
            className="relative w-85 h-85 md:w-120 md:h-120
                rounded-2xl backdrop-blur-md bg-surface/80 border
                border-border flex items-center justify-center"
          >
            <div className="bg-primary/10 absolute inset-0 rounded-2xl blur-2xl" />
            <div className="w-[85%] h-[85%] relative">
              <Image
                fill
                src="/images/profile.jpg"
                alt="About"
                className="z-10 object-cover rounded-xl"
              />
            </div>
          </div>
        </div>

        {/* Right Side */}
        <div 
          data-aos="fade-left"
          data-aos-delay="100"
          data-aos-anchor-placement="top-center"
          className="space-y-6"
        >
          <span
            className="inline-block px-4 py-1.5 rounded-full bg-primary/10
                text-primary text-sm border border-border"
          >
            About Me
          </span>

          <h2 className="tex-3xl md:text-4xl font-bold text-text leading-tight">
            I build scalable and user-focused web applications
          </h2>

          <p className="text-gray-400 max-w-xl">
            I&apos;m a Front-End Developer specializing in React.js and modern
            web technologies. I enjoy building responsive, interactive, and
            visually appealing web applications that solve real-world problems.
            My focus is on writing clean, reusable code and delivering smooth
            user experiences.
          </p>
          <p className="text-gray-400 max-w-xl">
            Over time, I&apos;ve worked with tools like React, JavaScript,
            Tailwind CSS, and modern UI libraries to create projects that
            combine functionality, performance, and great design.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4">
            <div className="p-4 rounded-xl bg-surface border border-border text-center">
              <LuCode className="mx-auto mb-2 text-primary w-6 h-6" />
              <p className="text-text text-sm">Clean Code</p>
            </div>

            <div className="p-4 rounded-xl bg-surface border border-border text-center">
              <LuDatabase className="mx-auto mb-2 text-primary w-6 h-6" />
              <p className="text-text text-sm">Reusable UI</p>
            </div>

            <div className="p-4 rounded-xl bg-surface border border-border text-center">
              <LuRocket className="mx-auto mb-2 text-primary w-6 h-6" />
              <p className="text-text text-sm">Performance</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
