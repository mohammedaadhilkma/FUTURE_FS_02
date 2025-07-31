'use client';

import dynamic from 'next/dynamic';
import { Loader2 } from 'lucide-react';

// Dynamically import components to prevent hydration issues
const Header = dynamic(() => import('@/components/Header'), {
  ssr: false,
  loading: () => (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
              <span className="text-white font-bold text-sm">V</span>
            </div>
            <span className="text-2xl font-bold text-black">VESON</span>
          </div>
        </div>
      </div>
    </header>
  )
});

const Hero = dynamic(() => import('@/components/Hero'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center h-96">
      <Loader2 className="w-8 h-8 animate-spin" />
    </div>
  )
});

const ProductGrid = dynamic(() => import('@/components/ProductGrid'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center py-20">
      <Loader2 className="w-8 h-8 animate-spin" />
    </div>
  )
});

const Cart = dynamic(() => import('@/components/Cart'), {
  ssr: false
});

const Footer = dynamic(() => import('@/components/Footer'), {
  ssr: false,
  loading: () => (
    <div className="bg-gray-100 py-8">
      <div className="container mx-auto px-4 text-center">
        <p>Loading...</p>
      </div>
    </div>
  )
});

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <Hero />
      <ProductGrid />
      <Cart />
      <Footer />
    </div>
  );
}