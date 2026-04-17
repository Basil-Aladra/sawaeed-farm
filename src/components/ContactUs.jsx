import React from 'react';
import { motion } from 'framer-motion';
import { Phone, Mail, MapPin, MessageCircle, Clock } from 'lucide-react';

const ContactUs = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.15 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, x: 20 },
    visible: { opacity: 1, x: 0, transition: { duration: 0.5, type: 'spring' } }
  };

  return (
    <section id="contact" className="py-24 bg-[#FAFAFA] relative overflow-hidden">
      {/* Abstract Background Vectors */}
      <div className="absolute top-0 left-0 w-full h-[300px] bg-gradient-to-b from-white to-transparent pointer-events-none z-0"></div>
      <motion.div 
        animate={{ rotate: 360 }}
        transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
        className="absolute -top-[20%] -right-[10%] w-[600px] h-[600px] border-[1px] border-color-gold-accent/10 rounded-full border-dashed pointer-events-none"
      />

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-block px-4 py-2 bg-color-cream rounded-full border border-color-gold-accent/30 text-color-earth-brown font-inter font-medium text-sm mb-4">
            تواصل معنا
          </div>
          <h2 className="font-tajawal text-4xl md:text-5xl font-bold text-color-deep-green mb-4">
            نحن هنا من <span className="text-transparent bg-clip-text bg-gradient-to-l from-color-gold-accent to-color-earth-brown">أجلك</span>
          </h2>
          <p className="font-inter text-gray-500 max-w-2xl mx-auto text-lg">
            سواء كانت لديك استفسارات حول منتجاتنا، أو تود الانضمام لجمعيتنا، فريقنا مستعد لتقديم الدعم اللازم.
          </p>
        </motion.div>

        <div className="flex flex-col lg:flex-row gap-0 lg:gap-8 rounded-[2.5rem] p-4 lg:p-6 bg-white/50 backdrop-blur-xl shadow-[0_20px_50px_rgba(0,0,0,0.03)] border border-white">
          
          {/* Contact Info (Right Side in RTL) */}
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="flex-1 p-8 lg:p-12 bg-gradient-to-br from-[#0d4221] to-[#0a351a] text-white rounded-[2rem] shadow-2xl relative overflow-hidden"
          >
            {/* Inner Decoration */}
            <div className="absolute top-0 right-0 w-64 h-64 bg-color-gold-accent/10 rounded-full blur-[80px]"></div>

            <h3 className="font-tajawal text-3xl font-bold mb-10 relative z-10 flex items-center gap-3">
              <span className="w-8 h-1 bg-color-gold-accent rounded-full block"></span>
              معلومات الإدارة
            </h3>
            
            <div className="space-y-8 mb-12 relative z-10">
              <motion.div variants={itemVariants} className="flex items-start gap-5 group">
                <div className="bg-white/10 p-4 rounded-2xl border border-white/20 group-hover:bg-color-gold-accent/20 transition-colors shadow-inner">
                  <MapPin size={24} className="text-color-gold-accent group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <h4 className="font-tajawal font-bold text-xl mb-1 text-white">المقر الرئيسي</h4>
                  <p className="font-inter text-gray-300 text-sm leading-relaxed">يـطا - محافـظة الخليـل<br/>دولة فلسطين</p>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex items-start gap-5 group">
                <div className="bg-white/10 p-4 rounded-2xl border border-white/20 group-hover:bg-color-gold-accent/20 transition-colors shadow-inner">
                  <Phone size={24} className="text-color-gold-accent group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <h4 className="font-tajawal font-bold text-xl mb-1 text-white">الهاتف المحمول</h4>
                  <p className="font-inter text-gray-300 text-lg tracking-wider" dir="ltr">+972 568 353 362</p>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex items-start gap-5 group">
                <div className="bg-white/10 p-4 rounded-2xl border border-white/20 group-hover:bg-color-gold-accent/20 transition-colors shadow-inner">
                  <Mail size={24} className="text-color-gold-accent group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <h4 className="font-tajawal font-bold text-xl mb-1 text-white">البريد الإلكتروني</h4>
                  <p className="font-inter text-color-gold-accent opacity-90 transition-opacity group-hover:opacity-100 font-medium">basil20033@gmail.com</p>
                </div>
              </motion.div>

              <motion.div variants={itemVariants} className="flex items-start gap-5 group">
                <div className="bg-white/10 p-4 rounded-2xl border border-white/20 group-hover:bg-color-gold-accent/20 transition-colors shadow-inner">
                  <Clock size={24} className="text-color-gold-accent group-hover:scale-110 transition-transform" />
                </div>
                <div>
                  <h4 className="font-tajawal font-bold text-xl mb-1 text-white">أوقات العمل</h4>
                  <p className="font-inter text-gray-300 text-sm">الأحد - الخميس (8:00 ص - 4:00 م)</p>
                </div>
              </motion.div>
            </div>

            <motion.div variants={itemVariants} className="pt-6 relative z-10 mt-auto">
              <a
                href="https://wa.me/972568353362"
                target="_blank"
                rel="noreferrer"
                className="w-full relative group overflow-hidden bg-gradient-to-r from-[#25D366] to-[#1DA851] text-white font-tajawal font-bold text-lg px-6 py-4 rounded-xl transition-all duration-300 flex items-center justify-center gap-3 shadow-[0_10px_20px_rgba(37,211,102,0.3)] hover:shadow-[0_15px_30px_rgba(37,211,102,0.4)] transform hover:-translate-y-1"
              >
                <div className="absolute inset-0 bg-white/20 translate-y-full group-hover:translate-y-0 transition-transform duration-300"></div>
                <span className="relative z-10 flex items-center gap-3">
                  تحدث معنا عبر الواتساب
                  <MessageCircle size={26} className="animate-pulse" />
                </span>
              </a>
            </motion.div>
          </motion.div>

          {/* Google Map (Left Side in RTL) */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="flex-1 relative min-h-[400px] lg:min-h-full rounded-[2rem] overflow-hidden mt-6 lg:mt-0 shadow-inner bg-gray-100 border-4 border-white"
          >
            {/* Interactive Map Overlay effect */}
            <div className="absolute inset-0 border border-black/5 rounded-[2rem] pointer-events-none z-10"></div>
            
            <iframe
              title="موقع يطا على خريطة جوجل"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d54238.27091238476!2d35.0560241604558!3d31.41160350917646!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x1502fa627799516d%3A0xc6cb6961cf3fd1d1!2z2YrYt9in!5e0!3m2!1sar!2s!4v1700000000000!5m2!1sar!2s"
              width="100%"
              height="100%"
              style={{ border: 0, filter: 'contrast(1.1) saturate(1.2)' }}
              allowFullScreen=""
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 w-full h-full object-cover rounded-[1.8rem]"
            ></iframe>

            {/* Custom Location Card Floating on Map */}
            <div className="absolute bottom-6 left-6 right-6 md:right-auto md:w-72 bg-white/90 backdrop-blur-md p-5 rounded-2xl shadow-2xl border border-white/50 z-20">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 bg-color-deep-green rounded-full flex items-center justify-center shadow-lg animate-bounce">
                  <MapPin size={20} className="text-color-gold-accent" />
                </div>
                <div>
                  <h5 className="font-tajawal font-bold text-color-deep-green">المركز الرئيسي</h5>
                  <p className="font-inter text-xs text-gray-500">مفتوح الآن</p>
                </div>
              </div>
              <p className="font-inter text-sm text-gray-600 leading-relaxed">
                تفخر الجمعية بوجودها في قلب مدينة يطا لخدمة المزارعين وتوفير الدعم السريع.
              </p>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default ContactUs;
