import React, { useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowLeft, Star } from 'lucide-react';

const activities = [
  {
    id: '01',
    title: 'تربية ورعاية الأبقار',
    description: 'نقدم رعاية صحية وغذائية متكاملة لقطعان الأبقار لضمان أعلى مستويات الجودة والإنتاجية وفق المعايير الطبية الدولية المعتمدة.',
    icon: 'https://img.icons8.com/external-victoruler-solid-victoruler/64/external-cow-animals-victoruler-solid-victoruler.png',
    image: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=85',
    stat: { value: '+500', label: 'رأس ماشية' },
    tag: 'ثروة حيوانية',
    accent: '#D4AF37',
  },
  {
    id: '02',
    title: 'شراء أبقار الحليب العالية الإنتاجية',
    description: 'نستورد ونوفر أفضل سلالات أبقار الحليب ذات الإنتاجية العالية لدعم المزارعين وتطوير قطاع الثروة الحيوانية في منطقتنا.',
    icon: 'https://img.icons8.com/color/48/cash-in-hand.png',
    image: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=85',
    stat: { value: '+10', label: 'سنوات خبرة' },
    tag: 'استيراد وتوريد',
    accent: '#166534',
  },
  {
    id: '03',
    title: 'إنتاج وبيع الحليب والألبان',
    description: 'نوفر حليباً طازجاً ومنتجات ألبان عالية الجودة مُصنَّعة يومياً في مرافقنا الحديثة مع التزام صارم بأعلى معايير النظافة والسلامة الغذائية.',
    icon: 'https://img.icons8.com/lollipop/48/milk.png',
    image: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=85',
    stat: { value: '100%', label: 'منتجات طبيعية' },
    tag: 'منتجات الألبان',
    accent: '#D4AF37',
  }
];

const ActivityCard = ({ activity, index }) => {
  const [hovered, setHovered] = useState(false);
  const isEven = index % 2 === 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-80px' }}
      transition={{ duration: 0.8, delay: index * 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col ${isEven ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-0 overflow-hidden rounded-[2.5rem] bg-white shadow-[0_20px_60px_rgba(0,0,0,0.07)] border border-gray-100 group`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image Side */}
      <div className="relative w-full lg:w-[55%] overflow-hidden min-h-[300px] lg:min-h-[420px]">
        <motion.img
          src={activity.image}
          alt={activity.title}
          className="w-full h-full object-cover absolute inset-0"
          animate={{ scale: hovered ? 1.07 : 1 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
        />

        {/* Dark Gradient Overlay */}
        <div className={`absolute inset-0 bg-gradient-to-${isEven ? 'r' : 'l'} from-black/60 via-black/20 to-transparent`}></div>

        {/* Serial Number Watermark */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="font-inter font-black text-[10rem] leading-none text-white/5 select-none">{activity.id}</span>
        </div>

        {/* Tag Badge */}
        <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/30 text-white font-inter font-medium text-sm flex items-center gap-2">
          <Star size={12} className="text-color-gold-accent fill-current" />
          {activity.tag}
        </div>
      </div>

      {/* Content Side */}
      <div className="relative lg:w-[45%] flex flex-col justify-center p-10 lg:p-14">
        {/* Decorative Accent Line */}
        <motion.div
          animate={{ scaleX: hovered ? 1 : 0.3, opacity: hovered ? 1 : 0.4 }}
          transition={{ duration: 0.4 }}
          className="h-0.5 w-16 rounded-full mb-6 origin-right"
          style={{ backgroundColor: activity.accent }}
        />

        {/* Icon + Number Row */}
        <div className="flex items-center gap-4 mb-6">
          <div className="w-16 h-16 bg-gray-50 rounded-2xl flex items-center justify-center shadow-inner border border-gray-100 group-hover:shadow-md transition-shadow duration-300">
            <motion.img
              src={activity.icon}
              alt={activity.title}
              className="w-10 h-10 object-contain"
              animate={{ rotate: hovered ? [0, -10, 10, 0] : 0 }}
              transition={{ duration: 0.5 }}
            />
          </div>
          <span className="font-inter font-black text-5xl text-gray-100 select-none leading-none">{activity.id}</span>
        </div>

        <h3 className="font-tajawal font-bold text-2xl lg:text-3xl text-gray-800 mb-4 leading-tight">
          {activity.title}
        </h3>
        <p className="font-inter text-gray-500 leading-relaxed text-base lg:text-lg mb-8">
          {activity.description}
        </p>

        {/* CTA Link */}
        <motion.div
          className="inline-flex items-center gap-3 text-color-deep-green font-tajawal font-bold cursor-pointer group/btn w-fit"
          whileHover={{ x: -4 }}
          transition={{ duration: 0.2 }}
        >
          <div
            className="w-10 h-10 rounded-full flex items-center justify-center border-2 border-color-deep-green/30 group-hover/btn:bg-color-deep-green group-hover/btn:border-color-deep-green transition-all duration-300"
          >
            <ArrowLeft size={18} className="group-hover/btn:text-white text-color-deep-green transition-colors" />
          </div>
          <span className="group-hover/btn:text-color-deep-green/70 transition-colors">اعرف المزيد</span>
        </motion.div>
      </div>
    </motion.div>
  );
};

const Activities = () => {
  return (
    <section id="activities" className="py-24 bg-gradient-to-b from-[#F8F5F0] to-white relative overflow-hidden">
      {/* Background Decorations */}
      <div className="absolute top-20 left-0 w-96 h-96 bg-color-gold-accent/5 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-20 right-0 w-80 h-80 bg-color-deep-green/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 max-w-6xl relative z-10">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-5 py-2.5 bg-white rounded-full border border-color-gold-accent/30 text-color-earth-brown font-inter font-medium text-sm mb-5 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-color-gold-accent animate-pulse block"></span>
            ماذا نقدم؟
          </div>
          <h2 className="font-tajawal text-4xl md:text-6xl font-bold text-color-deep-green mb-5 leading-tight">
            أنشطتنا
            <span className="text-transparent bg-clip-text bg-gradient-to-l from-color-gold-accent to-color-earth-brown"> الرئيسية</span>
          </h2>
          <p className="font-inter text-gray-500 max-w-2xl mx-auto text-lg leading-relaxed">
            نعمل بشغف في كافة مجالات الثروة الحيوانية لضمان استدامة الإنتاج وتوفير الغذاء الصحي لمجتمعنا.
          </p>
        </motion.div>

        {/* Activity Cards */}
        <div className="flex flex-col gap-8">
          {activities.map((activity, index) => (
            <ActivityCard key={activity.id} activity={activity} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Activities;
