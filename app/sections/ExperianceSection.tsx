import SectionHeader from "../components/ui/SectionHeader";

const experiances = [
  {
    role: "FrontEnd Developer",
    company: "Building Modern Web Interfaces",
    period: "2022 - 2023",
    description: `Developed responsive web applications using HTML, CSS, JavaScript, and modern 
    front-end technologies, focusing on clean design and user experience.`,
    technologies: ["HTML5", "CSS", "JavaScript"],
  },
  {
    role: "React Development",
    company: "Creating Interactive Applications",
    period: "2023 - 2024",
    description: `Built interactive web applications using React.js, React Hooks, 
    reusable components, and modern UI libraries to create maintainable interfaces.`,
    technologies: ["React.js", "Hooks", "Material UI"],
  },
  {
    role: "Next.js & TypeScript",
    company: "Building Structured Web Applications",
    period: "2024 - 2025",
    description: `Exploring Next.js and TypeScript to build scalable, maintainable 
    applications with structured components, type safety, and modern development practices.`,
    technologies: ["Next.js", "Typescript", "App Router", "Tailwind CSS"],
  },
  {
    role: "Continuous Learning",
    company: "Improving Development Skills",
    period: "2025 - Present",
    description: `Continuously improving JavaScript knowledge, problem-solving abilities, 
    and front-end development practices through hands-on projects and practical challenges.`,
    technologies: ["Algorithm", "Problem Solving", "Data Structures"],
  },
];

function ExperianceSection() {
  return (
    <section id="experiance" className="py-32 overflow-hidden relative">
      {/* Glow */}
      <div
        className="absolute top-1/2 left-1/4 translate-x-1/2
        w-80 h-80 rounded-full blur-3xl bg-primary/10"
      />
      <div className="mx-auto container relative px-6 z-10">
        <SectionHeader
          title="Experience that"
          highlight="speaks volumes"
          badge="Experiance"
          description="A reflection of my growth as a developer, from learning the fundamentals 
          to building functional front-end applications."
        />
        <div className="relative mt-14">
          <div
            className="absolute left-0 md:left-1/2 top-0 bottom-0 w-0.5
          bg-linear-to-b from-primary/70 via-primary/30 to-transparent
          md:-translate-x-1/2 shadow-[0_0_25px_rgba(32, 178, 166, 0.8)]"
          />
          <div className="space-y-12">
            {experiances.map((exp, index) => (
              <div
                data-aos="flip-right"
                data-aos-anchor-placement="top-center"
                key={index}
                className="relative grid md:grid-cols-2 gap-8"
              >
                <div
                  className="absolute left-0 md:left-1/2 top-0 w-3 h-3 bg-primary
                rounded-full -translate-x-1/2 ring-4 ring-background z-10"
                >
                  <span
                    className="absolute inset-0 rounded-full bg-primary 
                  animate-ping opacity-75"
                  />
                </div>
                {/* Content */}
                <div
                  className={`pl-8 md:pl-0 ${
                    index % 2 === 0
                      ? "md:pr-16 md:text-right"
                      : "md:col-start-2 md:pl-16"
                  }`}
                >
                  <div
                    className="p-6 rounded-2xl border border-primary/30
                  hover:border-primary/50 transition-all duration-500"
                  >
                    <span className="text-primary text-sm font-medium">
                      {exp.period}
                    </span>
                    <h3 className="text-xl font-semibold mt-2">{exp.role}</h3>
                    <p className="text-gray-300">{exp.company}</p>
                    <p className="text-gray-500 text-sm mt-4">
                      {exp.description}
                    </p>
                    <div
                      className={`flex flex-wrap gap-2 mt-4 ${
                        index % 2 === 0 ? "md:justify-end" : ""
                      }`}
                    >
                      {exp.technologies.map((tech, techIndex) => (
                        <span
                          key={techIndex}
                          className="px-3 py-1 bg-surface text-xs
                           rounded-full text-gray-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ExperianceSection;
