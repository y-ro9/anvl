import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Play, Eye } from 'lucide-react';

const categories = ['All', 'Wedding', 'Pre-Wedding', 'Cinematic', 'Drone', 'Candid', 'LED Setup', 'Events'];

const portfolioItems = [
  { id: 1, category: 'Wedding', image: '/images/wedding-1.jpg', title: 'Royal Wedding Film', type: 'video' },
  { id: 2, category: 'Pre-Wedding', image: '/images/prewedding-1.jpg', title: 'Romantic Pre-Wedding', type: 'photo' },
  { id: 3, category: 'Drone', image: '/images/drone-1.jpg', title: 'Aerial Venue Shot', type: 'video' },
  { id: 4, category: 'Candid', image: '/images/candid-1.jpg', title: 'Candid Moments', type: 'photo' },
  { id: 5, category: 'LED Setup', image: '/images/led-setup.jpg', title: 'Grand LED Stage', type: 'photo' },
  { id: 6, category: 'Events', image: '/images/event-1.jpg', title: 'Birthday Celebration', type: 'photo' },
  { id: 7, category: 'Cinematic', image: '/images/cinematic-1.jpg', title: 'Cinematic Highlights', type: 'video' },
  { id: 8, category: 'Wedding', image: '/images/hero-wedding.jpg', title: 'Traditional Ceremony', type: 'photo' },
  { id: 9, category: 'Pre-Wedding', image: '/images/candid-1.jpg', title: 'Sunset Romance', type: 'photo' },
];

export default function Portfolio() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeCategory, setActiveCategory] = useState('All');

  const filteredItems = activeCategory === 'All'
    ? portfolioItems
    : portfolioItems.filter(item => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-24 bg-black-light relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <span className="text-gold text-sm font-semibold tracking-widest uppercase">
            Our Portfolio
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 mb-6">
            Showcasing Our <span className="text-gradient-primary">Best Work</span>
          </h2>
          <p className="text-white/70">
            Explore our collection of stunning wedding films, cinematic reels, and beautiful photography.
          </p>
        </motion.div>

        {/* Category Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap justify-center gap-3 mb-12"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setActiveCategory(category)}
              className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all ${
                activeCategory === category
                  ? 'gradient-primary text-white'
                  : 'bg-white/5 text-white/70 hover:bg-white/10 hover:text-white border border-white/10'
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <div className="masonry-grid">
          {filteredItems.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="masonry-item group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-xl">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                
                {/* Overlay Content */}
                <div className="absolute inset-0 flex flex-col items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <motion.div
                    initial={{ scale: 0 }}
                    whileHover={{ scale: 1.1 }}
                    className="w-16 h-16 rounded-full gradient-primary flex items-center justify-center mb-4"
                  >
                    {item.type === 'video' ? (
                      <Play className="w-8 h-8 text-white" fill="white" />
                    ) : (
                      <Eye className="w-8 h-8 text-white" />
                    )}
                  </motion.div>
                  <h3 className="text-white font-heading text-xl font-bold text-center px-4">
                    {item.title}
                  </h3>
                  <span className="text-gold text-sm mt-2">
                    {item.type === 'video' ? 'Watch Reel' : 'View Photos'}
                  </span>
                </div>

                {/* Category Badge */}
                <div className="absolute top-4 left-4 px-3 py-1 rounded-full bg-black/60 backdrop-blur-sm text-xs text-gold font-medium">
                  {item.category}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center mt-12"
        >
          <a
            href="https://wa.me/919204679011?text=Hi, I would like to see more of your work"
            target="_blank"
            rel="noopener noreferrer"
            className="btn-primary px-8 py-4 rounded-full font-semibold inline-flex items-center gap-2"
          >
            <span>Request Full Portfolio</span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
