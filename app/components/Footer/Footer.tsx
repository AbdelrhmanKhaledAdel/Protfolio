/* eslint-disable react-hooks/set-state-in-effect */
"use client";
import { LuGithub, LuLinkedin, LuTwitter } from "react-icons/lu";
import Logo from "../Navbar/Logo";
import Link from "next/link";
import { useEffect, useState } from "react";

const Footer = () => {
  return (
    <footer className="relative border-t border-border bg-background overflow-hidden">
      {/* Glow */}
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2
            w-80 h-80 rounded-full blur-3xl bg-primary/10"
      />
      <div className="max-w-6xl w-[90%] relative mx-auto space-y-10 py-14 z-10">
        {/* Top */}
        <div
          className="flex flex-col items-center text-center gap-8
        md:flex-row md:items-start md:justify-between mf:text-left"
        >
          <div className="max-w-xs space-y-3">
            <div className="flex justify-center md:justify-start">
              <Logo />
            </div>
            <p className="text-sm text-gray-300">
              Creating modern, scalable web experiences with clean code and
              thoughtful design.
            </p>
          </div>
          {/* Socials */}
          <div className="flex items-center gap-4">
            {[LuGithub, LuLinkedin, LuTwitter].map((Icon, index) => (
              <Link
                key={index}
                href="#"
                className="w-10 h-10 rounded-full
                    flex items-center justify-center border border-border
                    text-gray-300 hover:text-primary hover:border-primary
                    hover:shadow-[0_0_20px_rgba(32, 178, 166, 0.2)] transition-all
                    duration-300"
              >
                <Icon className="w-5 h-5" />
              </Link>
            ))}
          </div>
        </div>
        <div className="h-px bg-border "/>
        {/* Bottom */}
        <p className="text-center text-gray-400 text-sm">
            &copy; <CurrentYear /> Abdelrhman Khaled Adel. All rights reserved.
        </p>
      </div>
    </footer>
  );
};





function CurrentYear() {
  const [year, setYear] = useState<number | null>(null);

  useEffect(() => {
    setYear(new Date().getFullYear());
  }, []);

  if (year === null) return null;

  return <>{year}</>;
}

export default Footer;
