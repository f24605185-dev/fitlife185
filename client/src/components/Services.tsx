import { motion } from "framer-motion";
import { Dumbbell, HeartPulse, Stethoscope, Salad } from "lucide-react";

const services = [
  {
    icon: <Dumbbell className="w-10 h-10" />,
    title: "Strength & Conditioning",
    description: "State-of-the-art free weights, machines, and platforms for serious lifting and muscle building."
  },
  {
    icon: <HeartPulse className="w-10 h-10" />,
    title: "Cardio Fitness",
    description: "High-end treadmills, rowers, and ellipticals to optimize your cardiovascular endurance."
  },
  {
    icon: <Stethoscope className="w-10 h-10" />,
    title: "Health Care Center",
    description: "On-site physical therapists and medical professionals to support your recovery and wellness."
  },
  {
    icon: <Salad className="w-10 h-10" />,
    title: "Nutrition Counseling",
    description: "Personalized dietary plans tailored by experts to fuel your workouts and achieve your goals."
  }
];

export default function Services() {
  return (
    <section id="services" className="py-24 bg-secondary relative" data-testid="section-services">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-2">What We Offer</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white font-display uppercase tracking-tight">
            Complete Health & Fitness
          </h3>
          <div className="w-24 h-1 bg-primary mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-background border border-white/5 p-8 group hover:border-primary/50 transition-colors duration-300 relative overflow-hidden"
            >
              {/* Hover gradient background */}
              <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative z-10">
                <div className="text-primary mb-6 transform group-hover:scale-110 transition-transform duration-300 origin-left">
                  {service.icon}
                </div>
                <h4 className="text-xl font-bold text-white mb-3 font-display uppercase tracking-wide">
                  {service.title}
                </h4>
                <p className="text-gray-400 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
