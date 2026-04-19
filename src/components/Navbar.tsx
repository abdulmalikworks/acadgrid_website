import { Link, useLocation } from "react-router-dom";
import { motion } from "motion/react";
import { cn } from "@/src/lib/utils";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Services", path: "/services" },
  { name: "About", path: "/about" },

  // { name: "Careers", path: "/careers" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 w-full z-50 transition-all duration-300 border-b",
        scrolled ? "bg-slate-900/80 backdrop-blur-xl border-border py-2" : "bg-transparent border-transparent py-3"
      )}
    >
      <div className="container max-w-7xl mx-auto px-6 flex items-center">
        <Link to="/" className="flex items-center gap-1.5 flex-1 group">
          <img
            src="/assets/AcadGrid.svg"
            alt="ACADGRID"
            className="h-18 w-auto object-contain"
          />
        </Link>

        {/* Desktop Nav - Centered */}
        <div className="hidden md:flex flex-1 justify-center items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={cn(
                "text-sm font-medium transition-colors hover:text-white",
                location.pathname === link.path ? "text-accent-blue" : "text-gray-400"
              )}
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* CTA Right */}
        <div className="flex justify-end flex-1 md:flex items-center">
          <button className="bg-blue-600 hover:bg-blue-500 text-white px-5 py-2 rounded-md text-sm font-semibold transition-all hidden md:block">
            Get Started
          </button>
          <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden absolute top-full w-full bg-background border-b border-border py-4 px-6 flex flex-col gap-4"
        >
          {navLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              onClick={() => setIsOpen(false)}
              className={cn(
                "text-lg font-medium",
                location.pathname === link.path ? "text-accent-blue" : "text-white"
              )}
            >
              {link.name}
            </Link>
          ))}
          <button className="bg-accent-blue text-white px-5 py-3 rounded-xl text-center font-semibold">
            Request Demo
          </button>
        </motion.div>
      )}
    </nav>
  );
}
