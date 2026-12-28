"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";

export const Shop = () => {
  const [shop, setShop] = useState<any[]>([]);
  const [filter, setFilter] = useState("all");
  const [wishlist, setWishlist] = useState<any[]>([]);
  const { setCart } = useCart();

  // 1. استرجاع المفضلة المحفوظة عند فتح الصفحة
  useEffect(() => {
    const saved = localStorage.getItem("wishlist");
    if (saved) {
      setWishlist(JSON.parse(saved));
    }
  }, []);

  // 2. جلب المنتجات من Laravel
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch(
          `https://christems-backend.onrender.com/api/products${
            filter === "all" ? "" : `?category=${encodeURIComponent(filter)}`
          }`,
        );
        const data = await response.json();
        const list = Array.isArray(data)
          ? data
          : data.products || data.data || [];
        setShop(Array.isArray(list) ? list : []);
      } catch (error) {
        console.error("Error fetching products:", error);
        setShop([]);
      }
    };

    fetchData();
  }, [filter]);

  // 3. إضافة أو إزالة المنتج من المفضلة وتحديث عداد الهيدر فوراً
  const toggleWishlist = (product: any) => {
    setWishlist((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      const updated = exists
        ? prev.filter((item) => item.id !== product.id)
        : [...prev, product];

      localStorage.setItem("wishlist", JSON.stringify(updated));
      window.dispatchEvent(new Event("wishlistUpdated"));
      return updated;
    });
  };

  const handleAddToCart = (product: any) => {
    setCart((prev: any[]) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  return (
    <section className="max-w-6xl mx-auto px-6 py-12 min-h-screen bg-[url('/images/photo_2026-12-26_14-28-37.jpg')] bg-cover bg-center">
      {/* العنوان وأزرار الفلترة */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
        <h2 className="text-3xl font-bold text-[#f10e0e]">
          Gomerry Festive Shop
        </h2>

        <div className="flex flex-wrap gap-2">
          {[
            { label: "All Gifts", slug: "all" },
            { label: "Christmas Trees", slug: "christmas-trees" },
            { label: "Ornaments", slug: "ornaments" },
            { label: "Gift Boxes", slug: "gift-boxes" },
            { label: "Festive Decor", slug: "festive-decor" },
          ].map((cat) => (
            <button
              key={cat.slug}
              onClick={() => setFilter(cat.slug)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition cursor-pointer ${
                filter === cat.slug
                  ? "bg-[#C81E1E] text-white shadow-sm"
                  : "bg-white text-gray-700 border border-amber-200 hover:bg-red-50"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* شبكة بطاقات المنتجات القادمة من Laravel */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {Array.isArray(shop) &&
          shop.map((product) => {
            const isLiked = wishlist.some((item) => item.id === product.id);

            return (
              <div
                key={product.id}
                className="relative bg-white rounded-4xl p-4 shadow-sm hover:shadow-[0_0_20px_rgba(220,38,38,0.2)] transition-all duration-300 border border-amber-100 flex flex-col justify-between"
              >
                {/* زر القلب في الزاوية العلوية اليمنى */}
                <button
                  onClick={() => toggleWishlist(product)}
                  aria-label="Add to wishlist"
                  className="absolute top-6 right-6 z-10 w-9 h-9 rounded-full bg-white/90 shadow-sm flex items-center justify-center hover:scale-110 transition cursor-pointer"
                >
                  <svg
                    xmlns="http://w3.org"
                    viewBox="0 0 24 24"
                    fill={isLiked ? "#DC2626" : "none"}
                    stroke={isLiked ? "#DC2626" : "#6B7280"}
                    strokeWidth="2"
                    className="w-5 h-5 transition-colors"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M21 8.25c0-2.485-2.099-4.5-4.688-4.5-1.935 0-3.597 1.126-4.312 2.733-.715-1.607-2.377-2.733-4.313-2.733C5.1 3.75 3 5.765 3 8.25c0 7.22 9 12 9 12s9-4.78 9-12Z"
                    />
                  </svg>
                </button>

                <div>
                  {/* صورة المنتج */}
                  <div className="h-44 bg-amber-50/70 rounded-xl flex items-center justify-center mb-3 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-36 object-contain hover:scale-105 transition duration-300"
                    />
                  </div>

                  {/* الاسم والوصف */}
                  <h3 className="font-bold text-lg text-gray-900">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500 line-clamp-2 mt-1">
                    {product.description}
                  </p>
                </div>

                {/* السعر وزر الإضافة للسلة */}
                <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-lg font-bold text-[#C81E1E]">
                    ${product.price}
                  </span>
                  <button
                    onClick={() => handleAddToCart(product)}
                    className="px-4 py-2 bg-[#C81E1E] text-white text-sm font-medium rounded-xl hover:bg-red-800 transition cursor-pointer"
                  >
                    Add to Cart
                  </button>
                </div>
              </div>
            );
          })}
      </div>
    </section>
  );
};

export default Shop;
