import { useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";

const links = [
  { name: "About", href: "#about" },
  { name: "Experience", href: "#experience" },
  { name: "Projects", href: "#projects" },
  { name: "Skills", href: "#skills" },
  { name: "Achievements", href: "#achievements" },
  { name: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed left-0 right-0 top-0 z-50 border-b border-white/5 bg-black/70 backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <a
          href="#home"
          className="group flex h-10 w-10 items-center justify-center border border-white/15 text-lg font-bold transition hover:bg-white hover:text-black"
        >
          H
        </a>

        {/* Desktop */}
        <div className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className="text-sm text-zinc-500 transition hover:text-white"
            >
              {link.name}
            </a>
          ))}
        </div>

        <a
          href="mailto:709himanshu@gmail.com"
          className="hidden items-center gap-2 border border-white/15 px-4 py-2 text-sm transition hover:bg-white hover:text-black sm:flex"
        >
          Let's Talk
          <ArrowUpRight size={15} />
        </a>

        {/* Mobile */}
        <button
          onClick={() => setOpen(!open)}
          className="text-zinc-300 md:hidden"
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="border-t border-white/5 bg-black px-6 py-6 md:hidden">
          <div className="flex flex-col gap-5">
            {links.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-sm text-zinc-400 hover:text-white"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
}