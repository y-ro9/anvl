import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  Phone,
  MessageCircle,
  MapPin,
  Clock,
  Send,
  Instagram,
  Facebook,
  Youtube,
} from 'lucide-react';

export default function Contact() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    eventType: '',
    eventDate: '',
    message: '',
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const text = `Hi, I'm ${formData.name}.%0A%0AEvent Type: ${formData.eventType}%0AEvent Date: ${formData.eventDate}%0A%0AMessage: ${formData.message}%0A%0APhone: ${formData.phone}`;
    window.open(`https://wa.me/919204679011?text=${text}`, '_blank');
  };

  return (
    <section id="contact" className="py-24 bg-black relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-primary/10 rounded-full blur-[150px]" />
      <div className="absolute bottom-0 left-0 w-72 h-72 bg-accent/10 rounded-full blur-[100px]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center max-w-3xl mx-auto mb-16"
        >
          <span className="text-gold text-sm font-semibold tracking-widest uppercase">
            Contact Us
          </span>
          <h2 className="font-heading text-4xl md:text-5xl font-bold mt-4 mb-6">
            Let's <span className="text-gradient-primary">Capture</span> Your Story
          </h2>
          <p className="text-white/70">
            Ready to book your event? Get in touch with us today for a free consultation.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <div className="space-y-6">
              {/* Phone */}
              <a
                href="tel:+919204679011"
                className="flex items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 transition-colors group"
              >
                <div className="w-14 h-14 rounded-xl gradient-primary flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Phone className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">Call / WhatsApp</p>
                  <p className="text-xl font-semibold text-white">92046 79011</p>
                </div>
              </a>

              {/* WhatsApp */}
              <a
                href="https://wa.me/919204679011"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-gold/30 transition-colors group"
              >
                <div className="w-14 h-14 rounded-xl bg-[#25D366] flex items-center justify-center group-hover:scale-110 transition-transform">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">Quick Response via</p>
                  <p className="text-xl font-semibold text-white">WhatsApp</p>
                </div>
              </a>

              {/* Address */}
              <div className="flex items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-14 h-14 rounded-xl gradient-gold flex items-center justify-center flex-shrink-0">
                  <MapPin className="w-6 h-6 text-black" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">Visit Our Studio</p>
                  <p className="text-lg font-semibold text-white">Gayatri Nagar, Purabsarai</p>
                  <p className="text-white/70">Munger, Bihar, India</p>
                </div>
              </div>

              {/* Hours */}
              <div className="flex items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
                <div className="w-14 h-14 rounded-xl bg-teal flex items-center justify-center">
                  <Clock className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-white/60 text-sm">Working Hours</p>
                  <p className="text-lg font-semibold text-white">10:00 AM - 9:00 PM</p>
                  <p className="text-white/70">All Days</p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8">
              <p className="text-white/60 text-sm mb-4">Follow Us</p>
              <div className="flex gap-4">
                {[
                  { icon: Instagram, href: '#', color: 'from-purple-500 to-pink-500' },
                  { icon: Facebook, href: '#', color: 'from-blue-600 to-blue-500' },
                  { icon: Youtube, href: '#', color: 'from-red-600 to-red-500' },
                ].map((social, index) => (
                  <a
                    key={index}
                    href={social.href}
                    className={`w-12 h-12 rounded-xl bg-gradient-to-br ${social.color} flex items-center justify-center hover:scale-110 transition-transform`}
                  >
                    <social.icon className="w-5 h-5 text-white" />
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/70 text-sm mb-2">Your Name *</label>
                  <input
                    type="text"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-gold transition-colors"
                    placeholder="Enter your name"
                  />
                </div>
                <div>
                  <label className="block text-white/70 text-sm mb-2">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-gold transition-colors"
                    placeholder="Enter phone number"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-white/70 text-sm mb-2">Event Type *</label>
                  <select
                    required
                    value={formData.eventType}
                    onChange={(e) => setFormData({ ...formData, eventType: e.target.value })}
                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-gold transition-colors"
                  >
                    <option value="" className="bg-black">Select event type</option>
                    <option value="Wedding" className="bg-black">Wedding</option>
                    <option value="Pre-Wedding" className="bg-black">Pre-Wedding Shoot</option>
                    <option value="Birthday" className="bg-black">Birthday Party</option>
                    <option value="Corporate" className="bg-black">Corporate Event</option>
                    <option value="Other" className="bg-black">Other</option>
                  </select>
                </div>
                <div>
                  <label className="block text-white/70 text-sm mb-2">Event Date</label>
                  <input
                    type="date"
                    value={formData.eventDate}
                    onChange={(e) => setFormData({ ...formData, eventDate: e.target.value })}
                    className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-gold transition-colors"
                  />
                </div>
              </div>

              <div>
                <label className="block text-white/70 text-sm mb-2">Your Message</label>
                <textarea
                  rows={4}
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full px-5 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/40 focus:outline-none focus:border-gold transition-colors resize-none"
                  placeholder="Tell us about your event..."
                />
              </div>

              <button
                type="submit"
                className="w-full btn-gold py-4 rounded-xl font-semibold flex items-center justify-center gap-2"
              >
                <Send className="w-5 h-5" />
                Send Enquiry via WhatsApp
              </button>
            </form>
          </motion.div>
        </div>

        {/* Map */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 rounded-2xl overflow-hidden border border-white/10"
        >
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d14448.576147838738!2d86.46!3d25.37!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39f0f6f0e0f0f0f0%3A0x0!2sMunger%2C%20Bihar!5e0!3m2!1sen!2sin!4v1234567890"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Ananya Video Mixing Lab Location"
          />
        </motion.div>
      </div>
    </section>
  );
}
