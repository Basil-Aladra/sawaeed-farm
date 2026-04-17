import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUp, Phone, Mail, MapPin, MessageCircle } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const navLinks = [
    { href: '#home', label: 'الرئيسية' },
    { href: '#about', label: 'من نحن' },
    { href: '#activities', label: 'أنشطتنا' },
    { href: '#services', label: 'خدماتنا' },
    { href: '#gallery', label: 'معرض الصور' },
    { href: '#join', label: 'انضم إلينا' },
    { href: '#contact', label: 'تواصل معنا' },
  ];

  return (
    <footer className="relative overflow-hidden bg-[#0a1f0f] text-gray-300">
      {/* Top Gradient Divider */}
      <div className="h-px bg-gradient-to-r from-transparent via-color-gold-accent/40 to-transparent"></div>

      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-color-deep-green/30 rounded-full blur-[150px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-[400px] h-[300px] bg-color-gold-accent/5 rounded-full blur-[100px] pointer-events-none"></div>
      
      {/* Watermark */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-full text-center opacity-[0.03] pointer-events-none select-none overflow-hidden">
        <span className="font-tajawal font-black text-[18rem] leading-none whitespace-nowrap text-white">سواعد</span>
      </div>

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10 pt-16 pb-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-14">

          {/* Brand Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-2"
          >
            <a href="#home" className="inline-flex items-center gap-3 mb-6 group">
              <div className="bg-white p-1.5 rounded-xl shadow-lg group-hover:shadow-color-gold-accent/30 transition-shadow duration-300">
                <img src="/logo.png" alt="شعار جمعية سواعد" className="h-12 w-12 object-contain" />
              </div>
              <div>
                <span className="block font-tajawal font-bold text-2xl text-white">جمعية سواعد</span>
                <span className="block font-inter text-xs text-color-gold-accent tracking-wider">التعاونية الزراعية</span>
              </div>
            </a>
            <p className="font-inter leading-relaxed text-gray-400 max-w-sm mb-8">
              نسعى دائماً لتقديم أرفع المعايير في تربية الأبقار وإنتاج الحليب، معتمدين على أحدث التقنيات الزراعية لدعم المزارعين.
            </p>

            {/* Contact Mini-List */}
            <div className="space-y-3">
              {[
                { icon: <Phone size={15}/>, text: '+972 568 353 362', dir: 'ltr' },
                { icon: <Mail size={15}/>, text: 'basil20033@gmail.com' },
                { icon: <MapPin size={15}/>, text: 'يطا - محافظة الخليل، فلسطين' },
              ].map((item, i) => (
                <div key={i} className="flex items-center gap-3 text-gray-400 hover:text-color-gold-accent transition-colors group">
                  <div className="text-color-gold-accent/70 group-hover:text-color-gold-accent transition-colors">{item.icon}</div>
                  <span className="font-inter text-sm" dir={item.dir}>{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.15 }}
          >
            <h4 className="font-tajawal font-bold text-lg text-white mb-6 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-color-gold-accent block rounded-full"></span>
              روابط سريعة
            </h4>
            <ul className="space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-inter text-gray-400 hover:text-color-gold-accent transition-colors duration-200 flex items-center gap-2 group"
                  >
                    <span className="w-0 h-px bg-color-gold-accent transition-all duration-300 group-hover:w-4 rounded-full block"></span>
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* WhatsApp CTA */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.25 }}
          >
            <h4 className="font-tajawal font-bold text-lg text-white mb-6 flex items-center gap-2">
              <span className="w-6 h-0.5 bg-color-gold-accent block rounded-full"></span>
              تواصل مباشر
            </h4>
            <p className="font-inter text-gray-400 text-sm mb-6 leading-relaxed">
              فريقنا متاح للإجابة على استفساراتكم وتقديم الدعم اللازم في أسرع وقت.
            </p>
            <a
              href="https://wa.me/972568353362"
              target="_blank"
              rel="noreferrer"
              className="group relative overflow-hidden inline-flex items-center gap-3 bg-[#25D366]/10 hover:bg-[#25D366] border border-[#25D366]/30 hover:border-[#25D366] text-[#25D366] hover:text-white font-tajawal font-bold px-6 py-3 rounded-xl transition-all duration-300 w-full justify-center shadow-lg"
            >
              <MessageCircle size={22} className="group-hover:rotate-12 transition-transform" />
              تحدث معنا
            </a>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="font-inter text-sm text-gray-500 text-center sm:text-right">
            &copy; {new Date().getFullYear()} جمعية سواعد التعاونية الزراعية — جميع الحقوق محفوظة.
          </p>

          <motion.button
            onClick={scrollToTop}
            whileHover={{ scale: 1.1, y: -2 }}
            whileTap={{ scale: 0.95 }}
            className="bg-color-gold-accent/10 hover:bg-color-gold-accent text-color-gold-accent hover:text-white w-11 h-11 rounded-full flex items-center justify-center transition-all duration-300 border border-color-gold-accent/30 hover:border-color-gold-accent shadow-lg"
            aria-label="العودة للأعلى"
          >
            <ArrowUp size={20} />
          </motion.button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

