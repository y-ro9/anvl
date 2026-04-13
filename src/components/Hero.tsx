import { motion } from 'framer-motion';
import { Play, Calendar, Eye, MessageCircle } from 'lucide-react';

export default function Hero() {
  return (
    <section id="home" className="relative h-screen min-h-[700px] overflow-hidden">
      {/* Video Background */}
      <div className="absolute inset-0">
        <video
          autoPlay
          muted
          loop
          playsInline
          className="w-full h-full object-cover"
        >
          <source src="/videos/hero-bg.mp4" type="video/mp4" />
        </video>
        <div className="hero-overlay absolute inset-0" />
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-[100px]" />
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/20 rounded-full blur-[120px]" />

      {/* Content */}
      <div className="relative z-10 h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-4xl">
            {/* Tagline */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gold/30 bg-gold/10 text-gold text-sm font-medium">
                <span className="w-2 h-2 bg-gold rounded-full animate-pulse" />
                Mixing Lab & Digital Studio
              </span>
            </motion.div>

            {/* Main Heading */}
            <motion.h1
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="font-heading text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-[0.95] mb-6"
            >
              <span className="text-white">Ananya</span>
              <br />
              <span className="text-gradient">Video Mixing Lab</span>
            </motion.h1>

            {/* Sub Taglines */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="space-y-2 mb-8"
            >
              <p className="text-xl md:text-2xl text-white/90 font-light">
                <span className="text-accent">Cinematic</span> • <span className="text-gold">Candid</span> • <span className="text-teal">Traditional</span>
              </p>
              <p className="text-lg md:text-xl text-white/70">
                Capturing Emotions with Perfection | Complete Wedding & Event Solutions
              </p>
            </motion.div>

            {/* CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-wrap gap-4 mb-10"
            >
              <motion.a
                href="#contact"
                className="btn-primary px-8 py-4 rounded-full font-semibold text-white flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <span className="flex items-center gap-2">
                  <Calendar size={20} />
                  Book Your Event
                </span>
              </motion.a>
              <motion.a
                href="#portfolio"
                className="px-8 py-4 rounded-full font-semibold text-white border-2 border-white/30 hover:border-gold hover:text-gold transition-colors flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <Eye size={20} />
                View Our Work
              </motion.a>
              <motion.a
                href="https://wa.me/919204679011"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-gold px-8 py-4 rounded-full font-semibold flex items-center gap-2"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                <MessageCircle size={20} />
                WhatsApp Us
              </motion.a>
            </motion.div>

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex items-center gap-6 text-white/70"
            >
              <a
                href="tel:+919204679011"
                className="flex items-center gap-2 hover:text-gold transition-colors"
              >
                <span className="w-10 h-10 rounded-full gradient-primary flex items-center justify-center">
                  <Play size={16} fill="white" />
                </span>
                <div>
                  <p className="text-xs text-white/50">Call Now</p>
                  <p className="font-semibold text-white">92046 79011</p>
                </div>
              </a>
              <div className="h-10 w-px bg-white/20" />
              <p className="text-sm">
                Pre & Post Wedding | Drone | Editing | LED Setup
              </p>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2"
        >
          <motion.div className="w-1.5 h-1.5 bg-gold rounded-full" />
        </motion.div>
      </motion.div>
    </section>
  );
}
