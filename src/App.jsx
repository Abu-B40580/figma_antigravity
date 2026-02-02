import React from 'react';
import Header from './components/Header';
import HeroSection from './components/HeroSection';
import ProductSection from './components/ProductSection';
import FeaturedSelection from './components/FeaturedSelection';
import Benefits from './components/Benefits';
import Reviews from './components/Reviews';
import Farmers from './components/Farmers';
import Footer from './components/Footer';

// Mock Data for "New Arrivals" (星級上菜)
const starProducts = [
  {
    id: 1,
    name: '有機珍珠芭樂',
    weight: '600g',
    price: '110',
    image: 'https://images.unsplash.com/photo-1689996647099-a7a0b67fd2f6?q=80&w=735&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    tag: '新品'
  },
  {
    id: 2,
    name: '高山高麗菜',
    weight: '1200g/顆',
    price: '89',
    image: 'https://images.unsplash.com/photo-1591586007768-40725cc562a1?q=80&w=1210&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  },
  {
    id: 3,
    name: '有機愛文芒果',
    weight: '600g',
    price: '169',
    originalPrice: '200',
    image: 'https://images.unsplash.com/photo-1553279768-865429fa0078?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80',
    tag: '特價'
  },
  {
    id: 4,
    name: '旗山香蕉',
    weight: '1000g/串',
    price: '55',
    image: 'https://images.unsplash.com/photo-1603833665858-e61d17a86224?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 9,
    name: '網紋洋香瓜',
    weight: '1顆',
    price: '280',
    image: 'https://plus.unsplash.com/premium_photo-1700089175117-5d24d82c944a?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  }
];

// Mock Data for "Hot Products" (熱門商品)
const hotProducts = [
  {
    id: 5,
    name: '有機南瓜',
    weight: '500g',
    price: '45',
    image: 'https://images.unsplash.com/photo-1570586437263-ab629fccc818?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 6,
    name: '網室木瓜',
    weight: '600g',
    price: '79',
    originalPrice: '99',
    image: 'https://plus.unsplash.com/premium_photo-1722938907181-08d806f7b9a6?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    tag: '熱銷'
  },
  {
    id: 7,
    name: '巨峰葡萄',
    weight: '500g',
    price: '250',
    image: 'https://images.unsplash.com/photo-1537640538966-79f369143f8f?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 8,
    name: '有機番茄',
    weight: '600g',
    price: '120',
    image: 'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80'
  },
  {
    id: 10,
    name: '翠玉苦瓜',
    weight: '1條',
    price: '40',
    image: 'https://images.unsplash.com/photo-1719985968699-9256b48fabdb?q=80&w=688&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D'
  }
];

import PopupModal from './components/PopupModal';
import FloatingCart from './components/FloatingCart';

function App() {
  return (
    <div style={{ maxWidth: '100%', overflowX: 'hidden' }}>
      <PopupModal />
      <FloatingCart />
      <Header />
      <HeroSection />

      {/* Spacer to push content down below the hero wave overlap if needed, 
          but HeroSection has padding bottom. */}

      <ProductSection
        title="星級上菜"
        icon="🥬" // Icon placeholder
        products={starProducts}
      />

      <ProductSection
        title="熱門商品"
        icon="🔥"
        products={hotProducts}
      />

      <FeaturedSelection />

      <Benefits />
      <Reviews />
      <Farmers />
      <Footer />
    </div>
  );
}

export default App;
