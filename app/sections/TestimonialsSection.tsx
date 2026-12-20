import { LuQuote } from "react-icons/lu";
import SectionHeader from "../components/ui/SectionHeader";
import Image from "next/image";

const testimonials = [
  {
    name: "Kamal Hosny",
    role: "Front-End Developer",
    image: "/images/fr1.jpg",
    feedback:
      `I had the chance to work with him on a project, and 
      I really appreciated his problem-solving mindset and attention to 
      detail. He always tries to find the best way to improve the user experience.`,
  },
  {
    name: "Youssef Hussein",
    role: "Flutter Developer",
    image: "/images/fr2.jpg",
    feedback:
      `He's passionate about web development and always eager to learn new technologies. 
      I’ve seen how much effort he puts into improving his skills and building real projects.`,
  },
  {
    name: "Mostafa Rashad",
    role: "Flutter Developer",
    image: "/images/fr3.jpg",
    feedback:
      `What I like most about working with him is his commitment and willingness to 
      learn. He takes feedback seriously and keeps working until he gets things right.`,
  },
  {
    name: "Mahmoud El-Shazly",
    role: "Front-End Developer",
    image: "/images/fr4.jpg",
    feedback:
      `He's creative, dedicated, and genuinely interested in what he does. 
      His progress in front-end development is impressive, and I’m excited to see what he builds next`,
  },
];

function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="py-24 bg-background relative overflow-hidden"
    >
      {/* Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2
            w-80 h-80 rounded-full blur-3xl bg-primary/10"
      />
      <div className="w-[90%] max-w-6xl mx-auto space-y-12">
        <SectionHeader
          title="What people say about me"
          badge="Testimonials"
          description="Feedback from clients and collaborators I've worked with on various projects."
        />
        <div
          data-aos="fade-up"
          data-aos-delay="100"
          data-aos-anchor-placement="top-center"
          className="grid grid-cols-1 md:grid-cols-2 gap-8"
        >
          {testimonials.map((item, index) => (
            <div
              key={index}
              className="group relative p-6 rounded-2xl bg-surface
                border border-border transition-all duration-300 hover:-translate-y-1
                hover:border-primary/40 hover:shadow-2xl"
            >
              <LuQuote className="absolute top-5 right-5 text-primary/10 w-10 h-10" />
              <p className="text-gray-300 leading-relaxed mb-6 pr-12">
                &ldquo;{item.feedback}&ldquo;
              </p>
              <div className="flex items-center gap-4">
                <Image
                  width={50}
                  height={50}
                  src={item.image}
                  alt={item.name}
                  className="w-12 h-12 rounded-full object-cover border border-border"
                />
                <div>
                  <h4
                    className="text-text font-semibold group-hover:text-primary
                        transition"
                  >
                    {item.name}
                  </h4>
                  <p className="text-sm text-gray-400">{item.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default TestimonialsSection;
