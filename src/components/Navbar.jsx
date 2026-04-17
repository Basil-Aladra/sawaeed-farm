import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSegment, setActiveSegment] = useState('');

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
      
      // Basic active segment detection based on scroll positions
      const sections = ['home', 'about', 'activities', 'services', 'gallery', 'contact'];
      for (const section of sections.reverse()) {
        const el = document.getElementById(section);
        if (el && window.scrollY >= el.offsetTop - 100) {
          setActiveSegment('#'+section);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'الرئيسية', href: '#home' },
    { name: 'من نحن', href: '#about' },
    { name: 'أنشطتنا', href: '#activities' },
    { name: 'خدماتنا', href: '#services' },
    { name: 'معرض الصور', href: '#gallery' },
    { name: 'اتصل بنا', href: '#contact' },
  ];

  const menuVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: { opacity: 1, y: 0, transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
    exit: { opacity: 0, y: -20, transition: { staggerChildren: 0.05, staggerDirection: -1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { type: 'spring', damping: 20, stiffness: 100 } },
    exit: { opacity: 0, y: 20 }
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
        isScrolled ? 'pt-4' : 'pt-6'
      }`}
    >
      <div className="container mx-auto px-4 flex justify-center">
        <motion.div 
          layout
          className={`flex items-center justify-between w-full transition-all duration-500 ease-in-out ${
            isScrolled 
            ? 'max-w-5xl bg-white/80 backdrop-blur-2xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] rounded-full px-6 py-3 border border-white/40' 
            : 'max-w-7xl bg-transparent px-4 py-2'
          }`}
        >
          {/* Logo */}
          <a href="#home" className="flex items-center gap-3 group relative z-50">
            <div className={`p-1.5 rounded-full transition-all duration-500 ${isScrolled ? 'bg-[#F8F5F0]' : 'bg-white shadow-[0_0_20px_rgba(255,255,255,0.3)]'} group-hover:rotate-12`}>
              <img src="/logo.png" alt="شعار جمعية سواعد" className="h-10 w-10 object-contain" />
            </div>
            <span className={`font-tajawal font-bold text-2xl transition-colors duration-300 ${isScrolled ? 'text-color-deep-green' : 'text-white drop-shadow-md'}`}>
              سواعد
            </span>
          </a>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = activeSegment === link.href;
              return (
                <a
                  key={link.name}
                  href={link.href}
                  className={`relative font-inter font-medium text-[15px] px-5 py-2.5 rounded-full transition-all duration-300 ${
                    isScrolled 
                      ? (isActive ? 'text-color-deep-green bg-color-green-accent/10' : 'text-color-earth-brown hover:text-color-deep-green hover:bg-gray-50') 
                      : 'text-white/90 hover:text-white drop-shadow-sm'
                  }`}
                >
                  {link.name}
                  {/* Floating Active Dot */}
                  {isActive && isScrolled && (
                    <motion.span 
                      layoutId="activeNavDot"
                      className="absolute bottom-1 left-1/2 w-1.5 h-1.5 bg-color-gold-accent rounded-full -translate-x-1/2"
                      transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    />
                  )}
                  {/* Hover Underline (Only when not scrolled or not active to avoid clutter) */}
                  {!isScrolled && (
                    <span className="absolute bottom-1 left-1/2 w-0 h-0.5 bg-color-gold-accent rounded-full -translate-x-1/2 transition-all duration-300 opacity-0 group-hover:w-1/2 group-hover:opacity-100"></span>
                  )}
                </a>
              );
            })}
          </div>

          {/* CTA & Mobile Toggle */}
          <div className="flex items-center gap-4 relative z-50">
            <a
              href="#join"
              className={`hidden md:flex items-center gap-2 px-6 py-2.5 rounded-full font-tajawal font-bold text-sm transition-all duration-300 border ${
                isScrolled 
                ? 'bg-[#0a1f0f] text-color-gold-accent border-transparent hover:shadow-[0_8px_25px_rgba(10,31,15,0.2)] hover:-translate-y-0.5' 
                : 'bg-white/10 backdrop-blur-md text-white border-white/20 hover:bg-white hover:text-color-deep-green'
              }`}
            >
              انضم إلينا
              <ArrowUpRight size={16} />
            </a>

            {/* Mobile Menu Toggle Button */}
            <button
              className={`lg:hidden p-2.5 rounded-full transition-colors ${
                isMobileMenuOpen 
                ? 'bg-gray-100 text-gray-900' 
                : isScrolled ? 'bg-[#F8F5F0] text-color-deep-green' : 'bg-white/10 backdrop-blur-md text-white border border-white/20'
              }`}
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              <div className="relative w-6 h-6 flex items-center justify-center">
                <span className={`absolute h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${isMobileMenuOpen ? 'rotate-45 delay-200' : '-translate-y-1.5'}`}></span>
                <span className={`absolute h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${isMobileMenuOpen ? 'opacity-0' : 'opacity-100'}`}></span>
                <span className={`absolute h-0.5 w-6 bg-current transform transition duration-300 ease-in-out ${isMobileMenuOpen ? '-rotate-45 delay-200' : 'translate-y-1.5'}`}></span>
              </div>
            </button>
          </div>
        </motion.div>
      </div>

      {/* Premium Full-Screen Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            variants={menuVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="fixed inset-0 z-40 bg-white/95 backdrop-blur-xl flex items-center justify-center lg:hidden"
          >
            <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-color-gold-accent/10 via-transparent to-transparent pointer-events-none"></div>

            <div className="flex flex-col items-center justify-center space-y-6 w-full px-6">
              {navLinks.map((link) => (
                <motion.a
                  variants={itemVariants}
                  key={link.name}
                  href={link.href}
                  className="font-tajawal font-bold text-gray-800 text-3xl hover:text-color-gold-accent transition-colors"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {link.name}
                </motion.a>
              ))}
              
              <motion.div variants={itemVariants} className="pt-8 w-full max-w-xs">
                <a
                  href="#join"
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-color-deep-green to-[#0a1f0f] text-white px-8 py-4 rounded-full font-tajawal font-bold text-xl shadow-2xl hover:shadow-color-deep-green/30 transition-shadow w-full"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  انضم للجمعية الآن
                  <ArrowUpRight size={20} className="text-color-gold-accent" />
                </a>
              </motion.div>

              {/* Mobile Social/Contact Footer within Menu */}
              <motion.div variants={itemVariants} className="pt-12 text-center">
                <p className="font-inter text-gray-400 text-sm mb-2">تواصل مباشر</p>
                <div className="font-inter font-medium text-color-earth-brown dir-ltr">+972 568 353 362</div>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default Navbar;
