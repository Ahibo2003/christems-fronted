"use client";

import React from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
// تأكدي من مطابقة مسار وأسماء الدوال مع ملف CartContext.tsx عندكِ
import { useCart } from "@/context/CartContext";

export const Cart: React.FC = () => {
  const router = useRouter();
  const { cart, removeFromCart, updateQuantity, clearCart } = useCart();

  // حساب المجموع الكلي للسلة
  const totalPrice = cart.reduce(
    (sum: number, item: any) => sum + Number(item.price) * (item.quantity || 1),
    0
  );

  // دالة إتمام الطلب (تتطلب تسجيل الدخول)
  const handleCheckout = async () => {
    const token = localStorage.getItem("token");

    // إذا لم يكن المستخدم مسجلاً للدخول، نوجّهه لصفحة Login
    if (!token) {
      router.push("/login");
      return;
    }

    try {
      const res = await fetch("https://christems-backend.onrender.com/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          total_price: totalPrice,
          items: cart.map((item: any) => ({
            product_id: item.id,
            quantity: item.quantity || 1,
            price: item.price,
          })),
        }),
      });

      if (res.ok) {
        alert("تم إرسال طلبك بنجاح! 🎄");
        if (clearCart) clearCart();
        router.push("/");
      } else {
        alert("حدث خطأ أثناء إتمام الطلب، تأكد من تسجيل الدخول");
      }
    } catch {
      alert("تعذر الاتصال بالسيرفر، تأكد من تشغيل الباك إند");
    }
  };

  return (
    <section className="max-w-4xl mx-auto px-6 py-12">
      <h2 className="text-3xl font-bold text-[#991B1B] mb-8">
        Shopping Cart 
      </h2>

      {cart.length === 0 ? (
        <div className="bg-white p-10 rounded-2xl border border-amber-100 text-center space-y-4">
          <p className="text-gray-600 text-lg">سلة المشتريات فارغة حالياً</p>
          <Link
            href="/#shop"
            className="inline-block bg-[#C81E1E] text-white px-6 py-2.5 rounded-xl text-sm font-medium hover:bg-red-800 transition"
          >
            تصفح المنتجات
          </Link>
        </div>
      ) : (
        <div className="space-y-6">
          {/* قائمة المنتجات في السلة */}
          <div className="space-y-3">
            {cart.map((item: any) => (
              <div
                key={item.id}
                className="flex items-center justify-between bg-white p-4 rounded-2xl border border-amber-100 shadow-sm"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-16 h-16 object-contain rounded-xl bg-amber-50 p-1"
                  />
                  <div>
                    <h3 className="font-bold text-gray-900">{item.name}</h3>
                    <span className="text-[#C81E1E] font-semibold text-sm">
                      ${item.price}
                    </span>
                  </div>
                </div>

                {/* أزرار التحكم بالكمية والحذف */}
                <div className="flex items-center gap-3">
                  {updateQuantity && (
                    <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
                      <button
                        onClick={() =>
                          updateQuantity(item.id, Math.max(1, (item.quantity || 1) - 1))
                        }
                        className="px-3 py-1 bg-gray-50 hover:bg-gray-100 font-bold cursor-pointer"
                      >
                        -
                      </button>
                      <span className="px-3 py-1 text-sm font-medium">
                        {item.quantity || 1}
                      </span>
                      <button
                        onClick={() =>
                          updateQuantity(item.id, (item.quantity || 1) + 1)
                        }
                        className="px-3 py-1 bg-gray-50 hover:bg-gray-100 font-bold cursor-pointer"
                      >
                        +
                      </button>
                    </div>
                  )}

                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="px-3 py-1.5 bg-red-50 text-red-600 hover:bg-red-100 rounded-xl text-sm font-medium transition cursor-pointer"
                  >
                    حذف
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* ملخص السلة وزر إتمام الطلب */}
          <div className="bg-white p-6 rounded-2xl border-2 border-[#FF1E1E] shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
            <div>
              <span className="text-gray-600 text-sm">المجموع الكلي:</span>
              <p className="text-2xl font-bold text-[#991B1B]">
                ${totalPrice.toFixed(2)}
              </p>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full sm:w-auto bg-[#C81E1E] text-white px-8 py-3 rounded-xl font-medium hover:bg-red-800 transition cursor-pointer"
            >
              إتمام الطلب (Checkout)
            </button>
          </div>
        </div>
      )}
    </section>
  );
};

export default Cart;
