"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";

const Hero = () => {
  return (
    <section className="bg relative bg-hero-pattern bg-cover bg-center h-[90vh] flex items-center justify-center">
      <div className="relative z-10 text-center px-4 sm:px-6 lg:px-20">
        <motion.h1
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="text-white font-bold text-4xl sm:text-3xl md:text-4xl lg:text-5xl mb-6"
        >
          اعثر على بيت أحلامك اليوم
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="text-gray-200 sm:text-md md:text-lg lg:text-xl max-w-2xl mx-auto mb-8 leading-relaxed"
        >
          استكشف أفضل العقارات للبيع والإيجار، مختارة خصيصًا لتلبية احتياجاتك
          وأسلوب حياتك. سواء كنت تبحث عن شقة عصرية في قلب المدينة، فيلا فاخرة
          بإطلالة ساحرة، أو منزل هادئ في ضواحي هادئة، نحن هنا لمساعدتك في العثور
          على البيت المثالي. فريقنا المتمرس يقدم لك النصائح والإرشادات لضمان
          رحلة سلسة وموثوقة من البحث وحتى التملك أو الإيجار.
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row justify-center gap-4"
        >
          <Link
            href="/houses"
            className="bg-blue-600 text-white py-3 px-6 rounded-md border-2 border-blue-600 hover:bg-transparent hover:text-blue-600 transition-all duration-300"
          >
            استكشف أحدث منازل
          </Link>
          <Link
            href="#about"
            className="bg-blue-600 text-white py-3 px-6 rounded-md border-2 border-blue-600 hover:bg-transparent hover:text-blue-600 transition-all duration-300"
          >
            اطلع على معلومات
          </Link>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
