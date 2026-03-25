/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { ShoppingBag, User, Menu, Mail } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col silk-bg selection:bg-primary/30">
      {/* Header */}
      <header className="fixed top-0 left-0 w-full z-50 flex justify-between items-center px-8 py-6">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-headline font-light tracking-[0.2em] uppercase text-primary"
        >
          SKR
        </motion.div>
        
        <nav className="hidden md:flex items-center gap-8">
          <motion.button 
            whileHover={{ scale: 1.1, color: '#eebab5' }}
            className="text-on-background/60 transition-colors"
          >
            <ShoppingBag size={20} strokeWidth={1.5} />
          </motion.button>
          <motion.button 
            whileHover={{ scale: 1.1, color: '#eebab5' }}
            className="text-on-background/60 transition-colors"
          >
            <User size={20} strokeWidth={1.5} />
          </motion.button>
        </nav>

        <div className="md:hidden">
          <Menu className="text-primary" />
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center justify-center px-6 pt-24 pb-12 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 40, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="glass-panel max-w-4xl w-full p-12 md:p-20 rounded-xl flex flex-col items-center text-center shadow-2xl relative overflow-hidden"
        >
          {/* Decorative light flare */}
          <div className="absolute -top-24 -left-24 w-64 h-64 bg-primary/5 blur-[100px] rounded-full" />
          
          <motion.div 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mb-4"
          >
            <span className="font-label text-primary text-[10px] tracking-[0.3em] uppercase font-medium">
              Coming Winter 2024
            </span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 1 }}
            className="font-headline text-5xl md:text-7xl font-light text-on-background tracking-tight mb-12"
          >
            The Gilded Return
          </motion.h1>

          {/* Coming Soon Text */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.8, duration: 1 }}
            className="mb-16"
          >
            <span className="font-headline text-4xl md:text-6xl text-primary font-light tracking-[0.3em] uppercase">
              Coming Soon
            </span>
          </motion.div>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="font-body text-on-surface-variant text-sm md:text-base max-w-md mb-10 leading-relaxed"
          >
            A new era of artisanal craftsmanship is nearing. Join the inner circle for exclusive access to the private collection reveal.
          </motion.p>

          {/* Signup Form */}
          <motion.form 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.4 }}
            className="w-full max-w-md flex flex-col gap-6"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="relative group">
              <input 
                type="email" 
                className="w-full bg-transparent border-b border-outline-variant py-3 px-1 text-on-background focus:outline-none focus:border-primary transition-all duration-300 placeholder:text-outline-variant/40 placeholder:uppercase placeholder:text-[10px] placeholder:tracking-[0.15em]"
                placeholder="Email Address"
              />
              <Mail className="absolute right-2 top-3 text-outline-variant/40 group-focus-within:text-primary transition-colors" size={16} />
            </div>
            <motion.button 
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="w-full py-4 rounded-full bg-gradient-to-r from-primary to-primary-container text-on-primary font-label font-bold text-[10px] tracking-[0.2em] uppercase hover:shadow-lg hover:shadow-primary/20 transition-all duration-300"
            >
              Join the inner circle
            </motion.button>
          </motion.form>
        </motion.div>
      </main>

      {/* Floating Visual Accents */}
      <motion.div 
        animate={{ 
          y: [0, -20, 0],
          rotate: [0, 2, 0]
        }}
        transition={{ 
          duration: 8, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="fixed top-[20%] right-[-5%] hidden xl:block w-72 h-96 opacity-40 mix-blend-screen pointer-events-none"
      >
        <img 
          src="https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Jewelry"
          className="w-full h-full object-cover rounded-xl grayscale"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      <motion.div 
        animate={{ 
          y: [0, 20, 0],
          rotate: [0, -2, 0]
        }}
        transition={{ 
          duration: 10, 
          repeat: Infinity, 
          ease: "easeInOut" 
        }}
        className="fixed bottom-[10%] left-[-2%] hidden xl:block w-64 h-80 opacity-30 mix-blend-screen pointer-events-none"
      >
        <img 
          src="https://images.unsplash.com/photo-1605100804763-247f67b3557e?q=80&w=2070&auto=format&fit=crop" 
          alt="Luxury Ring"
          className="w-full h-full object-cover rounded-xl grayscale"
          referrerPolicy="no-referrer"
        />
      </motion.div>

      {/* Footer */}
      <footer className="w-full py-12 px-8 flex flex-col md:flex-row justify-between items-center gap-6 relative z-10">
        <div className="text-lg font-bold text-primary font-headline tracking-widest">SKR</div>
        <div className="flex flex-wrap justify-center gap-8">
          {['Privacy Policy', 'Terms of Service', 'Contact Us'].map(link => (
            <a 
              key={link}
              href="#" 
              className="font-label text-[10px] tracking-[0.1rem] uppercase font-medium text-on-background/40 hover:text-primary transition-colors"
            >
              {link}
            </a>
          ))}
        </div>
        <p className="font-label text-[10px] tracking-[0.1rem] uppercase font-medium text-on-background/40">
          © 2024 SKR High-End Jewelry. All Rights Reserved.
        </p>
      </footer>
    </div>
  );
}
