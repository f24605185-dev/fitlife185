import { motion } from "framer-motion";
import { PhoneCall } from "lucide-react";

export default function BannerCTA() {
  return (
    <section className="relative py-20 overflow-hidden bg-primary">
      <div className="absolute inset-0 bg-grid-pattern opacity-20 mix-blend-overlay"></div>
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <h2 className="text-4xl md:text-6xl font-black text-white font-display tracking-tight uppercase mb-6 drop-shadow-lg">
            Ready to change your life?
          </h2>
          <p className="text-white/90 text-lg md:text-xl max-w-2xl mx-auto mb-10 font-medium">
            Join Fit Life Gym and Health Care Center today. Professional trainers and health care specialists are waiting for you.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center items-center gap-6">
            <a
              href="https://link.apisystem.tech/widget/form/a0VCNTeDqdaEffd6323y"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-callback-form-cta"
              className="w-full sm:w-auto px-8 py-4 bg-white text-primary font-black uppercase tracking-widest text-sm hover:bg-gray-100 transition-colors shadow-xl"
            >
              want immediately call back this form
            </a>
            
            <a
              href="tel:0013159021863"
              data-testid="link-phone-cta"
              className="w-full sm:w-auto flex items-center justify-center gap-3 px-8 py-4 bg-transparent border-2 border-white text-white font-black uppercase tracking-widest text-sm hover:bg-white/10 transition-colors"
            >
              <PhoneCall className="w-5 h-5" />
              Call 0013159021863
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
