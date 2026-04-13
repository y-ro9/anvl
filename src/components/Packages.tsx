import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Check, Star, Crown, Sparkles } from 'lucide-react';

const packages = [
  {
    name: 'Basic',
    icon: Sparkles,
    price: 'Starting',
    description: 'Perfect for intimate ceremonies and small events',
    features: [
      'Traditional Photography',
      'Basic Videography',
      '4 Hours Coverage',
      '200+ Edited Photos',
      'Highlight Video (3-5 min)',
      'Digital Delivery',
      'Basic Photo Album',
    ],
    popular: false,
  },
  {
    name: 'Premium',
    icon: Star,
    price: 'Most Popular',
    description: 'Complete coverage for your special day',
    features: [
      'Candid + Traditional Photography',
      'Cinematic Videography',
      'Full Day Coverage',
      '500+ Edited Photos',
      'Cinematic Film (10-15 min)',
      'Drone Aerial Shots',
      'Premium Karizma Album',
      'LED Photo Frame',
      'Same Day Edit Teaser',
    ],
    popular: true,
  },
  {
    name: 'Luxury',
    icon: Crown,
    price: 'All Inclusive',
    description: 'The ultimate wedding experience',
    features: [
      'Everything in Premium',
      'Pre-Wedding Shoot',
      'Post-Wedding Shoot',
      'Multi-Day Coverage',
      '1000+ Edited Photos',
      'Feature Film (20-30 min)',
      'LED Video Wall Setup',
      'Multiple Albums',
      'Priority Editing',
      'Projector & Screen Setup',
      'Dedicated Team',
    ],
    popular: false,
  },
];

export default function Packages() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="packages" className="py-24 bg-black relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-1/2 right-0 w-96 h-96 bg-gold/10 rounded-full blur-[150px] translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-primary/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-gold text-sm font-semibold tracking-widest uppercase">
            Our Packages
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 mb-6">
            Choose Your <span className="text-gradient-primary">Perfect Package</span>
          </h2>
          <p className="text-white/70">
            Flexible packages designed to fit your needs and budget. Contact us for custom quotes.
          </p>
        </motion.div>

        {/* Packages Grid */}
        <div className="grid md:grid-cols-3 gap-8">
          {packages.map((pkg, index) => (
            <motion.div
              key={pkg.name}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.15 }}
              className={`relative rounded-3xl p-8 ${
                pkg.popular
                  ? 'bg-gradient-to-br from-primary/20 to-accent/20 border-2 border-gold/50 scale-105'
                  : 'bg-white/5 border border-white/10'
              } card-hover`}
            >
              {/* Popular Badge */}
              {pkg.popular && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-6 py-2 rounded-full gradient-gold text-black text-sm font-bold">
                  Most Popular
                </div>
              )}

              {/* Header */}
              <div className="text-center mb-8">
                <div className={`w-16 h-16 rounded-2xl mx-auto mb-4 flex items-center justify-center ${
                  pkg.popular ? 'gradient-gold' : 'gradient-primary'
                }`}>
                  <pkg.icon className={`w-8 h-8 ${pkg.popular ? 'text-black' : 'text-white'}`} />
                </div>
                <h3 className="font-heading text-2xl font-bold text-white mb-2">
                  {pkg.name}
                </h3>
                <p className="text-gold font-semibold">{pkg.price}</p>
                <p className="text-white/60 text-sm mt-2">{pkg.description}</p>
              </div>

              {/* Features */}
              <ul className="space-y-3 mb-8">
                {pkg.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <Check className={`w-5 h-5 flex-shrink-0 mt-0.5 ${pkg.popular ? 'text-gold' : 'text-teal'}`} />
                    <span className="text-white/80 text-sm">{feature}</span>
                  </li>
                ))}
              </ul>

              {/* CTA */}
              <a
                href={`https://wa.me/919204679011?text=Hi, I am interested in the ${pkg.name} package`}
                target="_blank"
                rel="noopener noreferrer"
                className={`block w-full py-4 rounded-full font-semibold text-center transition-all ${
                  pkg.popular
                    ? 'btn-gold'
                    : 'border-2 border-white/20 text-white hover:border-gold hover:text-gold'
                }`}
              >
                Get Quote
              </a>
            </motion.div>
          ))}
        </div>

        {/* Note */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="text-center text-white/50 text-sm mt-12"
        >
          * Prices vary based on event requirements. Contact us for a detailed quote.
        </motion.p>
      </div>
    </section>
  );
}
