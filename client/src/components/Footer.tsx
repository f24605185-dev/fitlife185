import { Dumbbell, Phone, Mail, MapPin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-[#0a0a0a] pt-20 pb-10 border-t border-white/10 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Col */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <a href="#" className="flex items-center gap-2 mb-6" data-testid="link-logo-footer">
              <Dumbbell className="w-8 h-8 text-primary" />
              <span className="font-display text-2xl tracking-wider font-bold text-white">
                FIT<span className="text-primary">LIFE</span>
              </span>
            </a>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              The premier destination for serious fitness enthusiasts and those seeking professional health care and rehabilitation services in one integrated facility.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-display text-lg tracking-wider uppercase mb-6">Quick Links</h4>
            <ul className="space-y-3">
              <li><a href="#" data-testid="link-footer-home" className="text-gray-400 hover:text-primary transition-colors text-sm">Home</a></li>
              <li><a href="#services" data-testid="link-footer-services" className="text-gray-400 hover:text-primary transition-colors text-sm">Our Services</a></li>
              <li><a href="#testimonials" data-testid="link-footer-testimonials" className="text-gray-400 hover:text-primary transition-colors text-sm">Success Stories</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white font-display text-lg tracking-wider uppercase mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li>
                <a href="tel:0013159021863" data-testid="link-phone-footer" className="flex items-start gap-3 text-gray-400 hover:text-primary transition-colors group">
                  <Phone className="w-5 h-5 text-primary mt-0.5 group-hover:scale-110 transition-transform" />
                  <span className="text-sm">0013159021863</span>
                </a>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <MapPin className="w-5 h-5 text-primary mt-0.5" />
                <span className="text-sm">123 Iron Avenue<br />Fitness District, NY 10001</span>
              </li>
              <li className="flex items-start gap-3 text-gray-400">
                <Mail className="w-5 h-5 text-primary mt-0.5" />
                <span className="text-sm">info@fitlifegym.com</span>
              </li>
            </ul>
          </div>

          {/* CTA Col */}
          <div>
            <h4 className="text-white font-display text-lg tracking-wider uppercase mb-6">Start Today</h4>
            <p className="text-gray-400 text-sm mb-4">Don't wait to reach your peak potential.</p>
            <a
              href="https://link.apisystem.tech/widget/form/a0VCNTeDqdaEffd6323y"
              target="_blank"
              rel="noopener noreferrer"
              data-testid="link-callback-form-footer"
              className="inline-block w-full text-center px-4 py-3 bg-primary/10 border border-primary text-primary font-bold uppercase text-xs tracking-wider hover:bg-primary hover:text-white transition-all"
            >
              want immediately call back this form
            </a>
          </div>

        </div>

        <div className="pt-8 border-t border-white/10 text-center flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            &copy; {new Date().getFullYear()} Fit Life Gym & Health Care Center. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" data-testid="link-privacy" className="text-gray-500 hover:text-white text-sm transition-colors">Privacy Policy</a>
            <a href="#" data-testid="link-terms" className="text-gray-500 hover:text-white text-sm transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
