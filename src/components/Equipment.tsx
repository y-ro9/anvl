import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Camera,
  Video,
  Plane,
  Tv,
  Projector,
  Mic,
  Lightbulb,
  HardDrive,
} from 'lucide-react';

const equipment = [
  { icon: Camera, name: 'Sony Professional Cameras', desc: 'Full-frame mirrorless' },
  { icon: Video, name: 'DJI Ronin Gimbals', desc: '3-axis stabilization' },
  { icon: Plane, name: 'DJI Drones', desc: '4K aerial footage' },
  { icon: Tv, name: 'LED Video Walls', desc: 'Various sizes available' },
  { icon: Projector, name: 'HD Projectors', desc: 'Crystal clear display' },
  { icon: Mic, name: 'Professional Audio', desc: 'Studio-quality sound' },
  { icon: Lightbulb, name: 'Studio Lighting', desc: 'Softboxes & LED panels' },
  { icon: HardDrive, name: 'Editing Workstations', desc: 'High-performance systems' },
];

export default function Equipment() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section className="py-24 bg-black-light relative overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src="/images/equipment.jpg"
          alt="Professional Equipment"
          className="w-full h-full object-cover opacity-20"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-black via-black/95 to-black/80" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="text-gold text-sm font-semibold tracking-widest uppercase">
              Our Equipment
            </span>
            <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 mb-6">
              Professional <span className="text-gradient-primary">Gear</span> for Premium Quality
            </h2>
            <p className="text-white/70 mb-8 leading-relaxed">
              We invest in the latest professional equipment to ensure every project meets the highest standards. From cinema-grade cameras to professional drones, our gear enables us to capture your moments with exceptional quality.
            </p>

            {/* Equipment Grid */}
            <div className="grid grid-cols-2 gap-4">
              {equipment.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
                  className="flex items-center gap-3 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-gold/30 transition-colors"
                >
                  <div className="w-10 h-10 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                    <item.icon className="w-5 h-5 text-white" />
                  </div>
                  <div>
                    <p className="text-white text-sm font-medium">{item.name}</p>
                    <p className="text-white/50 text-xs">{item.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Visual */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative hidden lg:block"
          >
            <div className="relative">
              <div className="absolute inset-0 gradient-primary rounded-3xl blur-3xl opacity-30" />
              <img
                src="/images/equipment.jpg"
                alt="Professional Equipment"
                className="relative rounded-3xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -left-6 w-48 h-48 border-2 border-gold/30 rounded-3xl" />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
