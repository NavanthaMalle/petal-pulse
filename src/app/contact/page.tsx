'use client';

import { motion } from 'framer-motion';
import { Mail, MapPin, Phone } from 'lucide-react';

export default function ContactPage() {
  return (
    <div className="min-h-screen pt-32 pb-24 px-6">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h1 className="font-playfair text-5xl md:text-6xl font-bold text-emerald-900 mb-6">Contact Us</h1>
          <p className="text-lg text-emerald-900/70 max-w-2xl mx-auto">
            Whether you are planning a grand event or simply seeking the perfect gift, our artisans are here to assist you.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          {/* Contact Form */}
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-white/40 backdrop-blur-md rounded-3xl p-8 md:p-12 border border-white/50 shadow-xl"
          >
            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <input 
                  type="text" 
                  id="name"
                  className="peer w-full bg-transparent border-b border-emerald-900/20 py-3 text-emerald-900 focus:outline-none focus:border-gold transition-colors placeholder-transparent"
                  placeholder="Name"
                  required
                />
                <label htmlFor="name" className="absolute left-0 -top-3.5 text-sm text-emerald-900/60 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-gold cursor-text">
                  Your Name
                </label>
              </div>
              
              <div className="relative">
                <input 
                  type="email" 
                  id="email"
                  className="peer w-full bg-transparent border-b border-emerald-900/20 py-3 text-emerald-900 focus:outline-none focus:border-gold transition-colors placeholder-transparent"
                  placeholder="Email"
                  required
                />
                <label htmlFor="email" className="absolute left-0 -top-3.5 text-sm text-emerald-900/60 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-3 peer-focus:-top-3.5 peer-focus:text-sm peer-focus:text-gold cursor-text">
                  Email Address
                </label>
              </div>

              <div className="relative pt-2">
                <textarea 
                  id="message"
                  rows={4}
                  className="peer w-full bg-transparent border-b border-emerald-900/20 py-3 text-emerald-900 focus:outline-none focus:border-gold transition-colors placeholder-transparent resize-none"
                  placeholder="Message"
                  required
                ></textarea>
                <label htmlFor="message" className="absolute left-0 top-0 text-sm text-emerald-900/60 transition-all peer-placeholder-shown:text-base peer-placeholder-shown:top-5 peer-focus:top-0 peer-focus:text-sm peer-focus:text-gold cursor-text">
                  How can we help?
                </label>
              </div>

              <button 
                type="submit"
                className="w-full py-4 bg-emerald-900 text-white rounded-full font-medium tracking-wide hover:bg-emerald-800 transition-colors shadow-lg hover:shadow-xl transform active:scale-95 duration-200 mt-4"
              >
                Send Message
              </button>
            </form>
          </motion.div>

          {/* Business Details & Map */}
          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-8"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-gold shrink-0 mt-1" />
                  <div>
                    <h3 className="font-playfair text-xl font-bold text-emerald-900">Our Studio</h3>
                    <p className="text-emerald-900/70 mt-1">
                      123 Botanical Avenue<br />
                      Floral District<br />
                      New York, NY 10001
                    </p>
                  </div>
                </div>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <Phone className="w-5 h-5 text-gold shrink-0 mt-1" />
                  <div>
                    <h3 className="font-playfair text-xl font-bold text-emerald-900">Inquiries</h3>
                    <p className="text-emerald-900/70 mt-1">
                      +1 (555) 123-4567<br />
                      hello@petalpulse.com
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white/40 backdrop-blur-md rounded-3xl p-6 border border-white/50">
              <h3 className="font-playfair text-xl font-bold text-emerald-900 mb-3">Boutique Hours</h3>
              <ul className="space-y-2 text-emerald-900/70">
                <li className="flex justify-between"><span>Monday - Friday</span> <span>9:00 AM - 6:00 PM</span></li>
                <li className="flex justify-between"><span>Saturday</span> <span>10:00 AM - 4:00 PM</span></li>
                <li className="flex justify-between text-emerald-900/40"><span>Sunday</span> <span>Closed</span></li>
              </ul>
            </div>

            {/* Grayscale Map Placeholder */}
            <div className="w-full h-64 rounded-3xl overflow-hidden shadow-lg relative bg-emerald-900/5">
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.2528001099!2d-74.14448731333621!3d40.69763123326168!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1716500000000!5m2!1sen!2s" 
                width="100%" 
                height="100%" 
                style={{ border: 0, filter: 'grayscale(100%) opacity(0.8) contrast(1.2)' }} 
                allowFullScreen={false} 
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
