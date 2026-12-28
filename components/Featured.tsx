"use client";

import { useEffect, useState } from "react";
import { useCart } from "@/context/CartContext";
import Link from "next/link";

export const Featured = () => {
  const [featuredProducts, setFeaturedProducts] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const { setCart } = useCart();

  useEffect(() => {
    const fetchFeatured = async () => {
      try {
        const response = await fetch("https://christems-backend.onrender.com/api/products");
        const data = await response.json();
        const list = Array.isArray(data)
          ? data
          : data.products || data.data || [];

        // تصفية المنتجات المميزة فقط (is_featured) وأخذ أول 4 منتجات
        const featured = list
          .filter((item: any) => Boolean(item.is_featured))
          .slice(0, 4);

        setFeaturedProducts(featured);
      } catch (error) {
        console.error("Error fetching featured products:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchFeatured();
  }, []);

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

  if (loading) {
    return (
      <div className="py-16 text-center text-gray-500">
        Loading featured gifts...
      </div>
    );
  }

  return (
    <section className="max-w-6xl mx-auto px-6 py-16">
      {/* رأس القسم */}
      <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
        <div>
          <span className="text-sm font-semibold uppercase tracking-wider text-[#C81E1E]">
            Handpicked for You
          </span>
          <h2 className="text-3xl font-bold text-gray-900 mt-1">
            Featured Holiday Gifts
          </h2>
        </div>

        <Link
          href="/shop"
          className="text-sm font-semibold text-[#C81E1E] hover:text-red-800 transition flex items-center gap-1"
        >
          View All Products →
        </Link>
      </div>

      {/* شبكة المنتجات المميزة */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
        {featuredProducts.map((product) => {
          const hasDiscount =
            product.old_price && Number(product.old_price) > Number(product.price);

          return (
            <div
              key={product.id}
              className="group bg-white rounded-2xl p-4 shadow-sm hover:shadow-[0_0_25px_rgba(200,30,30,0.18)] transition-all duration-300 border border-amber-100 flex flex-col justify-between relative"
            >
              {/* شارة مميز / خصم */}
              <div className="absolute top-6 left-6 z-10 flex gap-1.5">
                <span className="bg-[#C81E1E] text-white text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
                  Featured
                </span>
                {hasDiscount && (
                  <span className="bg-amber-400 text-gray-900 text-xs font-bold px-2.5 py-1 rounded-full shadow-sm">
                    Sale
                  </span>
                )}
              </div>

              <div>
                {/* صورة المنتج */}
                <div className="h-48 bg-amber-50/70 rounded-xl flex items-center justify-center mb-4 overflow-hidden">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="h-38 object-contain group-hover:scale-105 transition duration-300"
                  />
                </div>

                {/* اسم المنتج والوصف */}
                <h3 className="font-bold text-lg text-gray-900">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-500 line-clamp-2 mt-1">
                  {product.description}
                </p>
              </div>

              {/* السعر الحالي والقديم + زر الإضافة */}
              <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between">
                <div className="flex flex-col">
                  {hasDiscount && (
                    <span className="text-xs text-gray-400 line-through">
                      ${product.old_price}
                    </span>
                  )}
                  <span className="text-lg font-bold text-[#C81E1E]">
                    ${product.price}
                  </span>
                </div>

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

export default Featured;
