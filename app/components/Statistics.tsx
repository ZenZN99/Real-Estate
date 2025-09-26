'use client';

import React from "react";
import { FaHome, FaUsers, FaBuilding, FaAward } from "react-icons/fa";
import { motion } from "framer-motion";

const stats = [
  {
    icon: FaHome,
    number: "250+",
    label: "عقار مُباع",
  },
  {
    icon: FaUsers,
    number: "500+",
    label: "عميل سعيد",
  },
  {
    icon: FaBuilding,
    number: "100+",
    label: "مشروع عقاري",
  },
  {
    icon: FaAward,
    number: "10+",
    label: "سنوات خبرة",
  },
];

const Statistics = () => {
  return (
    <div className="py-16 px-6 bg-blue-50">
      <h2 className="text-4xl font-bold text-center mb-12">لماذا نحن؟</h2>
      <div className="grid md:grid-cols-4 sm:grid-cols-2 gap-8 max-w-6xl mx-auto">
        {stats.map((stat, index) => {
          const Icon = stat.icon;
          return (
            <motion.div
              key={index}
              className="bg-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300 p-6 flex flex-col items-center text-center"
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.8, delay: index * 0.2 }}
            >
              <div className="text-4xl text-blue-600 mb-4">
                <Icon />
              </div>
              <h3 className="text-3xl font-bold text-gray-800 mb-2">
                {stat.number}
              </h3>
              <p className="text-gray-600">{stat.label}</p>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};

export default Statistics;
