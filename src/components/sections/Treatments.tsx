import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

import imgDigitalSmile   from "@/assets/treat-digital-smile.jpg";
import imgWhitening      from "@/assets/treat-whitening.jpg";
import imgVeneers        from "@/assets/treat-veneers.jpg";
import imgSmileMakeover  from "@/assets/treat-smile-makeover.jpg";
import imgGumContouring  from "@/assets/treat-gum-contouring.jpg";
import imgImplants       from "@/assets/treat-implants.jpg";
import imgCrownBridge    from "@/assets/treat-crown-bridge.jpg";
import imgDentures       from "@/assets/treat-dentures.jpg";
import imgFilling        from "@/assets/treat-filling.jpg";
import imgFullMouth      from "@/assets/treat-full-mouth.jpg";
import imgRootCanal      from "@/assets/treat-root-canal.jpg";
import imgCleaning       from "@/assets/treat-cleaning.jpg";
import imgPediatric      from "@/assets/treat-pediatric.jpg";
import imgExtraction     from "@/assets/treat-extraction.jpg";
import imgPreventive     from "@/assets/treat-preventive.jpg";

const treatments = {
  cosmetic: [
    { name: "Digital Smile Designing", desc: "Preview your perfect smile before treatment begins using 3D modeling.", img: imgDigitalSmile },
    { name: "Teeth Whitening",         desc: "Professional laser whitening for a brighter, stain-free smile in one visit.", img: imgWhitening },
    { name: "Porcelain Veneers",       desc: "Custom ultra-thin shells to correct chips, gaps, or discoloration.", img: imgVeneers },
    { name: "Smile Makeover",          desc: "A comprehensive combination of treatments for a complete transformation.", img: imgSmileMakeover },
    { name: "Gum Contouring",          desc: "Reshaping the gum line for a perfectly balanced, symmetrical smile.", img: imgGumContouring },
  ],
  restorative: [
    { name: "Dental Implants",    desc: "Permanent, natural-looking replacements for missing teeth.", img: imgImplants },
    { name: "Crowns & Bridges",   desc: "Restore damaged teeth and bridge gaps with durable ceramic prosthetics.", img: imgCrownBridge },
    { name: "Dentures",           desc: "Comfortable, custom-fitted removable replacements for multiple missing teeth.", img: imgDentures },
    { name: "Tooth Fillings",     desc: "Tooth-colored composite resins to treat cavities invisibly.", img: imgFilling },
    { name: "Full Mouth Rehab",   desc: "Extensive restorative treatments to rebuild full dental function.", img: imgFullMouth },
  ],
  general: [
    { name: "Root Canal Treatment", desc: "Painless procedure to save severely infected or decayed teeth.", img: imgRootCanal },
    { name: "Dental Cleaning",      desc: "Professional scaling and polishing for optimal oral hygiene.", img: imgCleaning },
    { name: "Pediatric Dentistry",  desc: "Gentle, anxiety-free dental care specially designed for children.", img: imgPediatric },
    { name: "Tooth Extractions",    desc: "Safe, painless removal of problematic or impacted teeth.", img: imgExtraction },
    { name: "Preventive Care",      desc: "Regular checkups, fluoride treatments, and sealants to prevent decay.", img: imgPreventive },
  ],
};

function TreatmentCard({ item, index }: { item: { name: string; desc: string; img: string }; index: number }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      custom={index}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.07, duration: 0.5, ease: "easeOut" }}
      className="relative rounded-2xl overflow-hidden shadow-md cursor-pointer group aspect-[4/3]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Background image */}
      <img
        src={item.img}
        alt={item.name}
        className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
      />

      {/* Base gradient — always visible at bottom */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />

      {/* Treatment name — always visible */}
      <div className="absolute bottom-0 left-0 right-0 p-5 z-10">
        <h4 className="text-white font-bold text-lg leading-tight drop-shadow-md">
          {item.name}
        </h4>

        {/* Description — slides up on hover */}
        <AnimatePresence>
          {hovered && (
            <motion.p
              key="desc"
              initial={{ opacity: 0, y: 8, height: 0 }}
              animate={{ opacity: 1, y: 0, height: "auto" }}
              exit={{ opacity: 0, y: 8, height: 0 }}
              transition={{ duration: 0.22 }}
              className="text-white/85 text-sm mt-1.5 leading-relaxed overflow-hidden"
            >
              {item.desc}
            </motion.p>
          )}
        </AnimatePresence>
      </div>

      {/* Teal accent bar at top on hover */}
      <motion.div
        className="absolute top-0 left-0 right-0 h-1 bg-primary origin-left"
        initial={{ scaleX: 0 }}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.3 }}
      />
    </motion.div>
  );
}

export function Treatments() {
  return (
    <section id="treatments" className="py-24 bg-secondary/30">
      <div className="container mx-auto px-4 md:px-8">

        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Our Services</h2>
          <h3 className="text-4xl font-bold text-foreground mb-6">Comprehensive Dental Care</h3>
          <p className="text-lg text-foreground/70">
            From routine checkups to complete smile makeovers, we offer a full spectrum of treatments under one roof, using the latest clinical technology.
          </p>
        </div>

        <Tabs defaultValue="cosmetic" className="w-full">
          <div className="flex justify-center mb-12">
            <TabsList className="bg-background border border-border p-1 rounded-full h-auto">
              <TabsTrigger value="cosmetic"    className="rounded-full px-6 py-3 text-sm md:text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Cosmetic</TabsTrigger>
              <TabsTrigger value="restorative" className="rounded-full px-6 py-3 text-sm md:text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">Restorative</TabsTrigger>
              <TabsTrigger value="general"     className="rounded-full px-6 py-3 text-sm md:text-base data-[state=active]:bg-primary data-[state=active]:text-primary-foreground">General</TabsTrigger>
            </TabsList>
          </div>

          {(Object.entries(treatments) as [string, typeof treatments.cosmetic][]).map(([category, items]) => (
            <TabsContent
              key={category}
              value={category}
              className="mt-0 focus-visible:outline-none focus-visible:ring-0"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {items.map((item, index) => (
                  <TreatmentCard key={item.name} item={item} index={index} />
                ))}
              </div>
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </section>
  );
}
