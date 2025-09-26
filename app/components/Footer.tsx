import Link from "next/link";
import React from "react";
import { FaLinkedin, FaGithub, FaFacebook, FaWhatsapp } from "react-icons/fa";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12 px-6">
      <div className="max-w-7xl mx-auto grid md:grid-cols-3 gap-8">
        <div>
          <h2 className="text-2xl font-bold text-white mb-4">Real Estate</h2>
          <p className="text-gray-400 leading-relaxed">
            موقعنا يوفر لك أفضل الخيارات العقارية للبيع والإيجار، مع خدمات
            استشارية وإدارية تساعدك على تحقيق أهدافك العقارية بسهولة واحترافية.
          </p>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-4">Quick Links</h2>
          <ul className="space-y-2">
            <li>
              <Link href="/" className="hover:text-white">
                الصفحة الرئيسية
              </Link>
            </li>
            <li>
              <Link href="/houses" className="hover:text-white">
                العقارات
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-white">
                المدونة
              </Link>
            </li>
            <li>
              <Link href="/signin" className="hover:text-white">
                تسجيل دخول
              </Link>
            </li>
            <li>
              <Link href="/signup" className="hover:text-white">
                انشاء حساب
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="text-xl font-semibold text-white mb-4">تابعنا</h2>
          <div className="flex space-x-4 text-2xl">
            <a
              href="https://www.linkedin.com/in/zen-allaham-789907370/"
              target="_blank"
              className="hover:text-blue-500"
            >
              <FaLinkedin />
            </a>
            <a
              href="https://github.com/ZenZN99"
              target="_blank"
              className="hover:text-gray-400"
            >
              <FaGithub />
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61579430121762"
              target="_blank"
              className="hover:text-blue-600"
            >
              <FaFacebook />
            </a>
            <a
              href="https://wa.me/905546726683"
              target="_blank"
              className="hover:text-green-500"
            >
              <FaWhatsapp />
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-gray-700 text-center mt-10 pt-6 text-gray-500">
        <p>© {new Date().getFullYear()} Real Estate. جميع الحقوق محفوظة.</p>
      </div>
    </footer>
  );
};

export default Footer;
