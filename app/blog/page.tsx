'use client';

import React from "react";
import { motion } from "framer-motion";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const blogPosts = [
  {
    title: "أفضل النصائح لشراء منزل جديد",
    date: "25 سبتمبر 2025",
    image: "/blog1.jpg",
    excerpt: "اكتشف أهم الخطوات لتأمين شراء منزل أحلامك بطريقة احترافية وسلسة."
  },
  {
    title: "كيفية اختيار العقار المناسب للإيجار",
    date: "20 سبتمبر 2025",
    image: "/blog2.jpg",
    excerpt: "تعلم كيفية اختيار العقار المناسب للإيجار مع أفضل الأسعار والمواقع."
  },
  {
    title: "أهم مناطق الاستثمار العقاري",
    date: "15 سبتمبر 2025",
    image: "/blog3.jpg",
    excerpt: "نستعرض لك أفضل المناطق للاستثمار العقاري لزيادة أرباحك."
  },
  {
    title: "تصميم داخلي يجعل منزلك مميزًا",
    date: "10 سبتمبر 2025",
    image: "/blog4.webp",
    excerpt: "نصائح تصميم داخلي لجعل منزلك أكثر جمالًا وراحة."
  },
  {
    title: "استراتيجيات التسويق العقاري الحديثة",
    date: "5 سبتمبر 2025",
    image: "/blog5.jpg",
    excerpt: "كيفية ترويج عقارك بطريقة فعّالة للوصول إلى أكبر عدد من العملاء."
  },
  {
    title: "أخطاء يجب تجنبها عند الاستثمار العقاري",
    date: "1 سبتمبر 2025",
    image: "/blog6.jpg",
    excerpt: "تعرف على الأخطاء الشائعة لتجنب خسائر الاستثمار وتحقيق أقصى عائد."
  },
];

const Blog = () => {
  return (
    <div>
      <Navbar />
      <div className=" mt-10 py-16 px-6 bg-gray-50">
        <h2 className="text-4xl font-bold text-center mb-12">آخر المقالات</h2>
        <div className="grid md:grid-cols-3 sm:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {blogPosts.map((post, index) => (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
            >
              <img src={post.image} alt={post.title} className="w-full h-48 object-cover" />
              <div className="p-6">
                <p className="text-gray-400 text-sm mb-2">{post.date}</p>
                <h3 className="text-xl font-semibold mb-2">{post.title}</h3>
                <p className="text-gray-600">{post.excerpt}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Blog;
