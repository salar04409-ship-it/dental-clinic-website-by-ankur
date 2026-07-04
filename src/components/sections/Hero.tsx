import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import heroImage from "@/assets/hero-clinic.jpg";

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="home" className="relative min-h-[100dvh] flex items-center justify-center overflow-hidden pt-20">
      {/* Background Image & Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="Modern dental clinic interior" 
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/20" />
      </div>

      <div className="container relative z-10 mx-auto px-4 md:px-8">
        <div className="max-w-2xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: "easeOut" }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-primary/10 text-primary font-semibold text-sm mb-6 border border-primary/20 backdrop-blur-sm">
              Speciality Dental Care in Aluva, Kerala
            </span>
          </motion.div>
          
          <motion.h1 
            className="text-[2.4rem] sm:text-5xl md:text-7xl font-bold tracking-tight text-foreground leading-[1.1] mb-6"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          >
            Your Most <br />
            <span className="text-primary relative">
              Confident Smile
              <svg className="absolute w-full h-3 -bottom-1 left-0 text-primary/30" viewBox="0 0 200 9" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M2.00021 6.84039C50.2195 1.70503 125.321 -2.07254 197.804 6.84039" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round"/></svg>
            </span>
            <br />
            Starts Here
          </motion.h1>

          <motion.p 
            className="text-lg md:text-xl text-foreground/70 mb-10 max-w-lg leading-relaxed"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: "easeOut" }}
          >
            Premium dental care that's affordable, gentle, and designed around you. Experience painless dentistry with state-of-the-art technology.
          </motion.p>

          <motion.div 
            className="flex flex-col sm:flex-row items-center gap-4"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3, ease: "easeOut" }}
          >
            <Button size="lg" className="w-full sm:w-auto text-lg px-8 h-14 shadow-xl shadow-primary/20" onClick={() => scrollTo("appointment")}>
              Make an Appointment
            </Button>
            <Button size="lg" variant="outline" className="w-full sm:w-auto text-lg px-8 h-14 bg-white/50 backdrop-blur-sm border-primary/20 text-primary hover:bg-primary/5" onClick={() => window.location.href = 'tel:+919876543210'}>
              Call Now
            </Button>
          </motion.div>
          
          <motion.div
            className="mt-12 flex items-center gap-4 text-sm font-medium text-foreground/60"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.8 }}
          >
            <div className="flex -space-x-2">
              {[1, 2, 3, 4].map((i) => (
                <div key={i} className="w-8 h-8 rounded-full border-2 border-background bg-secondary flex items-center justify-center overflow-hidden">
                  <img src={`https://api.dicebear.com/7.x/notionists/svg?seed=${i}&backgroundColor=e2e8f0`} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
            <p className="text-xs sm:text-sm">Trusted by <strong className="text-foreground">265+</strong> happy patients · <strong className="text-foreground">5.0</strong> ★ on Google</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
