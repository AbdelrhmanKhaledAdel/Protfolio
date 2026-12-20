import { LuArrowRight } from "react-icons/lu"
import Background from "../components/hero/Background"
import LinkButton from "../components/ui/LinkButton"
import Image from "next/image"


function HeroSection() {
  return ( 
    <section id="home" className='relative min-h-screen
     overflow-hidden flex items-center pt-30 py-10'
    >
        {/* Glow */}
        <div className="absolute top-1/4 left-1/3 translate-x-1/2
        w-80 h-80 rounded-full blur-3xl bg-primary/10"></div>

        {/* Background */}

        <div className="absolute inset-0">
          <Background
            baseColor="#20b2a6"
            activeColor="#ffffff"
            dotSize={2}
            gap={15}
            proximity={120}
            returnDuration={1.5}
            shockRadius={250}
            shockStrength={5}
            mouseInteraction
            clickShock
          />
        </div>

        {/* Content */}
        <div className="relative z-10 w-[90%] mx-auto grid grid-cols-1
        lg:grid-cols-2 gap-6 items-center">
          {/* Left Side */}
          <div className="space-y-6">
            <span data-aos="fade-up" className="inline-block px-4 py-1.5 rounded-full bg-primary/10
            text-primary text-sm border border-border">Front-End Developer • React Specialist</span>
            
            <h1 data-aos="fade-up" data-aos-delay="200" className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight text-text/90">
              Building modern web experiance with
              <span className="text-primary/70 block">clean code</span>
            </h1>
            
            <p data-aos="fade-up" data-aos-delay="400" className="text-gray-400 max-w-lg tracking-wide">
              I design and build responsive, user-friendly web applications using modern front-end technologies like React.js, Next.js, JavaScript, and Tailwind CSS. Focused on performance, clean UI, and seamless user experiences.
            </p>

            <div data-aos="fade-up" data-aos-delay="600" className="flex items-center gap-4 pt-2">
              <LinkButton text="Get it touch" href="#contact" rounded icon={LuArrowRight} />
              <LinkButton text="View Projects" href="#projects" rounded variant="outline" />
            </div>
          </div>

          {/* Right Side */}
          <div className="flex justify-center lg:justify-end" data-aos="fade-left">
            <div className="relative w-85 h-85 md:w-110 md:h-110 rounded-full
            bg-surface/80 backdrop-blur-md border border-border flex
            items-center justify-center">
              <div className="bg-primary/20 absolute inset-0 rounded-full blur-3xl" />
              <Image fill src="/images/profile.jpg"
              alt="profile" className="z-10 object-cover rounded-full" />
            </div>
          </div>
        </div>

    </section>
  )
}

export default HeroSection