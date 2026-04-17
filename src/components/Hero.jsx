import React from 'react';
import { motion } from 'framer-motion';
import { Leaf, ArrowLeft, Play, ChevronDown } from 'lucide-react';
import { ShinyButton } from './ui/shiny-button';

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background with Cinematic Overlay */}
      <div className="absolute inset-0 z-0">
        <motion.img
          initial={{ scale: 1.1 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
          alt="مزرعة خضراء وأبقار"
          className="w-full h-full object-cover"
        />
        {/* Complex Gradient Overlays for Depth */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-color-deep-green/90 via-transparent to-black/30"></div>
      </div>

      <div className="container mx-auto px-4 md:px-6 z-10 relative h-full flex flex-col justify-center">
        <div className="grid lg:grid-cols-12 gap-8 items-center pt-10 pb-20">
          
          {/* Main Content (Left in LTR, Right in LTL -> Arabic implies RTL, but we use tailwind classes) */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="lg:col-span-7 xl:col-span-8 flex flex-col items-start text-right"
          >
            {/* Top Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mb-8"
            >
              <ShinyButton>
                <span className="flex items-center gap-2">
                  <Leaf size={16} className="text-color-green-accent" />
                  <span className="font-inter text-sm md:text-sm font-medium tracking-wide">الجمعية التعاونية الزراعية الأولى في يطا</span>
                </span>
              </ShinyButton>
            </motion.div>

            {/* Main Title */}
            <h1 className="font-tajawal text-5xl md:text-7xl lg:text-[5rem] font-bold mb-6 leading-[1.15] text-white drop-shadow-xl w-full">
              رواد الثروة الحيوانية في <br />
              <span className="relative inline-block mt-2">
                <span className="text-transparent bg-clip-text bg-gradient-to-l from-color-gold-accent via-[#FFE58F] to-color-gold-accent">
                  فلسطين
                </span>
                {/* Underline Graphic */}
                <svg className="absolute -bottom-3 right-0 w-full h-4 text-color-gold-accent/50" viewBox="0 0 100 10" preserveAspectRatio="none"><path d="M0,5 Q50,10 100,5" stroke="currentColor" strokeWidth="3" fill="none" /></svg>
              </span>
            </h1>
            
            <p className="font-inter text-lg md:text-xl mb-10 text-gray-200 max-w-2xl drop-shadow-md leading-relaxed font-light">
              نعمل على تطوير القطاع الزراعي من خلال تقديم أفضل سلالات الأبقار، 
              وتوفير منتجات ألبان عالية الجودة تعتمد على الابتكار والاستدامة لبناء مستقبل زراعي مشرق.
            </p>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center gap-5 w-full sm:w-auto">
              <a
                href="#join"
                className="w-full sm:w-auto relative group overflow-hidden bg-color-gold-accent text-color-earth-brown font-tajawal font-bold text-lg px-10 py-4 rounded-full transition-all duration-300 transform hover:scale-105 shadow-[0_0_40px_rgba(212,175,55,0.4)] flex items-center justify-center gap-2"
              >
                <div className="absolute inset-0 w-full h-full bg-white/20 -translate-x-full group-hover:animate-[shimmer_0.8s_forwards]"></div>
                <span>انضم للجمعية</span>
              </a>
              
              <a
                href="#video"
                className="w-full sm:w-auto bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/20 font-tajawal font-bold text-lg px-8 py-4 rounded-full transition-all duration-300 flex items-center justify-center gap-3 group"
              >
                <div className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Play size={14} className="fill-white translate-x-0.5" />
                </div>
                شاهد قصتنا
              </a>
            </div>
          </motion.div>

          {/* Right Decorative Glass Cards */}
          <div className="hidden lg:block lg:col-span-5 xl:col-span-4 relative h-full min-h-[400px]">
            {/* Card 1 */}
            <motion.div
              initial={{ opacity: 0, x: 50, y: 20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="absolute top-10 -right-4 w-72 bg-white/10 backdrop-blur-xl border border-white/20 rounded-3xl p-6 shadow-2xl z-20"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="w-12 h-12 rounded-full bg-color-gold-accent/20 flex items-center justify-center">
                  <img src="https://img.icons8.com/color/48/cow.png" alt="بقرة" className="w-8 h-8" />
                </div>
                <div className="bg-color-green-accent/20 text-color-green-accent px-2 py-1 rounded text-xs font-bold font-inter">مُعتمد</div>
              </div>
              <h3 className="text-white font-tajawal font-bold text-xl mb-1">أعلى معايير الجودة</h3>
              <p className="text-gray-300 font-inter text-sm">إشراف طبي وهندسي متكامل على جميع القطعان.</p>
            </motion.div>

            {/* Card 2 */}
            <motion.div
              initial={{ opacity: 0, x: 50, y: -20 }}
              animate={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="absolute bottom-10 right-16 w-64 bg-black/40 backdrop-blur-md border border-white/10 rounded-3xl p-6 shadow-2xl z-10"
            >
              <h3 className="text-color-gold-accent font-inter font-black text-4xl mb-1">11</h3>
              <p className="text-white font-tajawal font-bold text-lg mb-2">عضواً فاعلاً</p>
              <div className="w-full h-1.5 bg-white/20 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 1.5, delay: 1 }}
                  className="h-full bg-color-gold-accent" 
                />
              </div>
            </motion.div>
          </div>

        </div>
      </div>

      {/* Scroll Down Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 cursor-pointer text-white/50 hover:text-white transition-colors"
        onClick={() => document.getElementById('about').scrollIntoView({ behavior: 'smooth' })}
      >
        <span className="font-inter text-xs tracking-widest uppercase">اكتشف</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
        >
          <ChevronDown size={20} />
        </motion.div>
      </motion.div>
      
      {/* CSS Animation for Shimmer */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes shimmer {
          100% { transform: translateX(100%); }
        }
      `}} />
    </section>
  );
};

export default Hero;
