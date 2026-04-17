import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { Send, CheckCircle, Sparkles, Sprout, ShieldCheck } from 'lucide-react';

const schema = yup.object({
  name: yup.string().required('يرجى إدخال الاسم الكامل').min(3, 'الاسم يجب أن يكون 3 أحرف على الأقل'),
  phone: yup.string().required('يرجى إدخال رقم الهاتف').matches(/^[0-9]+$/, 'يجب إدخال أرقام فقط'),
  message: yup.string().required('يرجى كتابة رسالتك أو سبب الانضمام').min(10, 'الرسالة قصيرة جداً')
}).required();

const JoinUs = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const { register, handleSubmit, formState: { errors, isSubmitting }, reset } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = (data) => {
    return new Promise((resolve) => {
      setTimeout(() => {
        setIsSubmitted(true);
        reset();
        resolve();
      }, 1500);
    });
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1, transition: { type: 'spring', stiffness: 120 } }
  };

  return (
    <section id="join" className="py-24 bg-gradient-to-b from-white to-color-cream relative overflow-hidden">
      {/* Background Decorators */}
      <div className="absolute top-0 right-0 w-1/3 h-1/2 bg-color-gold-accent/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="absolute bottom-0 left-0 w-1/2 h-1/2 bg-color-deep-green/5 blur-[100px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-4 md:px-6 max-w-7xl relative z-10">
        
        <div className="bg-white rounded-[2.5rem] shadow-[0_20px_50px_rgba(0,0,0,0.05)] border border-gray-100 overflow-hidden flex flex-col lg:flex-row">
          
          {/* Left Column: Image & Value Prop */}
          <div className="lg:w-5/12 bg-[#0a351a] relative overflow-hidden flex flex-col justify-between p-10 lg:p-12">
            <div className="absolute inset-0 opacity-40">
              <img 
                src="https://images.unsplash.com/photo-1500595046743-cd271d694d30?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80" 
                alt="انضمام للجمعية" 
                className="w-full h-full object-cover mix-blend-overlay"
              />
            </div>
            
            <div className="relative z-10">
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-md rounded-full border border-white/20 font-inter font-medium text-sm text-color-gold-accent mb-6">
                <Sparkles size={16} /> مميزات العضوية
              </div>
              <h3 className="font-tajawal text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                أرض واحدة، <br/>
                <span className="text-color-gold-accent">طموح مشترك</span>
              </h3>
              <p className="font-inter text-gray-300 text-lg mb-10 leading-relaxed">
                انضمامك لجمعية سواعد يمنحك الفرصة لتبادل الخبرات وتطوير مزرعتك بأسس علمية حديثة.
              </p>
            </div>

            <div className="relative z-10 space-y-6">
              <div className="flex items-center gap-4 text-white">
                <div className="bg-color-gold-accent/20 p-3 rounded-xl backdrop-blur-sm border border-color-gold-accent/30 text-color-gold-accent">
                  <Sprout size={24} />
                </div>
                <div>
                  <h4 className="font-tajawal font-bold text-lg">تنمية شاملة</h4>
                  <p className="font-inter text-sm text-gray-400">نواكب أحدث التقنيات لخدمتك</p>
                </div>
              </div>
              <div className="flex items-center gap-4 text-white">
                <div className="bg-white/10 p-3 rounded-xl backdrop-blur-sm border border-white/20 text-white">
                  <ShieldCheck size={24} />
                </div>
                <div>
                  <h4 className="font-tajawal font-bold text-lg">حماية وأمان</h4>
                  <p className="font-inter text-sm text-gray-400">تأمين ممتلكاتك ومواشيك</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Dynamic Form */}
          <div className="lg:w-7/12 p-8 lg:p-16 bg-white relative">
            <AnimatePresence mode="wait">
              {isSubmitted ? (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  transition={{ duration: 0.5 }}
                  className="h-full flex flex-col items-center justify-center text-center py-10"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    animate={{ scale: 1, rotate: 360 }}
                    transition={{ type: "spring", stiffness: 100, delay: 0.2 }}
                    className="w-24 h-24 bg-green-50 text-color-deep-green rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner border border-green-100"
                  >
                    <CheckCircle size={48} />
                  </motion.div>
                  <h3 className="font-tajawal font-bold text-3xl text-gray-800 mb-4">تم استلام طلبك!</h3>
                  <p className="font-inter text-gray-500 mb-8 max-w-sm mx-auto text-lg">
                    يسعدنا انضمامك، سيقوم فريقنا بمراجعة الطلب والتواصل معك في أقرب وقت.
                  </p>
                  <button
                    onClick={() => setIsSubmitted(false)}
                    className="px-8 py-3 bg-color-cream text-color-earth-brown rounded-full font-tajawal font-bold hover:bg-gray-200 transition-colors shadow-sm"
                  >
                    تقديم طلب جديد
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="form"
                  variants={containerVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <div className="mb-10">
                    <h2 className="font-tajawal text-3xl md:text-4xl font-bold text-color-deep-green mb-3">ابدأ رحلتك معنا</h2>
                    <p className="font-inter text-gray-500">أدخل بياناتك بالأسفل وسنتكفل بالباقي.</p>
                  </div>

                  <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                    <div className="grid md:grid-cols-2 gap-6">
                      <motion.div variants={itemVariants} className="space-y-2">
                        <label className="block font-tajawal font-medium text-gray-700 text-sm">الاسم الكامل <span className="text-red-500">*</span></label>
                        <input
                          {...register("name")}
                          className={`w-full px-5 py-4 rounded-xl border-2 ${errors.name ? 'border-red-400 bg-red-50/50' : 'border-gray-100 bg-gray-50 hover:bg-white'} focus:outline-none focus:ring-4 focus:ring-color-gold-accent/20 focus:border-color-gold-accent transition-all font-inter placeholder:text-gray-400`}
                          placeholder="مثال: أحمد محمد"
                        />
                        {errors.name && <p className="text-red-500 text-xs font-inter mt-1">{errors.name.message}</p>}
                      </motion.div>

                      <motion.div variants={itemVariants} className="space-y-2">
                        <label className="block font-tajawal font-medium text-gray-700 text-sm">رقم الهاتف <span className="text-red-500">*</span></label>
                        <input
                          {...register("phone")}
                          dir="ltr"
                          className={`w-full px-5 py-4 rounded-xl border-2 ${errors.phone ? 'border-red-400 bg-red-50/50' : 'border-gray-100 bg-gray-50 hover:bg-white'} focus:outline-none focus:ring-4 focus:ring-color-gold-accent/20 focus:border-color-gold-accent transition-all font-inter text-right placeholder:text-gray-400`}
                          placeholder="05X XXX XXXX"
                        />
                        {errors.phone && <p className="text-red-500 text-xs font-inter mt-1">{errors.phone.message}</p>}
                      </motion.div>
                    </div>

                    <motion.div variants={itemVariants} className="space-y-2">
                      <label className="block font-tajawal font-medium text-gray-700 text-sm">رسالتك <span className="text-red-500">*</span></label>
                      <textarea
                        {...register("message")}
                        rows="4"
                        className={`w-full px-5 py-4 rounded-xl border-2 ${errors.message ? 'border-red-400 bg-red-50/50' : 'border-gray-100 bg-gray-50 hover:bg-white'} focus:outline-none focus:ring-4 focus:ring-color-gold-accent/20 focus:border-color-gold-accent transition-all font-inter placeholder:text-gray-400 resize-none`}
                        placeholder="اخبرنا باختصار عن مزرعتك وسبب الانضمام..."
                      ></textarea>
                      {errors.message && <p className="text-red-500 text-xs font-inter mt-1">{errors.message.message}</p>}
                    </motion.div>

                    <motion.div variants={itemVariants} className="pt-4">
                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full relative overflow-hidden group bg-color-deep-green hover:bg-[#0a401c] text-white font-tajawal font-bold text-lg px-8 py-4 rounded-xl transition-all duration-300 shadow-xl disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {/* Shimmer Effect */}
                        <div className="absolute inset-0 -translate-x-[150%] bg-gradient-to-r from-transparent via-white/20 to-transparent group-hover:animate-[shimmer_2s_infinite]"></div>
                        
                        <div className="relative flex items-center justify-center gap-3">
                          {isSubmitting ? (
                            <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                          ) : (
                            <>
                              إرسال طلب الانضمام
                              <Send size={20} className="rotate-180 transform group-hover:-translate-x-1 transition-transform" />
                            </>
                          )}
                        </div>
                      </button>
                    </motion.div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>
      
      {/* Global shimmer animation for the button */}
      <style>{`
        @keyframes shimmer {
          100% {
            transform: translateX(150%);
          }
        }
      `}</style>
    </section>
  );
};

export default JoinUs;
