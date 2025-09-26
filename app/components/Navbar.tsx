"use client";

import Link from "next/link";
import React, { useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import Image from "next/image";
const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  const navLinks = [
    { title: "الرئيسية", link: "/" },
    { title: "المدونة", link: "/blog" },
    { title: "العقارات", link: "/houses" },
  ];

  return (
    <nav className="w-full bg-white shadow-md fixed top-0 left-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-20 flex justify-between items-center h-16">
        <div className="logo">
          <Link href="/">
            <Image width={60} height={20} src="/logo.jpg" alt="logo" />
          </Link>
        </div>

        <div className="hidden md:flex items-center gap-7">
          {navLinks.map((nav, i) => (
            <Link
              key={i}
              href={nav.link}
              className="font-semibold transition-all duration-300 hover:text-blue-600"
            >
              {nav.title}
            </Link>
          ))}
          <Link
            href="/signin"
            className="bg-blue-600 py-2 px-5 rounded-sm text-white border-2 border-blue-600 hover:bg-transparent transition-all duration-300 hover:text-blue-600"
          >
            تسجيل الدخول
          </Link>
          <Link
            href="/signup"
            className="bg-blue-600 py-2 px-5 rounded-sm text-white border-2 border-blue-600 hover:bg-transparent transition-all duration-300 hover:text-blue-600"
          >
            إنشاء حساب
          </Link>
        </div>

        <div className="md:hidden flex items-center">
          <button onClick={() => setMenuOpen(!menuOpen)}>
            {menuOpen ? <FaTimes size={25} /> : <FaBars size={25} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white shadow-md px-4 pb-4">
          {navLinks.map((nav, i) => (
            <Link
              key={i}
              href={nav.link}
              className="block py-2 font-semibold transition-all duration-300 hover:text-blue-600"
              onClick={() => setMenuOpen(false)} // تغلق القائمة عند اختيار رابط
            >
              {nav.title}
            </Link>
          ))}
          <Link
            href="/signin"
            className="block py-2 bg-blue-600 text-white text-center mt-2 rounded border-2 border-blue-600 hover:bg-transparent hover:text-blue-600 transition-all duration-300"
            onClick={() => setMenuOpen(false)}
          >
            تسجيل الدخول
          </Link>
          <Link
            href="/signup"
            className="block py-2 bg-blue-600 text-white text-center mt-2 rounded border-2 border-blue-600 hover:bg-transparent hover:text-blue-600 transition-all duration-300"
            onClick={() => setMenuOpen(false)}
          >
            إنشاء حساب
          </Link>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
