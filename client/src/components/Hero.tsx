import { motion } from "framer-motion";
import { ArrowRight, ActivitySquare } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden" data-testid="section-hero">
      {/* Background Image & Overlays */}
      <div className="absolute inset-0 z-0">
        {/* landing page hero dark gym with weights */}
        <img
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=1920&auto=format&fit=crop"
          alt="Dark intense gym environment"
          className="w-full h-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-background via-background/90 to-background/40"></div>
        <div className="absolute inset-0 bg-grid-pattern opacity-20"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
        <div className="max-w-3xl">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-2 mb-6"
          >
            <ActivitySquare className="w-5 h-5 text-primary" />
            <span className="text-primary font-bold tracking-widest uppercase text-sm">
              Elite Gym & Health Care Center
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-5xl sm:text-6xl md:text-8xl font-black text-white leading-[1.1] tracking-tight mb-6 font-display"
          >
            PUSH BEYOND <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-orange-400 text-glow">
              YOUR LIMITS
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-lg md:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed"
          >
            Experience world-class training facilities seamlessly integrated with professional health care services. Your ultimate transformation starts today.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col sm:flex-row gap-4"
          >
            <a
              href="https://link.apisystem.tech/widget/form/a0VCNTeDqdaEffd6323y"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-callback-form-hero"
              className="group relative inline-flex items-center justify-center px-8 py-4 font-bold text-white uppercase tracking-widest bg-primary overflow-hidden transition-all hover:scale-[1.02] active:scale-95 box-glow"
            >
              <div className="absolute inset-0 w-full h-full bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1.5s_infinite]"></div>
              <span className="relative flex items-center gap-2">
                want immediately call back this form
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </span>
            </a>
            
            <a
              href="tel:0013159021863"
              data-testid="link-phone-hero"
              className="inline-flex items-center justify-center px-8 py-4 font-bold text-white uppercase tracking-widest border-2 border-white/20 hover:border-primary hover:bg-primary/10 transition-all"
            >
              Call 0013159021863
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
