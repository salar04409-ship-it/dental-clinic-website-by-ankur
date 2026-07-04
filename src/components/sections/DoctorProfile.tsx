import { motion } from "framer-motion";
import { Users, Award, GraduationCap, ChevronLeft, ChevronRight } from "lucide-react";
import { useState, useEffect, useRef, useCallback } from "react";
import doctorImage from "@/assets/doctor-profile.jpg";
import clinicPhoto1 from "@/assets/clinic-photo-1.jpg";
import clinicPhoto2 from "@/assets/clinic-photo-2.jpg";
import clinicPhoto3 from "@/assets/clinic-photo-3.jpg";
import clinicPhoto4 from "@/assets/clinic-photo-4.jpg";

const clinicPhotos = [
  { src: clinicPhoto1, alt: "Dr. Aswathy's Smile Lounge – Clinic Interior" },
  { src: clinicPhoto2, alt: "Dr. Aswathy's Smile Lounge – Treatment Room" },
  { src: clinicPhoto3, alt: "Dr. Aswathy's Smile Lounge – Reception Area" },
  { src: clinicPhoto4, alt: "Dr. Aswathy's Smile Lounge – Dental Chair" },
];

function ClinicCarousel() {
  const [current, setCurrent] = useState(0);
  const [isAnimating, setIsAnimating] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("left");
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback(
    (next: number, dir: "left" | "right") => {
      if (isAnimating) return;
      setDirection(dir);
      setIsAnimating(true);
      setTimeout(() => {
        setCurrent(next);
        setIsAnimating(false);
      }, 400);
    },
    [isAnimating]
  );

  const prev = useCallback(() => {
    goTo((current - 1 + clinicPhotos.length) % clinicPhotos.length, "right");
  }, [current, goTo]);

  const next = useCallback(() => {
    goTo((current + 1) % clinicPhotos.length, "left");
  }, [current, goTo]);

  // Auto-advance every 3.5s
  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % clinicPhotos.length);
      setDirection("left");
    }, 3500);
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  // Reset timer on manual nav
  const handlePrev = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    prev();
    timerRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % clinicPhotos.length);
    }, 3500);
  }, [prev]);

  const handleNext = useCallback(() => {
    if (timerRef.current) clearInterval(timerRef.current);
    next();
    timerRef.current = setInterval(() => {
      setCurrent((c) => (c + 1) % clinicPhotos.length);
    }, 3500);
  }, [next]);

  return (
    <div className="w-full">
      {/* Slide window */}
      <div className="relative w-full rounded-2xl overflow-hidden shadow-xl aspect-[16/9] bg-secondary">
        {clinicPhotos.map((photo, i) => (
          <img
            key={i}
            src={photo.src}
            alt={photo.alt}
            className={[
              "absolute inset-0 w-full h-full object-cover transition-all duration-500",
              i === current
                ? "opacity-100 translate-x-0 z-10"
                : isAnimating && i === (current - 1 + clinicPhotos.length) % clinicPhotos.length && direction === "left"
                ? "opacity-0 -translate-x-full z-0"
                : isAnimating && i === (current + 1) % clinicPhotos.length && direction === "right"
                ? "opacity-0 translate-x-full z-0"
                : "opacity-0 translate-x-full z-0",
            ].join(" ")}
          />
        ))}

        {/* Dot indicators overlay */}
        <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
          {clinicPhotos.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i, i > current ? "left" : "right")}
              className={[
                "h-1.5 rounded-full transition-all duration-300",
                i === current ? "bg-white w-6" : "bg-white/50 w-1.5",
              ].join(" ")}
              aria-label={`Go to photo ${i + 1}`}
            />
          ))}
        </div>
      </div>

      {/* Navigation buttons below */}
      <div className="flex items-center justify-between mt-4 px-1">
        <p className="text-sm text-muted-foreground font-medium">
          {current + 1} / {clinicPhotos.length} — Clinic Gallery
        </p>
        <div className="flex gap-3">
          <button
            onClick={handlePrev}
            className="w-10 h-10 rounded-full border border-border bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors shadow-sm"
            aria-label="Previous photo"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={handleNext}
            className="w-10 h-10 rounded-full border border-border bg-background flex items-center justify-center hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors shadow-sm"
            aria-label="Next photo"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
}

export function DoctorProfile() {
  return (
    <section id="about" className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">

        {/* Section heading */}
        <motion.div
          className="text-center mb-14"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Our Clinic</h2>
          <h3 className="text-4xl font-bold text-foreground">A Space Designed for Your Comfort</h3>
        </motion.div>

        {/* Clinic photo carousel — full width */}
        <motion.div
          className="mb-16"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <ClinicCarousel />
        </motion.div>

        {/* Doctor info row — photo left, text right */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">

          <motion.div
            className="relative"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="absolute inset-0 bg-primary/10 rounded-[2rem] transform -rotate-3 scale-105 transition-transform duration-500 hover:rotate-0" />
            <div className="relative aspect-[4/5] rounded-[2rem] overflow-hidden border-8 border-white shadow-2xl">
              <img
                src={doctorImage}
                alt="Dr. Aswathy"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-8 -right-8 bg-white p-6 rounded-2xl shadow-xl max-w-[200px] hidden md:block">
              <div className="flex items-center gap-2 mb-2">
                {[1, 2, 3, 4, 5].map((star) => (
                  <svg key={star} className="w-5 h-5 text-yellow-400" fill="currentColor" viewBox="0 0 20 20">
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                  </svg>
                ))}
              </div>
              <p className="text-sm font-medium text-foreground">5.0 ★ · Top Rated in Aluva</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
          >
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Meet Our Chief Dentist</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-4">Dr. Aswathy</h3>
            <p className="text-xl text-primary font-medium mb-6">Speciality Dental Surgeon · Women-Owned Clinic</p>

            <div className="space-y-6 text-foreground/70 text-lg leading-relaxed mb-10">
              <p>
                "My practice is built on three pillars — warmth, affordability, and excellence. Every patient who walks through our door deserves a smile they're proud to show the world."
              </p>
              <p>
                Dr. Aswathy leads the Smile Lounge with a patient-first philosophy that has earned a perfect 5.0 rating across 265 Google reviews. Known for her polite demeanor, precise technique, and transparent pricing, she combines advanced clinical skills with genuine care for every patient's comfort and outcome.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
              <div className="bg-secondary/50 rounded-2xl p-6 border border-secondary">
                <Users className="h-8 w-8 text-primary mb-4" />
                <h4 className="text-3xl font-bold text-foreground mb-1">265+</h4>
                <p className="text-sm font-medium text-foreground/60">Happy Patients</p>
              </div>
              <div className="bg-secondary/50 rounded-2xl p-6 border border-secondary">
                <Award className="h-8 w-8 text-primary mb-4" />
                <h4 className="text-3xl font-bold text-foreground mb-1">5.0 ★</h4>
                <p className="text-sm font-medium text-foreground/60">Google Rating</p>
              </div>
              <div className="bg-secondary/50 rounded-2xl p-6 border border-secondary">
                <GraduationCap className="h-8 w-8 text-primary mb-4" />
                <h4 className="text-3xl font-bold text-foreground mb-1">10+</h4>
                <p className="text-sm font-medium text-foreground/60">Advanced Certs</p>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
