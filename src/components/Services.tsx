import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Camera,
  Video,
  Plane,
  Cake,
  Film,
  BookImage,
  Tv,
  Frame,
  Projector,
  PartyPopper,
  Heart,
} from 'lucide-react';

const services = [
  {
    icon: Heart,
    title: 'Pre-Wedding & Post-Wedding Shoots',
    description: 'Romantic and creative shoots at stunning locations to capture your love story.',
    image: '/images/prewedding-1.jpg',
  },
  {
    icon: Video,
    title: 'Cinematic Wedding Videography',
    description: 'Movie-quality wedding films with dramatic storytelling and emotional moments.',
    image: '/images/wedding-1.jpg',
  },
  {
    icon: Camera,
    title: 'Candid & Traditional Photography',
    description: 'Natural candid moments and beautiful traditional portraits for your album.',
    image: '/images/candid-1.jpg',
  },
  {
    icon: Plane,
    title: 'Drone Videography & Aerial Shots',
    description: 'Breathtaking aerial views and cinematic drone footage of your venue and events.',
    image: '/images/drone-1.jpg',
  },
  {
    icon: Cake,
    title: 'Birthday & Corporate Events',
    description: 'Professional coverage for birthdays, corporate events and all celebrations.',
    image: '/images/event-1.jpg',
  },
  {
    icon: Film,
    title: 'Professional Video Editing & Mixing',
    description: 'In-house mixing lab with expert editing, color grading and sound design.',
    image: '/images/cinematic-1.jpg',
  },
  {
    icon: BookImage,
    title: 'Karizma Album Design & Printing',
    description: 'Premium quality photo albums with elegant designs and superior printing.',
    image: '/images/hero-wedding.jpg',
  },
  {
    icon: Tv,
    title: 'Wedding LED Video Wall Setup',
    description: 'Large LED screens and video walls for stunning visual displays at your event.',
    image: '/images/led-setup.jpg',
  },
  {
    icon: Frame,
    title: 'Lighted Photo Frames',
    description: 'Beautiful LED-lit photo frames to showcase your precious memories.',
    image: '/images/candid-1.jpg',
  },
  {
    icon: Projector,
    title: 'Projector & Screen Setup',
    description: 'High-quality projectors and screens for presentations and video playback.',
    image: '/images/equipment.jpg',
  },
  {
    icon: PartyPopper,
    title: 'Full Event Organisation Support',
    description: 'Complete event management support from planning to execution.',
    image: '/images/led-setup.jpg',
  },
];

export default function Services() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="services" className="py-24 bg-black relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-accent/10 rounded-full blur-[150px] -translate-y-1/2" />
      <div className="absolute top-20 right-0 w-72 h-72 bg-gold/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-gold text-sm font-semibold tracking-widest uppercase">
            Our Services
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 mb-6">
            Complete <span className="text-gradient-primary">Wedding & Event</span> Solutions
          </h2>
          <p className="text-white/70">
            From pre-wedding shoots to LED setups, we offer everything you need to make your special day unforgettable.
          </p>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <motion.div
              key={service.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-2xl border-gradient card-hover"
            >
              {/* Background Image */}
              <div className="absolute inset-0">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black via-black/80 to-black/40" />
              </div>

              {/* Content */}
              <div className="relative p-6 h-full min-h-[280px] flex flex-col justify-end">
                <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <service.icon className="w-7 h-7 text-white" />
                </div>
                <h3 className="font-heading text-xl font-bold text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-white/70 text-sm leading-relaxed">
                  {service.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-12"
        >
          <a
            href="#contact"
            className="btn-gold px-8 py-4 rounded-full font-semibold inline-flex items-center gap-2"
          >
            Get a Custom Quote
          </a>
        </motion.div>
      </div>
    </section>
  );
}
