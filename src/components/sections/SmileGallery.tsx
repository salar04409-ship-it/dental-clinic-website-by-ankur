import { useState, useRef, useCallback, useEffect } from "react";
import { motion } from "framer-motion";
import beforeImg from "@/assets/before-teeth.jpg";
import afterImg from "@/assets/after-teeth.jpg";

export function SmileGallery() {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width));
    const percent = Math.max(0, Math.min((x / rect.width) * 100, 100));
    setSliderPosition(percent);
  }, []);

  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;
      handleMove(e.clientX);
    },
    [isDragging, handleMove]
  );

  const onMouseUp = useCallback(() => setIsDragging(false), []);

  const onTouchMove = useCallback(
    (e: TouchEvent) => {
      if (!isDragging) return;
      handleMove(e.touches[0].clientX);
    },
    [isDragging, handleMove]
  );

  const onTouchEnd = useCallback(() => setIsDragging(false), []);

  useEffect(() => {
    if (isDragging) {
      window.addEventListener("mousemove", onMouseMove);
      window.addEventListener("mouseup", onMouseUp);
      window.addEventListener("touchmove", onTouchMove, { passive: false });
      window.addEventListener("touchend", onTouchEnd);
    }
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
      window.removeEventListener("touchmove", onTouchMove);
      window.removeEventListener("touchend", onTouchEnd);
    };
  }, [isDragging, onMouseMove, onMouseUp, onTouchMove, onTouchEnd]);

  return (
    <section id="gallery" className="py-24 bg-foreground text-background overflow-hidden">
      <div className="container mx-auto px-4 md:px-8">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Transformation Gallery</h2>
          <h3 className="text-4xl font-bold text-white mb-6">Real Results, Real Confidence</h3>
          <p className="text-lg text-white/70">Slide to see the dramatic difference our premium aesthetic treatments can make.</p>
        </div>

        <motion.div
          className="max-w-4xl mx-auto relative rounded-3xl overflow-hidden shadow-2xl bg-black select-none"
          ref={containerRef}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          {/* AFTER IMAGE (Background) */}
          <div className="relative aspect-[16/9] w-full">
            <img src={afterImg} alt="After treatment" className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
            <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/30 text-white font-medium text-sm z-10 pointer-events-none">
              After
            </div>
          </div>

          {/* BEFORE IMAGE (Foreground clipped) */}
          <div
            className="absolute inset-0 z-10 pointer-events-none"
            style={{ clipPath: `inset(0 ${100 - sliderPosition}% 0 0)` }}
          >
            <img src={beforeImg} alt="Before treatment" className="absolute inset-0 w-full h-full object-cover pointer-events-none" />
            <div className="absolute top-6 left-6 bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/20 text-white font-medium text-sm pointer-events-none">
              Before
            </div>
          </div>

          {/* DRAG HANDLE */}
          <div
            className="absolute top-0 bottom-0 z-20 w-1 bg-white cursor-ew-resize hover:bg-primary transition-colors duration-200"
            style={{ left: `${sliderPosition}%`, transform: "translateX(-50%)" }}
            onMouseDown={(e) => {
              setIsDragging(true);
              handleMove(e.clientX);
            }}
            onTouchStart={(e) => {
              e.preventDefault();
              setIsDragging(true);
              handleMove(e.touches[0].clientX);
            }}
          >
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-10 h-10 bg-white rounded-full flex items-center justify-center shadow-lg border-2 border-primary/20 text-primary">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M8 12h8m-8 0l4-4m-4 4l4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M16 12l-4-4m4 4l-4 4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </motion.div>

        <div className="mt-8 text-center">
          <p className="text-white/80 font-medium text-lg">Smile Makeover &amp; Porcelain Veneers</p>
        </div>
      </div>
    </section>
  );
}
