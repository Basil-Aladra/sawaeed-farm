import React from 'react';
import { motion } from 'framer-motion';
import { MapPin, Users, Handshake, Leaf, ArrowUpRight } from 'lucide-react';

const AboutUs = () => {
  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 right-0 w-1/3 h-full bg-[#f8f9f6] rounded-bl-[100px] pointer-events-none"></div>
      <div className="absolute top-20 left-10 w-96 h-96 bg-color-gold-accent/5 rounded-full blur-[100px] pointer-events-none"></div>
      <div className="absolute -bottom-20 right-20 w-80 h-80 bg-color-deep-green/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          
          {/* Images Grid Side */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, ease: 'easeOut' }}
            className="flex-1 w-full relative"
          >
            {/* Outline Decorative Box */}
            <div className="absolute -inset-4 border-2 border-dashed border-color-deep-green/10 rounded-[3rem] -z-10 hidden md:block"></div>

            <div className="grid grid-cols-2 gap-4 lg:gap-6 relative">
              {/* Image 1 */}
              <div className="col-span-1 pt-12 relative group">
                <div className="overflow-hidden rounded-[2rem] shadow-xl h-[250px] lg:h-[320px] bg-gray-100">
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                    src="https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="أبقار في المزرعة"
                    className="w-full h-full object-cover"
                  />
                </div>
                {/* Floating Badge */}
                <motion.div 
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
                  className="absolute -left-6 top-20 bg-white p-4 rounded-2xl shadow-[0_10px_40px_rgba(0,0,0,0.08)] flex items-center gap-3 z-20"
                >
                  <div className="w-10 h-10 rounded-full bg-color-gold-accent/10 flex flex-col items-center justify-center text-color-gold-accent">
                    <Leaf size={20} />
                  </div>
                  <div>
                    <div className="font-tajawal font-bold text-gray-800 text-sm">جودة طبيعية</div>
                    <div className="font-inter font-bold text-color-deep-green text-sm">100%</div>
                  </div>
                </motion.div>
              </div>

              {/* Image 2 */}
              <div className="col-span-1 pb-12 relative">
                <div className="overflow-hidden rounded-[2rem] shadow-xl h-[250px] lg:h-[320px] bg-gray-100">
                  <motion.img
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.6 }}
                    src="https://images.unsplash.com/photo-1546445317-29f4545e9d53?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                    alt="مزارعون في الحقل"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>

              {/* Center Play Button Graphic (Decorative) */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-white/80 backdrop-blur-md rounded-full shadow-2xl flex items-center justify-center border-4 border-white z-10 text-color-deep-green group cursor-pointer hover:scale-110 transition-transform">
                <div className="relative">
                  <div className="absolute inset-0 bg-color-gold-accent opacity-20 rounded-full animate-ping"></div>
                  <div className="w-16 h-16 bg-color-deep-green rounded-full flex items-center justify-center text-white relative">
                    <svg className="w-6 h-6 translate-x-0.5" fill="currentColor" viewBox="0 0 20 20"><path d="M4 4l12 6-12 6z" /></svg>
                  </div>
                </div>
              </div>

            </div>
          </motion.div>

          {/* Text Content Side */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-100px' }}
            transition={{ duration: 0.8, delay: 0.2, ease: 'easeOut' }}
            className="flex-1 space-y-8"
          >
            {/* Section Tag */}
            <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#f5f7f2] rounded-full border border-color-deep-green/10 text-color-deep-green font-inter font-semibold text-sm shadow-sm group">
              <span className="w-2 h-2 rounded-full bg-color-gold-accent group-hover:scale-150 transition-transform"></span>
              نحنُ جمعية سواعد
            </div>
            
            <h2 className="font-tajawal text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
              عراقة الزراعة في <br/>
              <span className="text-transparent bg-clip-text bg-gradient-to-l from-color-gold-accent to-color-earth-brown relative">
                قلب الخليل
                <svg className="absolute -bottom-2 right-0 w-full h-3 text-color-gold-accent/30" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0,5 Q50,10 100,5" stroke="currentColor" strokeWidth="4" fill="none"/></svg>
              </span>
            </h2>
            
            <p className="font-inter text-lg text-gray-500 leading-relaxed font-medium">
              جمعية سواعد التعاونية الزراعية هي ثمرة جهود مشتركة لتطوير قطاع الثروة الحيوانية في فلسطين. نسعى دائماً لتقديم أرفع المعايير في تربية الأبقار وإنتاج الحليب، معتمدين على أحدث التقنيات الزراعية لنقدم منتجات طازجة وصحية تدعم السوق المحلي.
            </p>

            {/* Info Grid */}
            <div className="grid sm:grid-cols-2 gap-5 pt-4">
              
              <div className="bg-white p-5 rounded-2xl shadow-[0_5px_20px_rgba(0,0,0,0.04)] border border-gray-100 hover:border-color-gold-accent/50 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-[#f5f7f2] text-color-deep-green flex items-center justify-center mb-4 group-hover:bg-color-deep-green group-hover:text-white transition-colors">
                  <MapPin size={24} />
                </div>
                <h4 className="font-tajawal font-bold text-xl text-gray-800 mb-1">الموقع الإستراتيجي</h4>
                <p className="font-inter text-gray-500 text-sm">يطا - محافظة الخليل، فلسطين</p>
              </div>
              
              <div className="bg-white p-5 rounded-2xl shadow-[0_5px_20px_rgba(0,0,0,0.04)] border border-gray-100 hover:border-color-gold-accent/50 transition-colors group">
                <div className="w-12 h-12 rounded-xl bg-[#f5f7f2] text-color-deep-green flex items-center justify-center mb-4 group-hover:bg-color-deep-green group-hover:text-white transition-colors">
                  <Users size={24} />
                </div>
                <h4 className="font-tajawal font-bold text-xl text-gray-800 mb-1">الأعضاء المؤسسين</h4>
                <p className="font-inter text-gray-500 text-sm">تضم الجمعية 11 عضواً فاعلاً</p>
              </div>

            </div>

            {/* Strategic Partnership Banner */}
            <div className="mt-8 relative overflow-hidden bg-gradient-to-r from-color-deep-green to-[#0a351a] p-6 lg:p-8 rounded-3xl text-white shadow-xl group">
              <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full blur-2xl group-hover:scale-150 transition-transform duration-700"></div>
              
              <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center gap-5">
                <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl border border-white/20 shrink-0">
                  <Handshake size={32} className="text-color-gold-accent" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <p className="font-tajawal font-bold text-xl">شراكة استراتيجية دولية</p>
                    <ArrowUpRight size={18} className="text-color-gold-accent" />
                  </div>
                  <p className="font-inter text-gray-300 text-sm leading-relaxed">
                    نفخر بشراكتنا مع مشروع SANET بالتعاون مع <span className="text-white font-bold">التعاون الإيطالي</span> لدفع عجلة التنمية والتطوير المستدام.
                  </p>
                </div>
              </div>
            </div>

          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default AboutUs;
