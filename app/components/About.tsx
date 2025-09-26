'use client';

import React from "react";
import { motion } from "framer-motion";
import Image from "next/image";

const About = () => {
  return (
    <div className="about-section py-16 px-8 bg-gray-50" id="about">
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">

        <motion.div 
          className="about-text"
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-4xl font-bold mb-6 text-gray-800">من نحن</h2>
          <p className="text-gray-600 mb-4">
            نحن شركة عقارية متخصصة في تقديم أفضل الخدمات لعملائنا. مع سنوات من الخبرة في سوق العقارات، نساعدك على شراء، بيع أو استئجار العقارات بكل سهولة واحترافية. هدفنا هو جعل رحلتك العقارية سلسة وموثوقة، مع ضمان أفضل العروض والأسعار.
          </p>
          <p className="text-gray-600">
            فريقنا المتمرس يعمل على تقديم نصائح مهنية، إدارة كاملة للعقارات، واستشارات شاملة لضمان تجربة مميزة وناجحة لجميع عملائنا.
          </p>
        </motion.div>

        <motion.div 
          className="about-image relative w-full h-80 md:h-96"
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.8 }}
        >
          <Image 
            src="/about.jpeg"
            alt="About Us"
            fill
            className="rounded-xl shadow-lg object-cover"
          />
        </motion.div>

      </div>
    </div>
  );
};

export default About;
