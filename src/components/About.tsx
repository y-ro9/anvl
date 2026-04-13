import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Award, Users, Camera, Heart } from 'lucide-react';

const stats = [
  { icon: Camera, value: '500+', label: 'Events Covered' },
  { icon: Users, value: '1000+', label: 'Happy Clients' },
  { icon: Award, value: '10+', label: 'Years Experience' },
  { icon: Heart, value: '100%', label: 'Satisfaction' },
];

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="about" className="py-24 bg-black-light relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-gold/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Image Side */}
          <motion.div
            ref={ref}
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative">
              <img
                src="/images/hero-wedding.jpg"
                alt="Ananya Video Mixing Lab Team"
                className="rounded-2xl shadow-2xl w-full"
              />
              <div className="absolute -bottom-6 -right-6 w-48 h-48 border-2 border-gold/30 rounded-2xl" />
              <div className="absolute -top-6 -left-6 w-32 h-32 gradient-primary rounded-2xl opacity-80" />
            </div>

            {/* Experience Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="absolute -bottom-8 -right-4 md:right-8 bg-black border border-gold/30 rounded-2xl p-6 shadow-xl glow-gold"
            >
              <p className="text-4xl font-heading font-bold text-gradient">10+</p>
              <p className="text-white/70 text-sm">Years of Excellence</p>
            </motion.div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">
              About Us
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 mb-6">
              Capturing Your <span className="text-gradient-primary">Precious Moments</span> with Excellence
            </h2>
            <div className="space-y-4 text-white/70 leading-relaxed">
              <p>
                <strong className="text-white">Ananya Video Mixing Lab</strong> is a trusted name in Munger for premium photography, videography and complete event solutions. We capture your precious moments with cinematic excellence, traditional emotions and modern technology.
              </p>
              <p>
                Our team is professional, friendly and treats every client with utmost respect while delivering outstanding quality. From pre-wedding shoots to complete event coverage, we bring your vision to life with creativity and passion.
              </p>
              <p>
                With state-of-the-art equipment including professional cameras, gimbals, drones, and our in-house mixing lab, we ensure every frame tells your story beautifully.
              </p>
            </div>

            {/* Features */}
            <div className="grid grid-cols-2 gap-4 mt-8">
              {[
                'Cinematic Excellence',
                'In-House Mixing Lab',
                'Latest Equipment',
                'Timely Delivery',
              ].map((feature, index) => (
                <motion.div
                  key={feature}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.4 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <span className="w-2 h-2 bg-gold rounded-full" />
                  <span className="text-white/90 text-sm">{feature}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Stats */}
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-20"
        >
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
              className="text-center p-6 rounded-2xl border border-white/10 bg-white/5 card-hover"
            >
              <stat.icon className="w-8 h-8 text-gold mx-auto mb-4" />
              <p className="text-3xl md:text-4xl font-heading font-bold text-gradient">
                {stat.value}
              </p>
              <p className="text-white/60 text-sm mt-1">{stat.label}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
