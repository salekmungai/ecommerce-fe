'use client';

import Link from 'next/link';
import { useAuth } from '@/context/AuthContext';
import { ShoppingBag, Laptop, Smartphone, Cpu } from 'lucide-react';

export default function HomePage() {
  const { user, isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="text-center">
          <h1 className="text-5xl font-bold text-gray-900 mb-6">
            Welcome to {process.env.NEXT_PUBLIC_APP_NAME || 'Digitech'}
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Your one-stop shop for computers, laptops, phones, and electronic components
          </p>
          
          {isAuthenticated && user ? (
            <div className="mb-8">
              <p className="text-lg text-gray-700">
                Welcome back, <span className="font-semibold text-blue-600">{user.firstName}</span>!
              </p>
              {!user.emailVerified && (
                <p className="text-sm text-yellow-600 mt-2">
                  ⚠️ Please verify your email to access all features
                </p>
              )}
            </div>
          ) : (
            <div className="flex justify-center space-x-4 mb-12">
              <Link
                href="/register"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition-colors"
              >
                Get Started
              </Link>
              <Link
                href="/login"
                className="bg-white text-blue-600 px-8 py-3 rounded-lg font-medium border-2 border-blue-600 hover:bg-blue-50 transition-colors"
              >
                Sign In
              </Link>
            </div>
          )}
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <Laptop className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Laptops & Desktops</h3>
            <p className="text-gray-600">
              Wide selection of computers for gaming, work, and everyday use
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <Smartphone className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Smartphones</h3>
            <p className="text-gray-600">
              Latest smartphones from top brands at competitive prices
            </p>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md text-center">
            <Cpu className="h-12 w-12 text-blue-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold mb-2">Components</h3>
            <p className="text-gray-600">
              CPUs, GPUs, RAM, and everything you need to build your PC
            </p>
          </div>
        </div>

        {/* CTA Section */}
        {isAuthenticated && (
          <div className="mt-16 text-center">
            <Link
              href="/products"
              className="inline-flex items-center bg-blue-600 text-white px-8 py-4 rounded-lg font-medium hover:bg-blue-700 transition-colors text-lg"
            >
              <ShoppingBag className="mr-2 h-6 w-6" />
              Start Shopping
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}