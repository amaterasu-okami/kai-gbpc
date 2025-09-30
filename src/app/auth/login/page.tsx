'use client';

import Image from 'next/image';
import { useState } from 'react';
import Link from 'next/link';

export default function Login() {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    rememberMe: false
  });
  const [showPassword, setShowPassword] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission here
    console.log('Login form submitted:', formData);
    // You can add actual authentication logic here
  };

  const togglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-blue-50 to-gray-50 pt-20">
      {/* Login Section */}
      <section className="relative min-h-screen flex items-center justify-center px-4 py-20 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(59,130,246,0.05)_0%,_transparent_50%)]" />
        <div className="absolute inset-0 bg-[linear-gradient(45deg,_rgba(59,130,246,0.01)_25%,_transparent_25%),_linear-gradient(-45deg,_rgba(59,130,246,0.01)_25%,_transparent_25%)] bg-[length:60px_60px]" />

        <div className="container mx-auto px-6 max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Image */}
            <div className="relative animate-fade-in-up order-2 lg:order-1">
              <div className="relative z-10 group">
                <Image
                  src="/images/img_login.png"
                  alt="Login illustration"
                  width={600}
                  height={400}
                  className="w-full h-auto rounded-2xl transition-all duration-700 group-hover:scale-105 group-hover:-rotate-1"
                />
              </div>
            </div>

            {/* Login Form */}
            <div className="space-y-8 animate-fade-in-up order-1 lg:order-2" style={{ animationDelay: '0.2s' }}>
              <div className="bg-white rounded-2xl border border-gray-100 p-8 md:p-12 transition-all duration-500 hover:scale-105 animate-fade-in-up" style={{ animationDelay: '0.3s' }}>
                <div className="space-y-8">
                  <div className="text-center">
                    <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
                      Welcome back!
                    </h1>
                    <p className="text-lg text-gray-600">
                      Sign in to your GBPC account
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-3">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="email"
                        name="email"
                        className="w-full px-4 py-4 text-gray-900 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300"
                        placeholder="Enter your email"
                        value={formData.email}
                        onChange={handleInputChange}
                        required
                      />
                    </div>

                    <div>
                      <label htmlFor="password" className="block text-sm font-semibold text-gray-700 mb-3">
                        Password
                      </label>
                      <div className="relative">
                        <input
                          type={showPassword ? 'text' : 'password'}
                          id="password"
                          name="password"
                          className="w-full px-4 py-4 text-gray-900 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all duration-300 hover:border-gray-300 pr-12"
                          placeholder="Enter your password"
                          value={formData.password}
                          onChange={handleInputChange}
                          required
                        />
                        <button
                          type="button"
                          className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-600 transition-colors duration-300"
                          onClick={togglePasswordVisibility}
                        >
                          <i className={`bi ${showPassword ? 'bi-eye' : 'bi-eye-slash'} text-lg`}></i>
                        </button>
                      </div>
                    </div>

                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <input
                          id="rememberMe"
                          name="rememberMe"
                          type="checkbox"
                          className="h-4 w-4 text-blue-600 focus:ring-blue-500 border-gray-300 rounded transition-colors duration-300"
                          checked={formData.rememberMe}
                          onChange={handleInputChange}
                        />
                        <label htmlFor="rememberMe" className="ml-3 text-sm font-medium text-gray-700">
                          Remember me
                        </label>
                      </div>
                      <Link
                        href="/auth/reset-password"
                        className="text-sm font-medium text-blue-600 hover:text-blue-500 transition-colors duration-300"
                      >
                        Forgot password?
                      </Link>
                    </div>

                    <button
                      type="submit"
                      className="w-full px-6 py-4 text-lg font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/25 border border-blue-500/20"
                    >
                      Sign In
                    </button>
                  </form>

                  <div className="text-center">
                    <p className="text-gray-600">
                      Don't have an account yet?{' '}
                      <Link
                        href="/auth/signup"
                        className="font-medium text-blue-600 hover:text-blue-500 transition-colors duration-300"
                      >
                        Sign up
                      </Link>
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
