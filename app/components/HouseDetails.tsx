"use client";

import { FaStar } from "react-icons/fa";
import { motion } from "framer-motion";
import Image from "next/image";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";

interface Props {
  house: {
    id: number;
    title: string;
    content?: string;
    image: string;
    rating: number;
    rooms: number;
  } | undefined;
}

export default function HouseDetails({ house }: Props) {
  if (!house) {
    return (
      <div>
        <Navbar />
        <div className="text-center py-20">
          <h2 className="text-2xl font-bold">العقار غير موجود</h2>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div>
      <Navbar />
      <motion.div
        className="house-details mt-10 py-16 px-8 bg-gray-100"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6, ease: "easeOut" }}
      >
        <motion.div
          className="max-w-4xl mx-auto bg-white rounded-xl shadow-lg overflow-hidden"
          initial={{ scale: 0.95, opacity: 0 }}
          whileInView={{ scale: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <Image
            src={house.image}
            alt={house.title}
            className="w-full h-96 object-cover"
            width={800}
            height={600}
          />
          <div className="p-6">
            <motion.h2
              className="text-3xl font-bold mb-4"
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.1 }}
            >
              {house.title}
            </motion.h2>
            <motion.p
              className="text-gray-600 mb-4"
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              {house.content}
            </motion.p>
            <motion.p
              className="mb-4"
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              عدد الغرف: {house.rooms}
            </motion.p>
            <motion.div
              className="flex items-center gap-1 mb-4"
              initial={{ x: -50, opacity: 0 }}
              whileInView={{ x: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              {Array.from({ length: house.rating }).map((_, i) => (
                <FaStar key={i} className="text-yellow-400" />
              ))}
              {Array.from({ length: 5 - house.rating }).map((_, i) => (
                <FaStar key={i} className="text-gray-300" />
              ))}
            </motion.div>
            <motion.button
              className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-500 transition-all"
              onClick={() => alert("تم الحجز مع المالك")}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.5 }}
            >
              تواصل مع المالك
            </motion.button>
          </div>
        </motion.div>
      </motion.div>
      <Footer />
    </div>
  );
}
