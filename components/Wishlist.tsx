"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export const Wishlist = () => {
  const [wishlist, setWishlist] = useState<any[]>([]);
  const { setCart } = useCart();

  // جلب المنتجات المحفوظة في المفضلة من localStorage
  useEffect(() => {
    const saved = localStorage.getItem("wishlist");
    if (saved) {
      setWishlist(JSON.parse(saved));
    }
  }, []);

  // إزالة منتج من المفضلة
  const removeFromWishlist = (id: number) => {
    const updated = wishlist.filter((item) => item.id !== id);
    setWishlist(updated);
    localStorage.setItem("wishlist", JSON.stringify(updated));
  };

  // إضافة المنتج للسلة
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
    <section className="max-w-6xl mx-auto px-6 py-12 min-h-screen">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-3xl font-bold text-[#991B1B]">
          My Wishlist ({wishlist.length})
        </h2>
        <Link
          href="/shop"
          className="text-sm font-medium text-[#C81E1E] hover:underline"
        >
          ← Back to Shop
        </Link>
      </div>

      {wishlist.length === 0 ? (
        <div className="bg-white rounded-2xl p-10 text-center border border-amber-100 shadow-sm">
          <p className="text-gray-500 mb-4">قائمة المفضلة فارغة حالياً.</p>
          <Link
            href="/shop"
            className="inline-block px-5 py-2.5 bg-[#C81E1E] text-white rounded-xl text-sm font-medium hover:bg-red-800 transition"
          >
            تصفح الهدايا
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {wishlist.map((product) => (
            <div
              key={product.id}
              className="relative bg-white rounded-2xl p-4 shadow-sm border border-amber-100 flex flex-col justify-between"
            >
              {/* زر حذف من المفضلة */}
              <button
                onClick={() => removeFromWishlist(product.id)}
                title="إزالة من المفضلة"
                className="absolute top-6 right-6 z-10 w-8 h-8 rounded-full bg-red-50 text-[#C81E1E] hover:bg-red-100 flex items-center justify-center text-sm font-bold transition cursor-pointer"
              >
                ✕
              </button>

              <div>
                <div className="h-44 bg-amber-50/70 rounded-xl flex items-center justify-center mb-3 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-36 object-contain"
                  />
                </div>
                <h3 className="font-bold text-lg text-gray-900">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2 mt-1">
                  {product.description}
                </p>
              </div>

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
          ))}
        </div>
      )}
    </section>
  );
};

export default Wishlist;
