'use client';

import React, { FormEvent, useState } from "react";
import { motion } from "framer-motion";

const Contact = () => {
  const [fullname , setFullname] = useState('');
  const [email , setEmail] = useState('');
  const [message , setMessage] = useState('');

  const handleSubmit = (e:FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if(!fullname || !email || !message) return;
    alert('تم ارسال الرسالة بنجاح');
    setFullname('');
    setEmail('');
    setMessage('');
  }
  return (
    <div className="py-16 px-6 bg-gray-50">
      <h2 className="text-4xl font-bold text-center mb-12">تواصل معنا</h2>
      <motion.div
        className="max-w-3xl mx-auto bg-white shadow-lg rounded-xl p-8"
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.8 }}
      >
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-gray-700 mb-2">الاسم</label>
            <input
              type="text"
              placeholder="ادخل اسمك"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              id="fullname"
              value={fullname}
              onChange={e => setFullname(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">البريد الإلكتروني</label>
            <input
              type="email"
              placeholder="ادخل بريدك الإلكتروني"
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              id="email"
              value={email}
              onChange={e => setEmail(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-gray-700 mb-2">الرسالة</label>
            <textarea
              rows={5}
              placeholder="اكتب رسالتك هنا..."
              className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              id="fullname"
              value={message}
              onChange={e => setMessage(e.target.value)}
            ></textarea>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 transition duration-300"
          >
            إرسال
          </button>
        </form>
      </motion.div>
    </div>
  );
};

export default Contact;
