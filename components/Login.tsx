"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";

export const Login = () => {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    try {
      const res = await fetch("https://christems-backend.onrender.com/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();

      if (res.ok && (data.token || data.access_token)) {
        localStorage.setItem("token", data.token || data.access_token);

        const userRole = data.user?.role || data.role || "user";
        localStorage.setItem("role", userRole);

        if (userRole === "admin") {
          router.push("/admin");
        } else {
          router.push("/");
        }
      } else {
        setError(data.message || "بيانات الدخول غير صحيحة");
      }
    } catch {
      setError("تعذر الاتصال بالسيرفر، تأكد من تشغيل الباك إند");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50/40 px-4">
      <form
        onSubmit={handleLogin}
        className="bg-white p-8 rounded-2xl border-2 border-[#FF1E1E] shadow-[0_0_25px_rgba(255,30,30,0.45)] w-full max-w-sm space-y-4 transition-all duration-300"
      >
        <h2 className="text-2xl font-bold text-[#991B1B] text-center">
          Login
        </h2>

        {error && (
          <p className="text-sm text-red-600 bg-red-50 p-2 rounded-lg text-center">
            {error}
          </p>
        )}

        <input
          type="email"
          placeholder="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full border border-gray-200 p-2.5 rounded-xl text-sm focus:outline-none focus:border-[#FF1E1E]"
        />

        <input
          type="password"
          placeholder="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full border border-gray-200 p-2.5 rounded-xl text-sm focus:outline-none focus:border-[#FF1E1E]"
        />

        <div className="text-right">
          <Link
            href="/forgot-password"
            className="text-xs text-[#C81E1E] hover:underline font-medium"
          >
            Forgot Password?
          </Link>
        </div>

        <button
          type="submit"
          className="w-full bg-[#C81E1E] text-white py-2.5 rounded-xl font-medium hover:bg-red-800 transition cursor-pointer"
        >
          Submit
        </button>

        <div className="pt-2 border-t border-gray-100 text-center">
          <Link
            href="/register"
            className="text-sm text-gray-600 hover:text-[#C81E1E] font-medium transition"
          >
            Register
          </Link>
        </div>
      </form>
    </div>
  );
};

export default Login;
