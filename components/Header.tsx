"use client";

import { useEffect, useState } from "react";
import { FaRegUser, FaRegHeart, FaBars, FaTimes } from "react-icons/fa";
import { MdAddShoppingCart } from "react-icons/md";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";
import Meshy from "@/public/images/Meshy.png";

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [wishlistCount, setWishlistCount] = useState(0);
  const { totalItems } = useCart() || {};

  useEffect(() => {
    const updateCount = () => {
      const saved = localStorage.getItem("wishlist");
      setWishlistCount(saved ? JSON.parse(saved).length : 0);
    };

    updateCount();
    window.addEventListener("wishlistUpdated", updateCount);
    return () => window.removeEventListener("wishlistUpdated", updateCount);
  }, []);

  return (
    <header className="sticky top-0 z-50 bg-white backdrop-blur-sm shadow-sm">
      <div className="max-w-6xl mx-auto flex justify-between items-center px-6 py-4">
        {/* الشعار مع قبعة بابا نويل مرتكزة على رأس حرف G تماماً */}
        <Link
          href="/"
          className="relative inline-flex items-center text-4xl font-bold text-[#C81E1E] tracking-wide select-none"
          style={{ fontFamily: "var(--font-christmas), cursive" }}
        >
          <svg
            viewBox="0 0 64 64"
            className="w-7 h-7 absolute -top-3.5 -left-1.5 -rotate-12 pointer-events-none"
            fill="none"
            xmlns="http://w3.org"
          >
            <path
              d="M14 44C15 24 30 12 48 16C43 24 42 35 43 44H14Z"
              fill="#C81E1E"
            />
            <circle
              cx="50"
              cy="17"
              r="6"
              fill="#FFFFFF"
              stroke="#D1D5DB"
              strokeWidth="1.5"
            />
            <rect
              x="10"
              y="40"
              width="36"
              height="9"
              rx="4.5"
              fill="#FFFFFF"
              stroke="#D1D5DB"
              strokeWidth="1.5"
            />
          </svg>

          <span>Gomerry</span>
        </Link>

        {/* روابط التنقل لشاشات الكمبيوتر */}
        <nav className="hidden md:flex items-center gap-8 font-medium text-gray-700">
          <Link href="/" className="hover:text-[#C81E1E] transition">
            Home
          </Link>
          <Link href="/shop" className="hover:text-[#C81E1E] transition">
            Shop
          </Link>
          <Link href="/featured" className="hover:text-[#C81E1E] transition">
            Featured
          </Link>
          <Link href="/admin" className="hover:text-[#C81E1E] transition">
            Admin
          </Link>
        </nav>

        {/* أيقونات التفاعل وزر القائمة للموبايل */}
        <div className="flex items-center gap-5 text-xl text-gray-800">
          <Link
            href="/login"
            title="Account"
            className="hover:text-[#C81E1E] transition"
          >
            <FaRegUser />
          </Link>

          <Link
            href="/wishlist"
            title="Wishlist"
            className="relative cursor-pointer hover:text-[#C81E1E] transition"
          >
            <FaRegHeart />
            {wishlistCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#C81E1E] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {wishlistCount}
              </span>
            )}
          </Link>

          <Link
            href="/cart"
            title="Shopping Cart"
            className="relative cursor-pointer hover:text-[#C81E1E] transition"
          >
            <MdAddShoppingCart className="text-2xl" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#C81E1E] text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>

          <button
            onClick={() => setIsOpen(!isOpen)}
            aria-label="Toggle Menu"
            className="md:hidden cursor-pointer text-gray-800 hover:text-[#C81E1E] transition"
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </button>
        </div>
      </div>

      {/* القائمة المنسدلة لشاشات الموبايل */}
      {isOpen && (
        <nav className="md:hidden flex flex-col gap-4 px-6 py-4 bg-amber-50 border-t border-amber-200 font-medium text-gray-700">
          <Link
            href="/"
            onClick={() => setIsOpen(false)}
            className="hover:text-[#C81E1E]"
          >
            Home
          </Link>
          <Link
            href="/shop"
            onClick={() => setIsOpen(false)}
            className="hover:text-[#C81E1E]"
          >
            Shop
          </Link>
          <Link
            href="/featured"
            onClick={() => setIsOpen(false)}
            className="hover:text-[#C81E1E]"
          >
            Featured
          </Link>
          <Link
            href="/admin"
            onClick={() => setIsOpen(false)}
            className="hover:text-[#C81E1E]"
          >
            Admin
          </Link>
          <Link
            href="/wishlist"
            onClick={() => setIsOpen(false)}
            className="hover:text-[#C81E1E]"
          >
            Wishlist ({wishlistCount})
          </Link>
          <Link
            href="/cart"
            onClick={() => setIsOpen(false)}
            className="hover:text-[#C81E1E]"
          >
            Cart ({totalItems || 0})
          </Link>
        </nav>
      )}

      {/* صورة الأجراس في منتصف الحافة السفلية للهيدر */}
      <div className="absolute left-1/2 -translate-x-1/2 -bottom-12 pointer-events-none">
        <Image
          src={Meshy}
          className="w-20 h-20 object-contain drop-shadow-md"
          alt="Decorative bells"
        />
      </div>
    </header>
  );
};

export default Header;
