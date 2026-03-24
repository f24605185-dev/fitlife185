import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

const testimonials = [
  {
    name: "Michael T.",
    role: "Member since 2022",
    content: "The combination of heavy lifting equipment and the health care center is unmatched. When I tweaked my shoulder, the in-house physio had me back to 100% in weeks.",
    rating: 5
  },
  {
    name: "Sarah L.",
    role: "Marathon Runner",
    content: "Fit Life completely changed how I train. The cardio setup is fantastic, and knowing there are medical professionals on site gives me total peace of mind.",
    rating: 5
  },
  {
    name: "David K.",
    role: "Personal Training Client",
    content: "I requested an immediate callback using their form and was in the gym the next day. The staff is professional, the atmosphere is electric. Highly recommended.",
    rating: 5
  }
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 bg-background relative overflow-hidden" data-testid="section-testimonials">
      {/* Decorative background elements */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-primary/5 rounded-full blur-[100px]"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold tracking-widest text-primary uppercase mb-2">Real Results</h2>
          <h3 className="text-4xl md:text-5xl font-black text-white font-display uppercase tracking-tight">
            Member Success Stories
          </h3>
          <div className="w-24 h-1 bg-primary mx-auto mt-6"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              data-testid={`card-testimonial-${index}`}
              className="bg-secondary p-8 relative group"
            >
              <Quote className="absolute top-6 right-6 w-12 h-12 text-white/5 transform group-hover:scale-110 transition-transform duration-300" />
              
              <div className="flex gap-1 mb-6">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                ))}
              </div>
              
              <p className="text-gray-300 italic mb-8 relative z-10 leading-relaxed">
                "{testimonial.content}"
              </p>
              
              <div>
                <h4 className="font-bold text-white font-display uppercase tracking-wider text-xl">
                  {testimonial.name}
                </h4>
                <p className="text-primary text-sm font-medium">
                  {testimonial.role}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
