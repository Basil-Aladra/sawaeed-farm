import React, { useEffect } from 'react';
import { motion, useMotionValue, useSpring, useVelocity, useTransform } from 'framer-motion';

const Cursor = () => {
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);

  useEffect(() => {
    const handleMouseMove = (e) => {
      x.set(e.clientX);
      y.set(e.clientY);
    };
    
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, [x, y]);

  // إعدادات حركة النابض (Spring Physics) لتكون ناعمة جداً
  const springConfig = { damping: 25, stiffness: 300 };
  const smoothX = useSpring(x, springConfig);
  const smoothY = useSpring(y, springConfig);
  
  const velocityX = useVelocity(smoothX);
  const velocityY = useVelocity(smoothY);

  // إمالة المؤشر بناءً على السرعة لمحاكاة الجاذبية
  const rotateVelocity = useTransform([velocityX, velocityY], ([vx, vy]) => {
    // @ts-ignore
    const rx = (vx / 1000) * 30;
    // @ts-ignore
    const ry = (vy / 1000) * 30;
    return Math.max(-45, Math.min(45, rx + ry));
  });

  const rotate = useSpring(rotateVelocity, { damping: 15, stiffness: 200 });
  
  // تصغير حجم المؤشر قليلاً عند الحركة السريعة
  const scale = useTransform([velocityX, velocityY], ([vx, vy]) => {
    // @ts-ignore
    const velocity = Math.sqrt(vx ** 2 + vy ** 2);
    return 1 - Math.min(velocity / 2000, 0.1);
  });

  // تأثير التمدد للمربع التابع (Cursor Follow)
  const scaleX = useTransform(velocityX, [-1000, 0, 1000], [0.9, 1, 1.15]);
  const scaleY = useTransform(velocityY, [-1000, 0, 1000], [1.15, 1, 0.9]);
  const skewX = useTransform(velocityX, [-1000, 0, 1000], [-3, 0, 3]);
  const skewY = useTransform(velocityY, [-1000, 0, 1000], [-3, 0, 3]);

  // إخفاء المؤشر على الشاشات الصغيرة وتجنب مشاكل الأداء
  const isMobile = typeof window !== 'undefined' && window.innerWidth < 768;
  if (isMobile) return null;

  return (
    <>
      <style>
        {`
          body {
            /* إخفاء المؤشر الافتراضي ليعمل المؤشر المخصص بشكل مثالي */
            cursor: none;
          }
          a, button, input, textarea, select, [role="button"] {
            cursor: none;
          }
        `}
      </style>

      {/* المؤشر الرئيسي (السهم المائل) */}
      <motion.div
        className="fixed pointer-events-none z-[9999]"
        style={{
          top: smoothY,
          left: smoothX,
          transform: "translate(-4.5%, -11%)",
        }}
      >
        <motion.svg 
          className="w-7 h-7 text-color-deep-green drop-shadow-md"
          xmlns="http://www.w3.org/2000/svg" 
          viewBox="0 0 40 40" 
          style={{ 
            rotate, 
            scale, 
            transformOrigin: "4.5% 11%" 
          }} 
        >
          <path fill="currentColor" d="M1.8 4.4 7 36.2c.3 1.8 2.6 2.3 3.6.8l3.9-5.7c1.7-2.5 4.5-4.1 7.5-4.3l6.9-.5c1.8-.1 2.5-2.4 1.1-3.5L5 2.5c-1.4-1.1-3.5 0-3.3 1.9Z" />
        </motion.svg>
      </motion.div>

      {/* المربع التابع (Cursor Follow) */}
      <motion.div
        className="fixed pointer-events-none z-[9998]"
        style={{
          top: smoothY,
          left: smoothX,
          x: 15, // sideOffset
          y: 15, // alignOffset
        }}
      >
        <motion.div 
          className="bg-color-gold-accent text-white px-2 py-1 rounded-md text-xs font-inter font-bold whitespace-nowrap shadow-sm border border-color-cream/10"
          style={{ 
            scaleX, 
            scaleY, 
            skewX, 
            skewY 
          }}
        >
          سواعد
        </motion.div>
      </motion.div>
    </>
  );
};

export default Cursor;
