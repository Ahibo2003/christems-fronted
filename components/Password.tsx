"use client";

import { useState } from "react";
import Link from "next/link";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-amber-50/40 px-4">
      <div className="bg-white p-8 rounded-2xl border-2 border-[#FF1E1E] shadow-[0_0_25px_rgba(255,30,30,0.45)] w-full max-w-sm space-y-4">
        <h2 className="text-2xl font-bold text-[#991B1B] text-center">
          Forgot Password
        </h2>

        {submitted ? (
          <div className="text-center space-y-4">
            <p className="text-sm text-green-700 bg-green-50 p-3 rounded-xl">
            We sent a link to your email
            </p>
            <Link
              href="/login"
              className="block w-full bg-[#C81E1E] text-white py-2.5 rounded-xl font-medium hover:bg-red-800 transition"
            >
              Back to Login
            </Link>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <p className="text-sm text-gray-600 text-center">
              Enter your email
            </p>

            <input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full border border-gray-200 p-2.5 rounded-xl text-sm focus:outline-none focus:border-[#FF1E1E]"
            />

            <button
              type="submit"
              className="w-full bg-[#C81E1E] text-white py-2.5 rounded-xl font-medium hover:bg-red-800 transition cursor-pointer"
            >
              Send Reset Link
            </button>

            <div className="text-center pt-1">
              <Link
                href="/login"
                className="text-xs text-gray-500 hover:text-[#C81E1E] transition"
              >
                ← Go back to login
              </Link>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
