import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Maximize2, X, ChevronLeft, ChevronRight, Camera } from 'lucide-react';

const images = [
  { src: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', caption: 'قطيع الأبقار الحلوب' },
  { src: 'https://images.unsplash.com/photo-1500595046743-cd271d694d30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', caption: 'المراعي الخضراء' },
  { src: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', caption: 'رعاية متخصصة' },
  { src: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80', caption: 'منتجات الألبان الطازجة' },
  { src: 'https://images.unsplash.com/photo-1570042225831-d98fa7577f1e?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80', caption: 'مزارع الجمعية' },
  { src: 'https://images.unsplash.com/photo-1546445317-29f4545e9d53?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&h=600&q=80', caption: 'الإنتاج والجودة' },
];

const Gallery = () => {
  const [selectedIndex, setSelectedIndex] = useState(null);

  const openLightbox = (index) => setSelectedIndex(index);
  const closeLightbox = () => setSelectedIndex(null);
  const prev = (e) => { e.stopPropagation(); setSelectedIndex((i) => (i - 1 + images.length) % images.length); };
  const next = (e) => { e.stopPropagation(); setSelectedIndex((i) => (i + 1) % images.length); };

  return (
    <section id="gallery" className="py-24 bg-gradient-to-b from-[#F8F5F0] to-white relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-72 h-72 bg-color-gold-accent/5 rounded-full blur-[80px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-color-deep-green/5 rounded-full blur-[100px] pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full border border-color-gold-accent/30 text-color-earth-brown font-inter font-medium text-sm mb-4 shadow-sm">
            <Camera size={16} className="text-color-gold-accent" />
            نافذة على الجمعية
          </div>
          <h2 className="font-tajawal text-4xl md:text-5xl font-bold text-color-deep-green mb-4">
            معرض <span className="text-transparent bg-clip-text bg-gradient-to-l from-color-gold-accent to-color-earth-brown">الصور</span>
          </h2>
          <p className="font-inter text-gray-500 max-w-2xl mx-auto text-lg">
            جولة مرئية تعكس مدى التزامنا بجودة الرعاية والإنتاج داخل مرافق الجمعية والمزارع.
          </p>
        </motion.div>

        {/* Circular Orbit Layout */}
        <div className="relative w-full max-w-4xl min-h-[500px] md:min-h-[700px] mx-auto flex items-center justify-center my-10 md:my-20">

          {/* Connecting dashed circle (Orbit track) */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[calc(100%-80px)] h-[calc(100%-80px)] md:w-[600px] md:h-[600px] rounded-full border border-dashed border-color-gold-accent/40 -z-10 animate-[spin_60s_linear_infinite]"></div>

          {/* Center Logo */}
          <motion.div
            initial={{ scale: 0 }}
            whileInView={{ scale: 1 }}
            viewport={{ once: true }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 md:w-48 md:h-48 bg-white rounded-full shadow-[0_0_60px_rgba(212,175,55,0.3)] z-20 flex flex-col items-center justify-center border-4 border-[#F8F5F0]"
          >
            <div className="flex items-center justify-center mb-1">
              <img src="/logo.png" alt="شعار الجمعية" className="w-24 h-24 md:w-42 md:h-42 object-contain" />
            </div>
          </motion.div>

          {/* Orbiting Images */}
          {images.map((img, index) => {
            const angle = Number(index * 60);
            return (
              <div
                key={index}
                className="absolute top-1/2 left-1/2 w-28 h-28 sm:w-32 sm:h-32 md:w-48 md:h-48 z-10 group cursor-pointer"
                style={{
                  transform: `translate(-50%, -50%) rotate(${angle}deg) translateY(-170%) rotate(-${angle}deg)`
                }}
                onClick={() => openLightbox(index)}
              >
                {/* Inner animated container */}
                <motion.div
                  initial={{ opacity: 0, scale: 0 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.15 + 0.3 }}
                  className="w-full h-full rounded-2xl md:rounded-[2rem] overflow-hidden shadow-xl border-[3px] border-white relative transition-transform duration-300 group-hover:scale-110 group-hover:shadow-2xl group-hover:border-color-gold-accent group-hover:z-30"
                >
                  <img src={img.src} alt={img.caption} className="w-full h-full object-cover" />
                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-[2px]">
                    <Maximize2 className="text-white w-6 h-6 md:w-8 md:h-8" />
                  </div>
                </motion.div>

                {/* Floating Badge below the image */}
                <div className="absolute -bottom-6 left-1/2 -translate-x-1/2 bg-white px-3 py-1.5 rounded-full shadow-lg text-xs font-tajawal font-bold text-color-earth-brown whitespace-nowrap opacity-0 group-hover:opacity-100 transition-all duration-300 group-hover:-translate-y-4 z-30 pointer-events-none border border-gray-100">
                  {img.caption}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {/* Premium Lightbox */}
      <AnimatePresence>
        {selectedIndex !== null && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-black/95 backdrop-blur-md flex items-center justify-center p-4"
            onClick={closeLightbox}
          >
            {/* Close Button */}
            <button
              className="absolute top-5 right-5 text-white hover:text-color-gold-accent transition-colors bg-white/10 hover:bg-white/20 p-3 rounded-full z-10"
              onClick={closeLightbox}
            >
              <X size={28} />
            </button>

            {/* Counter */}
            <div className="absolute top-5 left-1/2 -translate-x-1/2 bg-white/10 backdrop-blur-sm px-5 py-2 rounded-full text-white font-inter text-sm">
              {selectedIndex + 1} / {images.length}
            </div>

            {/* Prev */}
            <button onClick={prev} className="absolute left-4 text-white hover:text-color-gold-accent bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all z-10">
              <ChevronLeft size={32} />
            </button>

            {/* Image */}
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedIndex}
                initial={{ opacity: 0, scale: 0.92, x: 40 }}
                animate={{ opacity: 1, scale: 1, x: 0 }}
                exit={{ opacity: 0, scale: 0.92, x: -40 }}
                transition={{ duration: 0.35, ease: 'easeOut' }}
                className="flex flex-col items-center gap-4 max-w-5xl w-full"
                onClick={(e) => e.stopPropagation()}
              >
                <img
                  src={images[selectedIndex].src}
                  alt={images[selectedIndex].caption}
                  className="max-h-[80vh] w-full object-contain rounded-2xl shadow-2xl"
                />
                <p className="font-tajawal text-white text-xl font-bold bg-white/10 backdrop-blur-sm px-6 py-3 rounded-full">
                  {images[selectedIndex].caption}
                </p>
              </motion.div>
            </AnimatePresence>

            {/* Next */}
            <button onClick={next} className="absolute right-4 text-white hover:text-color-gold-accent bg-white/10 hover:bg-white/20 p-3 rounded-full transition-all z-10">
              <ChevronRight size={32} />
            </button>

            {/* Thumbnails Strip */}
            <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2">
              {images.map((img, i) => (
                <button key={i} onClick={(e) => { e.stopPropagation(); setSelectedIndex(i); }} className={`w-12 h-12 rounded-lg overflow-hidden border-2 transition-all ${i === selectedIndex ? 'border-color-gold-accent scale-110' : 'border-white/20 opacity-50 hover:opacity-100'}`}>
                  <img src={img.src} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default Gallery;
