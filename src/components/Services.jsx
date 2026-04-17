import React from 'react';
import { motion } from 'framer-motion';
import { Stethoscope, Wheat, HeartHandshake, TrendingUp, ShieldCheck, Tractor, ArrowLeft } from 'lucide-react';

const servicesList = [
  { id: 1, title: 'الاستشارات والطب البيطري', icon: <img src="https://img.icons8.com/external-flaticons-lineal-color-flat-icons/64/external-veterinary-pharmaceutical-flaticons-lineal-color-flat-icons-2.png" alt="طب بيطري" className="w-10 h-10 object-contain drop-shadow-sm group-hover:scale-110 transition-transform" /> },
  { id: 2, title: 'أنقى أنواع الأعلاف والمكملات', icon: <img src="https://img.icons8.com/fluency/48/forage.png" alt="أعلاف" className="w-10 h-10 object-contain drop-shadow-sm group-hover:scale-110 transition-transform" /> },
  { id: 3, title: 'الإرشاد والدعم المستمر للأعضاء', icon: <img src="https://img.icons8.com/color/48/handshake.png" alt="دعم وإرشاد" className="w-10 h-10 object-contain drop-shadow-sm group-hover:scale-110 transition-transform" /> },
  { id: 4, title: 'التسويق الذكي لمنتجات الحليب', icon: <img src="https://img.icons8.com/color/48/milk-carton.png" alt="حليب" className="w-10 h-10 object-contain drop-shadow-sm group-hover:scale-110 transition-transform" /> },
  { id: 5, title: 'برامج التأمين للثروة الحيوانية', icon: <img src="https://img.icons8.com/arcade/64/medical-insurance.png" alt="تأمين" className="w-10 h-10 object-contain drop-shadow-sm group-hover:scale-110 transition-transform" /> },
  { id: 6, title: 'توفير أحدث المعدات الزراعية', icon: <img src="https://img.icons8.com/arcade/64/farm-2.png" alt="معدات زراعية" className="w-10 h-10 object-contain drop-shadow-sm group-hover:scale-110 transition-transform" /> }
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15
    }
  }
};

const itemVariants = {
  hidden: { opacity: 0, x: -20 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.5, type: "spring", stiffness: 100 } }
};

const Services = () => {
  return (
    <section id="services" className="py-24 bg-[#0d4221] text-white relative overflow-hidden">
      {/* Animated Background Blobs */}
      <motion.div 
        animate={{ 
          scale: [1, 1.2, 1],
          opacity: [0.3, 0.5, 0.3],
        }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-0 right-0 -mr-32 -mt-32 w-96 h-96 rounded-full bg-color-gold-accent/20 blur-[100px]"
      />
      <motion.div 
        animate={{ 
          scale: [1, 1.5, 1],
          opacity: [0.1, 0.3, 0.1],
        }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
        className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-white/20 blur-[80px]"
      />

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center gap-16">
          
          {/* Content */}
          <div className="flex-1 w-full lg:w-1/2">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/5 backdrop-blur-md rounded-full border border-white/10 font-inter font-medium text-sm text-color-gold-accent mb-6 shadow-inner">
                <span className="w-2 h-2 rounded-full bg-color-gold-accent animate-pulse"></span>
                خدماتنا التعاونية
              </div>
              <h2 className="font-tajawal text-4xl md:text-5xl lg:text-6xl font-bold mb-6 text-white leading-tight">
                ندعم شركاءنا بكل ما <span className="text-transparent bg-clip-text bg-gradient-to-r from-color-gold-accent to-yellow-200">يحتاجونه</span>
              </h2>
              <p className="font-inter text-gray-300 mb-10 text-lg md:text-xl leading-relaxed max-w-2xl">
                تجربة زراعية استثنائية تبدأ هنا. نقدم مجموعة متكاملة من الخدمات لدعم المزارعين في كافة مراحل الإنتاج لضمان أعلى معايير الجودة والربحية.
              </p>
            </motion.div>

            <motion.div 
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="grid sm:grid-cols-2 gap-4 lg:gap-6"
            >
              {servicesList.map((service) => (
                <motion.div
                  key={service.id}
                  variants={itemVariants}
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(255,255,255,0.15)" }}
                  className="group flex flex-col gap-4 bg-white/5 backdrop-blur-sm p-6 rounded-2xl border border-white/10 shadow-[0_8px_30px_rgb(0,0,0,0.12)] transition-all cursor-pointer overflow-hidden relative"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-color-gold-accent/0 to-color-gold-accent/5 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                  
                  <div className="bg-white/10 w-14 h-14 rounded-xl flex items-center justify-center text-color-gold-accent group-hover:text-white transition-colors border border-white/5 group-hover:border-color-gold-accent/50 shadow-inner">
                    {service.icon}
                  </div>
                  <h3 className="font-tajawal font-bold text-xl text-white group-hover:text-color-gold-accent transition-colors">
                    {service.title}
                  </h3>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="flex-1 w-full lg:w-1/2 relative mt-16 lg:mt-0"
          >
            {/* Glowing Backdrop */}
            <div className="absolute inset-0 bg-color-deep-green z-10 rounded-3xl opacity-20 pointer-events-none"></div>
            
            <div className="relative p-3 rounded-[2.5rem] bg-white/5 backdrop-blur-xl border border-white/10 shadow-2xl group">
              <div className="relative w-full h-[300px] sm:h-[400px] lg:h-[550px] overflow-hidden rounded-[2rem] bg-white/10">
                <motion.img
                  whileHover={{ scale: 1.05 }}
                  transition={{ duration: 0.7 }}
                  src="https://images.unsplash.com/photo-1546445317-29f4545e9d53?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80"
                  alt="مزارع يفحص الأبقار"
                  className="w-full h-full object-cover"
                />
              </div>
              
              {/* Floating Premium Badge */}
              <motion.div 
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-8 -right-4 md:-right-8 bg-white p-6 rounded-3xl shadow-2xl flex items-center justify-center border-4 border-[#0d4221] z-20"
              >
                <div className="text-center relative">
                  <span className="block font-inter font-black text-4xl md:text-5xl text-color-deep-green">+10</span>
                  <span className="block font-tajawal text-gray-700 font-bold mt-1 text-sm md:text-base">سنوات من الخبرة</span>
                </div>
              </motion.div>

              {/* Floating Info Pill */}
              <motion.div 
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute top-12 -left-6 md:-left-12 bg-[#0d4221]/90 backdrop-blur-md p-4 rounded-2xl shadow-xl flex items-center gap-4 border border-color-gold-accent/30 z-20"
              >
                <div className="bg-color-gold-accent p-3 rounded-full text-white shadow-inner">
                  <ArrowLeft size={20} className="rotate-45" />
                </div>
                <div>
                  <p className="font-tajawal text-color-gold-accent font-bold text-lg">جودة متفوقة</p>
                  <p className="font-inter text-gray-200 text-sm">معايير عالمية</p>
                </div>
              </motion.div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};

export default Services;
