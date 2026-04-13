import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    id: 1,
    name: 'Rahul & Priya Sharma',
    event: 'Wedding, Munger',
    image: '/images/testimonial-1.jpg',
    text: 'Ananya Video Mixing Lab captured our wedding beautifully! The cinematic video still gives us goosebumps. The team was professional, friendly and made us feel so comfortable. Highly recommended!',
    rating: 5,
  },
  {
    id: 2,
    name: 'Amit & Neha Singh',
    event: 'Pre-Wedding Shoot',
    image: '/images/testimonial-2.jpg',
    text: 'Our pre-wedding shoot was magical! The drone shots were breathtaking and the editing quality was outstanding. They truly understand how to capture emotions.',
    rating: 5,
  },
  {
    id: 3,
    name: 'Vikash Kumar',
    event: 'Corporate Event',
    image: '/images/testimonial-3.jpg',
    text: 'Excellent service for our corporate event. The LED setup was impressive and the video coverage was top-notch. Very professional team with great attention to detail.',
    rating: 5,
  },
  {
    id: 4,
    name: 'Sunita & Rajesh Gupta',
    event: 'Wedding Anniversary',
    image: '/images/testimonial-1.jpg',
    text: 'We hired them for our 25th anniversary celebration. The album they created brought tears to our eyes. Such dedication and quality work!',
    rating: 5,
  },
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [activeIndex, setActiveIndex] = useState(0);

  const nextTestimonial = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-black-light relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-gold/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-gold text-sm font-semibold tracking-widest uppercase">
            Testimonials
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 mb-6">
            What Our <span className="text-gradient-primary">Clients Say</span>
          </h2>
          <p className="text-white/70">
            Don't just take our word for it - hear from the families who trusted us with their special moments.
          </p>
        </motion.div>

        {/* Testimonial Slider */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative max-w-4xl mx-auto"
        >
          {/* Main Testimonial */}
          <div className="bg-gradient-to-br from-white/5 to-white/[0.02] border border-white/10 rounded-3xl p-8 md:p-12">
            <Quote className="w-12 h-12 text-gold/30 mb-6" />
            
            <div className="flex flex-col md:flex-row gap-8 items-center">
              {/* Image */}
              <div className="flex-shrink-0">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-gold/30">
                  <img
                    src={testimonials[activeIndex].image}
                    alt={testimonials[activeIndex].name}
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Content */}
              <div className="flex-1 text-center md:text-left">
                <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-6 font-light italic">
                  "{testimonials[activeIndex].text}"
                </p>
                
                {/* Rating */}
                <div className="flex justify-center md:justify-start gap-1 mb-4">
                  {[...Array(testimonials[activeIndex].rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 text-gold fill-gold" />
                  ))}
                </div>

                <h4 className="font-heading text-xl font-bold text-white">
                  {testimonials[activeIndex].name}
                </h4>
                <p className="text-gold text-sm">{testimonials[activeIndex].event}</p>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-center items-center gap-4 mt-8">
            <button
              onClick={prevTestimonial}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:border-gold hover:text-gold transition-colors"
            >
              <ChevronLeft className="w-6 h-6" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, index) => (
                <button
                  key={index}
                  onClick={() => setActiveIndex(index)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    index === activeIndex
                      ? 'bg-gold w-8'
                      : 'bg-white/30 hover:bg-white/50'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="w-12 h-12 rounded-full border border-white/20 flex items-center justify-center text-white/70 hover:border-gold hover:text-gold transition-colors"
            >
              <ChevronRight className="w-6 h-6" />
            </button>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
