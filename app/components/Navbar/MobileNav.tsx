import Link from "next/link"
import { links } from "./Navbar"

interface MobileNavProps {
    navOpen: boolean
}

function MobileNav({navOpen}: MobileNavProps) {
  return (
    <>
     <div className={`fixed inset-0 z-40 lg:hidden 
    bg-background/70 backdrop-blur-sm transition-all duration-500
    ${navOpen ? "opacity-100 visible":"opacity-0 invisible"}`}>
        <aside className={`
        fixed top-0 z-50 right-0 h-full w-[80%] sm:w-[60%] transition-all
        lg:hidden bg-surface/95 backdrop-blur-md border-l border-border
        flex flex-col items-center justify-center space-y-2 px-6 duration-500
        ${navOpen ? "translate-x-0": "translate-x-full"}    
        `}>
            <ul>
                {links.map((link, index) => (
                <li className="" key={index}>
                    <Link href={link.href} className="block w-full text-center py-4 px-6 rounded-lg
                    text-lg font-medium text-text border border-transparent transition-all duration-300
                    hover:bg-primary/10 hover:text-primary hover:border-border">{link.label}</Link>
                </li>
                ))}
            </ul>
        </aside>
    </div>
    </>
  )
}

export default MobileNav