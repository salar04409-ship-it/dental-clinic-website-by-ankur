import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Smile, Menu, X } from "lucide-react";
import { useEffect, useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Home",         id: "home" },
  { label: "About",        id: "about" },
  { label: "Treatments",   id: "treatments" },
  { label: "Gallery",      id: "gallery" },
  { label: "Testimonials", id: "testimonials" },
  { label: "Contact",      id: "contact" },
];

export function Navbar() {
  const [scrolled,  setScrolled]  = useState(false);
  const [menuOpen,  setMenuOpen]  = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on outside-scroll
  useEffect(() => {
    if (menuOpen) document.body.style.overflow = "hidden";
    else          document.body.style.overflow = "";
    return () => { document.body.style.overflow = ""; };
  }, [menuOpen]);

  const scrollTo = useCallback((id: string) => {
    setMenuOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }, 300);
  }, []);

  return (
    <>
      <nav
        className={cn(
          "fixed top-0 inset-x-0 z-50 transition-all duration-300",
          scrolled || menuOpen
            ? "bg-white/95 backdrop-blur-md shadow-sm py-3"
            : "bg-transparent py-5"
        )}
      >
        <div className="container mx-auto px-4 md:px-8 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2 group">
            <div className="bg-primary p-2 rounded-lg text-primary-foreground group-hover:bg-primary/90 transition-colors">
              <Smile className="h-5 w-5 md:h-6 md:w-6" />
            </div>
            <span className="text-lg md:text-xl font-bold tracking-tight text-foreground">
              Smile<span className="text-primary font-medium">Lounge</span>
            </span>
          </Link>

          {/* Desktop links */}
          <div className="hidden md:flex items-center gap-8 font-medium text-sm text-foreground/80">
            {navLinks.map((l) => (
              <button key={l.id} onClick={() => scrollTo(l.id)} className="hover:text-primary transition-colors">
                {l.label}
              </button>
            ))}
          </div>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center gap-4">
            <Button onClick={() => scrollTo("appointment")} className="shadow-lg shadow-primary/20">
              Book Appointment
            </Button>
          </div>

          {/* Mobile right side */}
          <div className="flex md:hidden items-center gap-3">
            <Button
              size="sm"
              onClick={() => scrollTo("appointment")}
              className="text-xs px-3 h-9 shadow-md shadow-primary/20"
            >
              Book Now
            </Button>
            <button
              onClick={() => setMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              className="p-2 rounded-lg text-foreground hover:bg-primary/10 transition-colors"
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            key="mobile-menu"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-40 bg-white flex flex-col pt-24 px-6 pb-10 md:hidden"
          >
            <nav className="flex flex-col gap-1 flex-1">
              {navLinks.map((l, i) => (
                <motion.button
                  key={l.id}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => scrollTo(l.id)}
                  className="text-left text-2xl font-semibold text-foreground py-4 border-b border-border/50 hover:text-primary transition-colors"
                >
                  {l.label}
                </motion.button>
              ))}
            </nav>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.38 }}
              className="pt-6 space-y-3"
            >
              <Button
                size="lg"
                className="w-full text-base h-13 shadow-xl shadow-primary/20"
                onClick={() => scrollTo("appointment")}
              >
                Book Appointment
              </Button>
              <p className="text-center text-sm text-muted-foreground">
                Dr. Aswathy's Smile Lounge · Aluva, Kerala
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
