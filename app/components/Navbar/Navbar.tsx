"use client";

import { useEffect, useState } from "react";
import Logo from "./Logo";
import Link from "next/link";
import LinkButton from "../ui/LinkButton";
import { LuDownload, LuMenu, LuX } from "react-icons/lu";
import MobileNav from "./MobileNav";

export const links = [
    {
        href: "#home",
        label: "Home"
    },
    {
        href: "#about",
        label: "About"
    },
    {
        href: "#projects",
        label: "Projects"
    },
    {
        href: "#experiance",
        label: "Experiance"
    },
    {
        href: "#testimonials",
        label: "Testimonials"
    },
    {
        href: "#contact",
        label: "Contact"
    },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [navOpen, setNavOpen] = useState(false)

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 40);
        };
        window.addEventListener("scroll", handleScroll);

        return () => window.removeEventListener("scroll", handleScroll);
    },[])

  return (
    <>
        <nav 
           className={`fixed
            top-0 left-0 w-full z-60
            transition-all duration-300
            ${scrolled ? "backdrop-blur-2xl" : "bg-transparent"} 
        `}>
            <div className="w-[95%] lg:w-[90%] mx-auto h-16 flex items-center justify-between">
                <Logo />

                {/* Links */}
                <ul className="hidden lg:flex items-center gap-1 py-2.5 px-1
                rounded-full bg-surface/60 backdrop-blur-xl border border-border">
                    {links.map((link, index) => (
                        <li key={index}>
                            <Link href={link.href} className="px-4 py-2 rounded-full text-sm 
                            font-medium text-gray-300 transition-all duration-300 
                            hover:text-primary hover:bg-surface">
                                {link.label}
                            </Link>
                        </li>
                    ))}
                </ul>

                <div className="hidden lg:block">
                    <LinkButton 
                        icon={LuDownload} text="Download CV" 
                        href="/documents/Abdulrahman Khaled CV.pdf"
                        download rounded iconPosition="left"
                    />
                </div>
                
                <button
                onClick={() => setNavOpen(!navOpen)}
                className="z-50 lg:hidden w-10 h-10 transition hover:text-primary
                rounded-lg flex items-center justify-center border 
                border-border bg-surface/60 text-text hover:border-primary
                ">
                    {navOpen ? <LuX/> : <LuMenu />}
                </button> 
            </div>
        </nav>

        <MobileNav navOpen={navOpen} />
    </>
  )
}

export default Navbar