"use client";

import React, { useState, ChangeEvent, FormEvent } from "react";
import { useRouter } from "next/navigation";

interface RegisterFormData {
  first_name: string;
  last_name: string;
  email: string;
  password: string;
  password_confirmation: string;
}

export const Register: React.FC = () => {
  const router = useRouter();

  const [formData, setFormData] = useState<RegisterFormData>({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    password_confirmation: "",
  });

  const [error, setError] = useState<string>("");
  const [loading, setLoading] = useState<boolean>(false);

  const handleChange = (e: ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleRegister = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");

    if (formData.password !== formData.password_confirmation) {
      setError("كلمة المرور وتأكيد كلمة المرور غير متطابقتين");
      return;
    }

    setLoading(true);

    try {
      // 1. تصحيح الرابط إلى /api/register
      const response = await fetch("https://christems-backend.onrender.com/api/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        // 2. إرسال name مدمجاً بالإضافة إلى الحقول الأصلية ليتوافق مع Laravel
        body: JSON.stringify({
          ...formData,
          name: `${formData.first_name} ${formData.last_name}`.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        setError(data.message || "حدث خطأ أثناء إنشاء الحساب");
        setLoading(false);
        return;
      }

      const token = data.token || data.access_token;
      if (token) {
        localStorage.setItem("token", token);
      }

      router.push("/");
    } catch (err) {
      setError("تعذر الاتصال بالسيرفر، تأكد من تشغيل الباك إند");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10 p-6 bg-white rounded-2xl shadow-md border border-gray-100">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
     create new account
      </h2>

      {error && (
        <div className="mb-4 p-3 bg-red-50 text-[#C81E1E] text-sm rounded-xl text-center">
          {error}
        </div>
      )}

      <form
        onSubmit={handleRegister}
        className="bg-white p-8 rounded-2xl border-2 border-[#FF1E1E] shadow-[0_0_25px_rgba(255,30,30,0.45)] w-full max-w-sm space-y-4 transition-all duration-300"
      >
        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            name="first_name"
            placeholder="first name"
            value={formData.first_name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C81E1E]"
          />
          <input
            type="text"
            name="last_name"
            placeholder="last name"
            value={formData.last_name}
            onChange={handleChange}
            required
            className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C81E1E]"
          />
        </div>

        <input
          type="email"
          name="email"
          placeholder="email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C81E1E]"
        />

        <input
          type="password"
          name="password"
          placeholder="password"
          value={formData.password}
          onChange={handleChange}
          required
          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C81E1E]"
        />

        <input
          type="password"
          name="password_confirmation"
          placeholder="confurm password"
          value={formData.password_confirmation}
          onChange={handleChange}
          required
          className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-sm focus:outline-none focus:border-[#C81E1E]"
        />

        <button
          type="submit"
          disabled={loading}
          className="w-full py-2.5 bg-[#C81E1E] text-white hover:bg-red-700 rounded-xl text-sm font-medium transition cursor-pointer disabled:opacity-50"
        >
          {loading ? "جاري الإنشاء..." : "إنشاء حساب"}
        </button>
      </form>
    </div>
  );
};

export default Register;
