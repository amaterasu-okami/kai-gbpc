'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const isActive = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  const navItems = [
    { href: '/how-it-works', label: 'How It Works' },
    { href: '/transparency', label: 'Transparency' },
    { href: '/fees', label: 'Fees' },
    { href: '/about-us', label: 'About Us' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${isScrolled
        ? 'bg-white/98 backdrop-blur-xl border-b border-gray-100 shadow-sm'
        : 'bg-transparent'
      }`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 lg:h-20">
          {/* Left side: Logo */}
          <Link href="/" className="flex-shrink-0 group">
            <div className="flex items-center space-x-3">
              <div className="relative">
                <Image
                  src="/images/logo.png"
                  alt="GBPC"
                  width={140}
                  height={36}
                  priority
                  className="h-8 lg:h-9 w-auto transition-all duration-300 group-hover:scale-105"
                />
              </div>
            </div>
          </Link>

          {/* Center: Navigation Menu (Desktop) */}
          <div className="hidden lg:flex items-center">
            <div className="flex items-center space-x-1">
              {navItems.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`px-4 py-2 text-sm font-medium transition-all duration-300 relative rounded-full hover:bg-gray-50 ${isActive(item.href)
                      ? 'text-blue-600 bg-blue-50'
                      : isScrolled
                        ? 'text-gray-700 hover:text-blue-600'
                        : 'text-gray-800 hover:text-blue-600'
                    }`}
                >
                  {item.label}
                  {isActive(item.href) && (
                    <span className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-1 h-1 bg-blue-600 rounded-full"></span>
                  )}
                </Link>
              ))}
            </div>
          </div>

          {/* Right side: Auth buttons (Desktop) */}
          <div className="hidden lg:flex items-center space-x-3">
            <Link
              href="/auth/login"
              className={`px-4 py-2 text-sm font-medium transition-all duration-300 rounded-full hover:bg-gray-50 ${isScrolled ? 'text-gray-700 hover:text-blue-600' : 'text-gray-800 hover:text-blue-600'
                }`}
            >
              Log in
            </Link>
            <Link
              href="/auth/signup"
              className="px-6 py-2.5 text-sm font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-600 rounded-full hover:from-blue-600 hover:to-blue-700 transition-all duration-300 hover:scale-105 hover:shadow-lg hover:shadow-blue-500/25 border border-blue-500/20"
            >
              Sign Up
            </Link>
          </div>

          {/* Mobile menu toggle */}
          <button
            className="lg:hidden flex flex-col justify-center items-center w-10 h-10 space-y-1 transition-all duration-300 rounded-full hover:bg-gray-100"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 transition-all duration-300 ${isMobileMenuOpen
                ? 'rotate-45 translate-y-1.5 bg-blue-600'
                : isScrolled ? 'bg-gray-700' : 'bg-gray-800'
              }`}></span>
            <span className={`block w-5 h-0.5 transition-all duration-300 ${isMobileMenuOpen
                ? 'opacity-0'
                : isScrolled ? 'bg-gray-700' : 'bg-gray-800'
              }`}></span>
            <span className={`block w-5 h-0.5 transition-all duration-300 ${isMobileMenuOpen
                ? '-rotate-45 -translate-y-1.5 bg-blue-600'
                : isScrolled ? 'bg-gray-700' : 'bg-gray-800'
              }`}></span>
          </button>
        </div>

        {/* Mobile Navigation Menu */}
        <div className={`lg:hidden transition-all duration-500 overflow-hidden ${isMobileMenuOpen
            ? 'max-h-96 opacity-100 mt-6'
            : 'max-h-0 opacity-0'
          }`}>
          <div className="bg-white rounded-2xl shadow-xl border border-gray-100 p-6 space-y-1">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`block px-4 py-3 text-base font-medium transition-all duration-300 rounded-xl ${isActive(item.href)
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:text-blue-600 hover:bg-gray-50'
                  }`}
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-4 mt-4 border-t border-gray-100 space-y-2">
              <Link
                href="/auth/login"
                className="block px-4 py-3 text-base font-medium text-gray-700 hover:text-blue-600 hover:bg-gray-50 rounded-xl transition-all duration-300"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Log in
              </Link>
              <Link
                href="/auth/signup"
                className="block px-4 py-3 text-base font-semibold text-white bg-gradient-to-r from-blue-500 to-blue-600 rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 text-center shadow-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                Sign Up
              </Link>
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
}
