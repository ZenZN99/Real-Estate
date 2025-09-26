'use client';
import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { addFavorite, removeFavorite, setFavorites } from "../redux/favoriteSlice";
import { RootState } from "../redux/Store";
import { FaHeart, FaStar } from "react-icons/fa";
import Link from "next/link";
import { housesData } from "../data";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import { motion } from "framer-motion";
import Image from "next/image";

interface House {
  id: number;
  title: string;
  description: string;
  image: string;
  rating: number;
  rooms: number;
  content?: string;
}

const Houses = () => {
  const dispatch = useDispatch();
  const favorites = useSelector((state: RootState) => state.favorite.items);

  useEffect(() => {
    const stored = localStorage.getItem("favorites");
    if (stored) {
      dispatch(setFavorites(JSON.parse(stored)));
    }
  }, [dispatch]);

  useEffect(() => {
    localStorage.setItem("favorites", JSON.stringify(favorites));
  }, [favorites]);

  const toggleFavorite = (house: House) => {
    const isFavorite = favorites.find((item) => item.id === house.id);
    if (isFavorite) {
      dispatch(removeFavorite(house));
    } else {
      dispatch(addFavorite(house));
    }
  };

  return (
    <div>
      <Navbar />
      <div className="houses mt-10 py-16 px-8 bg-gray-100">
        <h2 className="text-4xl font-bold text-center mb-12">عقاراتنا</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {housesData.map((house: House) => {
            const isFavorite = favorites.find((item) => item.id === house.id);
            return (
              <motion.div
                key={house.id}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className="bg-white rounded-xl shadow-lg overflow-hidden relative hover:shadow-2xl hover:scale-90 transition-all duration-300"
              >
                <Link href={`/houses/${house.id}`}>
                  <Image
                    src={house.image}
                    alt={house.title}
                    className="w-full h-64 object-cover cursor-pointer"
                    width={400}
                    height={300}
                  />
                </Link>
                <div className="p-6">
                  <h3 className="text-xl font-semibold mb-2">{house.title}</h3>
                  <p className="text-gray-600 mb-4">{house.description}</p>
                  <div className="flex items-center gap-1 mb-4">
                    {Array.from({ length: house.rating }).map((_, i) => (
                      <FaStar key={i} className="text-yellow-400" />
                    ))}
                    {Array.from({ length: 5 - house.rating }).map((_, i) => (
                      <FaStar key={i} className="text-gray-300" />
                    ))}
                  </div>
                  <button
                    onClick={() => toggleFavorite(house)}
                    className={`
                      w-10 h-10 flex items-center justify-center
                      rounded-full border-2 transition-all duration-300
                      shadow-md absolute top-4 right-4
                      ${isFavorite
                        ? "bg-red-500 text-white border-red-500"
                        : "text-red-500 border-red-500 hover:bg-red-500 hover:text-white"}
                    `}
                  >
                    <FaHeart />
                  </button>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Houses;
