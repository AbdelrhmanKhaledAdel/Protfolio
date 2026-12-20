import ProjectCard from "../components/project/ProjectCard";
import SectionHeader from "../components/ui/SectionHeader";

const projects = [
  {
    title: "SoulsType – Typing Practice Platform",
    description: `An interactive typing platform that helps users improve typing speed and accuracy through real-time feedback, performance statistics, and progress tracking.`,
    image: "/images/p1.png",
    tags: ["Next.js", "Typescript", "Tailwindcss", "Javascript"],
    LiveURL: "https://souls-type.vercel.app/",
    githubURL: "https://github.com/AbdelrhmanKhaledAdel/SoulsType",
  },
  {
    title: "Soldier – E-commerce Platform",
    description: `An e-commerce platform featuring product browsing, buying and selling, articles, tips, and customer support with an interactive user interface.`,
    image: "/images/p2.png",
    tags: ["React.js", "Javascript", "Material UI"],
    LiveURL: "https://soldier.vercel.app/home",
    githubURL: "https://github.com/AbdelrhmanKhaledAdel/Soldier",
  },
  {
    title: "Car Rental – Car Rental Website",
    description: `Developed a responsive car rental website that provides a user-friendly interface for exploring available vehicles and rental options.`,
    image: "/images/p3.png",
    tags: ["React.js", "Javascript", "Material UI"],
    LiveURL: "https://new-hot.surge.sh/home",
    githubURL: "https://github.com/AbdelrhmanKhaledAdel/car-rental",
  },
  {
    title: "Twitter_X – Social Media Platform",
    description: `Developed a social media web application featuring user authentication, profile pages, post sharing, and comments.`,
    image: "/images/p4.png",
    tags: ["HTML 5", "Css", "Javascript", "Axios"],
    LiveURL: "#",
    githubURL: "https://github.com/AbdelrhmanKhaledAdel/Twitter_X",
  },
];

const ProjectSection = () => {
  return (
    <section id="projects" className="py-24 relative overflow-hidden">
      {/* Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2
            w-80 h-80 rounded-full blur-3xl bg-primary/10"
      />
      <div className="w-[90%] max-w-6xl mx-auto space-y-12">
        <SectionHeader
          title="Some Of My Recent"
          highlight="Work"
          badge="MY Projects"
          description="A collection of projects showcasing my ability to design, build, and create modern front-end applications."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {projects.map((project, index) => (
            <div
              key={index}
              data-aos="fade-right"
              data-aos-delay={index * 100}
              data-aos-anchor-placement="top-center"
            >
              <ProjectCard {...project} />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default ProjectSection;
