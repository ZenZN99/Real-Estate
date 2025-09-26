'use client';

import React from "react";
import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";

const reviews = [
  {
    name: "أحمد محمد",
    role: "مشتري منزل",
    image: "/client1.jpg",
    text: "تجربة رائعة جدًا! ساعدوني في العثور على منزل أحلامي بسرعة وبسعر ممتاز. أوصي بهم بشدة لأي شخص يبحث عن عقار.",
    rating: 5,
  },
  {
    name: "سارة علي",
    role: "مستأجرة شقة",
    image: "/client2.jpg",
    text: "خدمة ممتازة واحترافية عالية. عملية الإيجار كانت سهلة وسريعة جدًا، وكل شيء كان واضحًا منذ البداية.",
    rating: 4,
  },
  {
    name: "خالد يوسف",
    role: "مستثمر عقاري",
    image: "/client3.jpg",
    text: "قدموا لي استشارات دقيقة ساعدتني في اختيار أفضل عقار للاستثمار. أنصح أي مستثمر بالتعامل معهم.",
    rating: 5,
  },
];

const ClientReview = () => {
  return (
    <div className="py-16 px-6 bg-gray-50">
      <h2 className="text-4xl font-bold text-center mb-12">آراء عملائنا</h2>
      <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto">
        {reviews.map((review, index) => (
          <motion.div
            key={index}
            className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 p-6 text-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, delay: index * 0.2 }}
          >
            <img
              src={review.image}
              alt={review.name}
              className="w-20 h-20 rounded-full mx-auto mb-4 object-cover"
            />
            <h3 className="text-xl font-semibold">{review.name}</h3>
            <p className="text-blue-600 text-sm mb-3">{review.role}</p>
            <p className="text-gray-600 mb-4">{review.text}</p>
            <div className="flex justify-center text-yellow-400">
              {[...Array(review.rating)].map((_, i) => (
                <FaStar key={i} />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default ClientReview;
