'use client';

import Link from 'next/link';

const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect width="20" height="20" x="2" y="2" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" x2="17.51" y1="6.5" y2="6.5"/></svg>
);

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);

const PinterestIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" x2="12" y1="22" y2="10.5"/><path d="M20.9 9.3c-1.3-4.1-6.1-5.6-10.3-4.4C6 6.3 4 10.7 5.5 14.8c1.1 3 3.9 4.8 7 5.2.2.1.4-.2.4-.4V16c-.3-1.1-1.3-2.6-2.5-3.3-1.4-.8-1.5-2.9-.1-3.6 1.4-.7 3.3.1 3.9 1.6.4 1 1.4 1.6 2.5 1.4 1.1-.3 1.9-1.3 1.9-2.5a3 3 0 0 0-3-3 3 3 0 0 0-3 3c0 .8.5 1.5 1 2"/></svg>
);

export function Footer() {
  return (
    <footer className="w-full bg-emerald-900/5 dark:bg-emerald-950/20 backdrop-blur-sm border-t border-emerald-900/10 dark:border-white/10 pt-16 pb-8 px-6 mt-20">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Left Column */}
          <div className="space-y-4">
            <h3 className="font-playfair text-3xl font-bold text-emerald-900 dark:text-blush">Petal & Pulse</h3>
            <p className="text-emerald-900/70 dark:text-blush/70 max-w-sm leading-relaxed">
              Defying gravity, delivering beauty. Our mission is to elevate your space with weightless elegance and sustainably sourced floral artistry.
            </p>
          </div>

          {/* Center Column */}
          <div className="flex flex-col space-y-3">
            <h4 className="font-semibold text-emerald-900 dark:text-gold tracking-wide uppercase text-sm mb-2">Quick Links</h4>
            <Link href="/#shop" className="text-emerald-900/70 dark:text-blush/70 hover:text-emerald-900 dark:hover:text-blush transition-colors w-max">Shop</Link>
            <Link href="/about" className="text-emerald-900/70 dark:text-blush/70 hover:text-emerald-900 dark:hover:text-blush transition-colors w-max">Our Story</Link>
            <Link href="/contact" className="text-emerald-900/70 dark:text-blush/70 hover:text-emerald-900 dark:hover:text-blush transition-colors w-max">Contact</Link>
            <Link href="/policies" className="text-emerald-900/70 dark:text-blush/70 hover:text-emerald-900 dark:hover:text-blush transition-colors w-max">Shipping Policy</Link>
          </div>

          {/* Right Column */}
          <div className="space-y-4">
            <h4 className="font-semibold text-emerald-900 dark:text-gold tracking-wide uppercase text-sm mb-2">Join the Bloom</h4>
            <p className="text-emerald-900/70 dark:text-blush/70 text-sm">Subscribe for exclusive updates and seasonal floral inspirations.</p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input 
                type="email" 
                placeholder="Email address" 
                className="flex-1 bg-white/50 dark:bg-emerald-950/50 backdrop-blur-md border border-emerald-900/20 dark:border-white/20 rounded-full px-4 py-2 text-emerald-900 dark:text-blush placeholder:text-emerald-900/40 dark:placeholder:text-blush/40 focus:outline-none focus:ring-2 focus:ring-gold/50 transition-all"
                required
              />
              <button 
                type="submit"
                className="px-6 py-2 bg-emerald-900 dark:bg-gold dark:text-emerald-950 text-white rounded-full font-medium hover:bg-emerald-800 dark:hover:bg-gold/80 hover:shadow-[0_0_15px_rgba(212,175,55,0.4)] transition-all duration-300"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-emerald-900/10 dark:border-white/10 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-emerald-900/50 dark:text-blush/50 text-sm">
            &copy; {new Date().getFullYear()} Petal & Pulse. All rights reserved.
          </p>
          <div className="flex gap-4">
            <a href="#" className="text-emerald-900/50 dark:text-blush/50 hover:text-emerald-900 dark:hover:text-gold transition-colors">
              <InstagramIcon className="w-5 h-5" />
              <span className="sr-only">Instagram</span>
            </a>
            <a href="#" className="text-emerald-900/50 dark:text-blush/50 hover:text-emerald-900 dark:hover:text-gold transition-colors">
              <PinterestIcon className="w-5 h-5" />
              <span className="sr-only">Pinterest</span>
            </a>
            <a href="#" className="text-emerald-900/50 dark:text-blush/50 hover:text-emerald-900 dark:hover:text-gold transition-colors">
              <FacebookIcon className="w-5 h-5" />
              <span className="sr-only">Facebook</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
