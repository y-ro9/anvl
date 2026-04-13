import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Users,
  Camera,
  Building,
  CheckCircle,
  Heart,
  Clock,
} from 'lucide-react';

const reasons = [
  {
    icon: Users,
    title: 'Professional & Friendly Team',
    description: 'Our experienced team treats every client with respect and delivers exceptional service with a warm, friendly approach.',
  },
  {
    icon: Camera,
    title: 'Latest Equipment',
    description: 'Sony cameras, DJI Ronin gimbals, professional drones, and cutting-edge editing software for superior quality.',
  },
  {
    icon: Building,
    title: 'In-House Mixing Lab',
    description: 'Our dedicated mixing lab ensures superior video editing, color grading, and sound design under one roof.',
  },
  {
    icon: CheckCircle,
    title: 'Complete One-Stop Solution',
    description: 'From shooting to editing, album design to LED setup - we handle everything for your event.',
  },
  {
    icon: Heart,
    title: 'Respectful Service',
    description: 'We understand the importance of your special moments and capture them with care and professionalism.',
  },
  {
    icon: Clock,
    title: 'Timely Delivery',
    description: 'We value your time and ensure all deliverables are completed within the promised timeline.',
  },
];

export default function WhyChooseUs() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 bg-black relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-1/2 w-[600px] h-[600px] bg-gradient-to-br from-primary/20 to-accent/20 rounded-full blur-[200px] -translate-x-1/2 -translate-y-1/2" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-gold text-sm font-semibold tracking-widest uppercase">
            Why Choose Us
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 mb-6">
            The <span className="text-gradient">Ananya</span> Difference
          </h2>
          <p className="text-white/70">
            Discover why hundreds of families trust us with their most precious moments.
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative group"
            >
              <div className="p-8 rounded-2xl bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 h-full card-hover">
                {/* Icon */}
                <div className="w-16 h-16 rounded-2xl gradient-gold flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <reason.icon className="w-8 h-8 text-black" />
                </div>

                <h3 className="font-heading text-xl font-bold text-white mb-3">
                  {reason.title}
                </h3>
                <p className="text-white/60 leading-relaxed">
                  {reason.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* 100% Satisfaction Badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={isInView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 text-center"
        >
          <div className="inline-flex items-center gap-4 px-8 py-4 rounded-full border-gradient bg-black">
            <div className="w-12 h-12 rounded-full gradient-primary flex items-center justify-center">
              <CheckCircle className="w-6 h-6 text-white" />
            </div>
            <div className="text-left">
              <p className="text-2xl font-heading font-bold text-gradient">100% Client Satisfaction</p>
              <p className="text-white/60 text-sm">Our commitment to excellence in every project</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
