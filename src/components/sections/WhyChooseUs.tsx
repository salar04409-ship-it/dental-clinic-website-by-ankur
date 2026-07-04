import { motion } from "framer-motion";
import { SmilePlus, Zap, CreditCard, HeartHandshake } from "lucide-react";

const features = [
  {
    icon: SmilePlus,
    title: "100% Happy Patients",
    desc: "Every treatment comes with our satisfaction guarantee. Your comfort and result are our top priorities."
  },
  {
    icon: Zap,
    title: "Advanced Technology",
    desc: "State-of-the-art equipment for precise, painless procedures. From 3D scanning to laser dentistry."
  },
  {
    icon: CreditCard,
    title: "No Cost EMI",
    desc: "Flexible payment plans so premium dental care is always accessible and affordable for your family."
  },
  {
    icon: HeartHandshake,
    title: "Free Consultation for Seniors",
    desc: "Because healthy smiles matter at every age. Special care programs tailored for senior citizens."
  }
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4 md:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          
          <div>
            <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-3">Why Choose Us</h2>
            <h3 className="text-4xl md:text-5xl font-bold text-foreground mb-6 leading-tight">Setting a new standard in modern dentistry</h3>
            <p className="text-lg text-foreground/70 mb-8 leading-relaxed">
              We've reimagined the dental experience to be calm, transparent, and built around you. No rushed appointments, no hidden costs, just exceptional care.
            </p>
            <div className="h-1 w-20 bg-primary rounded-full"></div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:gap-8">
            {features.map((feature, i) => (
              <motion.div 
                key={i}
                className="bg-card border border-border p-8 rounded-3xl hover:shadow-xl transition-all duration-300 group"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.6 }}
              >
                <div className="w-14 h-14 bg-secondary rounded-2xl flex items-center justify-center text-primary mb-6 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className="h-7 w-7" />
                </div>
                <h4 className="text-xl font-bold text-foreground mb-3">{feature.title}</h4>
                <p className="text-foreground/70 leading-relaxed">
                  {feature.desc}
                </p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
