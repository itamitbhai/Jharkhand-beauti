// src/pages/Auth/Login.jsx
import React, { useState } from "react";
import { Eye, EyeOff } from "lucide-react"; // install if needed: npm i lucide-react

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Login submitted:", { email, password });
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-amber-100 to-amber-200">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">
        {/* Logo / Title */}
        <h2 className="text-3xl font-bold text-center text-amber-700 mb-6">
          Welcome Back 👋
        </h2>
        <p className="text-center text-gray-600 mb-8">
          Login to continue exploring Jharkhand Tourism
        </p>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Email */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full px-4 py-3 border text-gray-700 border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none"
            />
          </div>

          {/* Password with Show/Hide */}
          <div className="relative">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Password
            </label>
            <input
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter your password"
              required
              className="w-full px-4 py-3 border text-gray-700 border-gray-300 rounded-xl focus:ring-2 focus:ring-amber-500 focus:outline-none pr-12"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-10  text-gray-500 hover:text-gray-700"
            >
              {showPassword ? <EyeOff size={10} /> : <Eye size={10} />}
            </button>
          </div>

          {/* Submit */}
          <button
            type="submit"
            className="w-full bg-amber-600 text-white py-3 rounded-xl font-semibold hover:bg-amber-700 transition"
          >
            Login
          </button>
        </form>

        {/* Extra Links */}
        <div className="mt-6 text-center">
          <p className="text-gray-600">
            Don’t have an account?{" "}
            <a
              href="/register"
              className="text-amber-600 font-medium hover:underline"
            >
              Register
            </a>
          </p>
          <p className="mt-2">
            <a
              href="/forgot-password"
              className="text-sm text-gray-500 hover:text-amber-600"
            >
              Forgot Password?
            </a>
          </p>
        </div>
      </div>
    </div>
  );
}
