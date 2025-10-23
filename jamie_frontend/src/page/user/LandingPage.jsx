import React from 'react';
import Navbar from '../../components/Navbar';
import Card from '../../components/Card';
import PrimaryButton from '../../components/PrimaryButton';

const LandingPage = ({ onExplore, onOrder }) => {
  const features = [
    {
      icon: "🚀",
      title: "Lightning Fast",
      description: "Get your dream car delivered within 24 hours with our premium express service."
    },
    {
      icon: "🛡️",
      title: "Premium Warranty",
      description: "Comprehensive 7-year coverage with 24/7 concierge service included."
    },
    {
      icon: "💎",
      title: "Elite Financing",
      description: "Exclusive rates for qualified buyers with flexible payment options."
    },
    {
      icon: "🔮",
      title: "Future Ready",
      description: "Cutting-edge technology with AI-powered features and connectivity."
    },
    {
      icon: "🌿",
      title: "Sustainable Luxury",
      description: "Eco-conscious vehicles with carbon-neutral delivery options."
    },
    {
      icon: "👑",
      title: "VIP Treatment",
      description: "Personalized concierge service and priority access to new models."
    }
  ];

  const vehicles = [
    {
      name: "Tesla Model S Plaid",
      type: "Electric Performance",
      price: "$89,990",
      specs: ["1.99s 0-60", "396 mi range", "1,020 hp"],
      badge: "⚡"
    },
    {
      name: "Porsche 911 Turbo S",
      type: "Sports Legend",
      price: "$207,000",
      specs: ["2.6s 0-60", "640 hp", "AWD"],
      badge: "🏁"
    },
    {
      name: "Mercedes EQS",
      type: "Electric Luxury",
      price: "$104,400",
      specs: ["350 mi range", "Hyperscreen", "AWD"],
      badge: "⭐"
    }
  ];

  const stats = [
    { number: "100+", label: "Premium Models", icon: "🚗" },
    { number: "24h", label: "Express Delivery", icon: "⚡" },
    { number: "4.9★", label: "Customer Rating", icon: "⭐" },
    { number: "15K+", label: "Elite Members", icon: "👑" }
  ];

  const testimonials = [
    {
      text: "The seamless experience from booking to delivery redefined what luxury means to me.",
      author: "Alexandra R.",
      role: "Tech Executive"
    },
    {
      text: "Finally, a service that matches the quality of the vehicles they deliver. Exceptional!",
      author: "Marcus T.",
      role: "Investment Director"
    },
    {
      text: "24-hour delivery felt like magic. The attention to detail was absolutely stunning.",
      author: "Sophia L.",
      role: "Creative Director"
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-purple-900 to-gray-900">
      {/* Minimal Navigation Bar */}
      <nav className="fixed top-0 w-full z-50 bg-gray-900/80 backdrop-blur-xl border-b border-purple-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <div className="flex items-center space-x-3">
              <div className="w-8 h-8 bg-gradient-to-r from-purple-600 to-pink-600 rounded-xl flex items-center justify-center shadow-lg">
                <span className="text-white font-bold text-sm">JM</span>
              </div>
              <div className="text-white font-black text-xl">
                <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">Jammie</span>
              </div>
            </div>

            {/* Desktop Navigation - Minimal */}
            <div className="hidden md:flex items-center space-x-6">
              {['Collection', 'Services', 'About', 'Contact'].map((item) => (
                <a
                  key={item}
                  href="#"
                  className="text-white/60 hover:text-purple-300 font-medium text-sm transition-all duration-300 hover:scale-105"
                >
                  {item}
                </a>
              ))}
            </div>

            {/* CTA Button */}
            <div className="flex items-center space-x-4">
              <PrimaryButton 
                label="Get Started" 
                onClick={onOrder}
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-lg transform hover:scale-105 transition-all duration-300 border-0 text-sm"
              />
            </div>
          </div>
        </div>
      </nav>

      {/* Add padding to account for fixed navbar */}
      <div className="pt-16">
        {/* Hero Section - Centered Layout */}
        <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(168,85,247,0.1),transparent_50%)]"></div>
          
          <div className="relative z-10 w-full max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            {/* Main Heading - Centered */}
            <div className="space-y-8">
              <div className="space-y-6">
                {/* Animated Badge */}
                <div className="inline-flex items-center gap-2 bg-white/5 backdrop-blur-xl px-4 py-2 rounded-full border border-purple-400/20">
                  <div className="flex space-x-1">
                    <div className="w-1.5 h-1.5 bg-purple-400 rounded-full animate-pulse"></div>
                    <div className="w-1.5 h-1.5 bg-pink-400 rounded-full animate-pulse delay-150"></div>
                  </div>
                  <span className="text-xs font-semibold text-purple-300">
                    JAM COLLECTION
                  </span>
                </div>

                {/* Main Heading */}
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-black text-white leading-tight">
                  JAMMIE
                  <span className="block bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                    LUXURY
                  </span>
                </h1>

                {/* Subtitle */}
                <p className="text-lg text-white/70 max-w-2xl mx-auto leading-relaxed">
                  Experience automotive excellence with our curated collection of premium vehicles, delivered with unparalleled service.
                </p>
              </div>

              {/* Stats - Horizontal */}
              <div className="flex justify-center space-x-8 py-8">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl text-purple-400 mb-1">{stat.icon}</div>
                    <div className="text-2xl font-black text-white">{stat.number}</div>
                    <div className="text-xs text-purple-200/70">{stat.label}</div>
                  </div>
                ))}
              </div>

              {/* CTA Buttons - Centered */}
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <PrimaryButton 
                  label="Explore Collection" 
                  onClick={onExplore}
                  size="large"
                  className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-xl transform hover:scale-105"
                />
                <PrimaryButton 
                  label="Virtual Tour" 
                  onClick={onOrder}
                  type="outline"
                  size="large"
                  className="border-2 border-purple-400/50 text-purple-100 hover:bg-purple-400/10"
                />
              </div>
            </div>
          </div>

          {/* Scroll Indicator */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="animate-bounce">
              <div className="w-6 h-10 border-2 border-purple-400/30 rounded-full flex justify-center">
                <div className="w-1 h-3 bg-purple-400 rounded-full mt-2"></div>
              </div>
            </div>
          </div>
        </section>

        {/* Features Section - Grid Layout */}
        <section className="py-20 relative">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
                WHY CHOOSE <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">JAMIEMOTO</span>
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                Unmatched services designed for the modern automotive enthusiast
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {features.map((feature, index) => (
                <div 
                  key={index}
                  className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-purple-400/30 transition-all duration-300 group"
                >
                  <div className="text-3xl mb-4">{feature.icon}</div>
                  <h3 className="text-xl font-bold text-white mb-3">{feature.title}</h3>
                  <p className="text-white/70 text-sm leading-relaxed">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Vehicles Section - Cards Layout */}
        <section className="py-20 bg-gradient-to-r from-purple-900/20 to-pink-900/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
                FEATURED <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">VEHICLES</span>
              </h2>
              <p className="text-white/60 max-w-2xl mx-auto">
                Hand-selected premium vehicles that define automotive excellence
              </p>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {vehicles.map((vehicle, index) => (
                <div 
                  key={index}
                  className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10 hover:border-purple-400/30 transition-all duration-300"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <h3 className="text-xl font-bold text-white">{vehicle.name}</h3>
                      <p className="text-purple-300/70 text-sm">{vehicle.type}</p>
                    </div>
                    <div className="text-2xl">{vehicle.badge}</div>
                  </div>
                  
                  <div className="text-4xl text-center my-6">🚗</div>
                  
                  <div className="space-y-2 mb-6">
                    {vehicle.specs.map((spec, specIndex) => (
                      <div key={specIndex} className="flex items-center text-white/60 text-sm">
                        <div className="w-1 h-1 bg-purple-400 rounded-full mr-2"></div>
                        {spec}
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-2xl font-black text-purple-400">{vehicle.price}</div>
                    <PrimaryButton 
                      label="View Details" 
                      onClick={onExplore}
                      className="bg-purple-500/20 text-purple-300 border border-purple-400/30 hover:bg-purple-500/30"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Testimonials Section - Side by Side */}
        <section className="py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-4">
                CLIENT <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">STORIES</span>
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial, index) => (
                <div 
                  key={index}
                  className="bg-white/5 backdrop-blur-lg rounded-2xl p-6 border border-white/10"
                >
                  <div className="text-purple-400 text-2xl mb-4">"</div>
                  <p className="text-white/80 mb-6 leading-relaxed">
                    {testimonial.text}
                  </p>
                  <div className="border-t border-white/10 pt-4">
                    <div className="font-bold text-white">{testimonial.author}</div>
                    <div className="text-purple-200/70 text-sm">{testimonial.role}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Final CTA Section - Simple */}
        <section className="py-20 bg-gradient-to-r from-purple-900/30 to-pink-900/30">
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white mb-6">
              READY TO BEGIN YOUR <span className="bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">JOURNEY</span>?
            </h2>
            <p className="text-white/70 mb-8 max-w-2xl mx-auto">
              Experience the future of automotive luxury today.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <PrimaryButton 
                label="Browse Collection" 
                onClick={onExplore}
                size="large"
                className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 shadow-xl"
              />
              <PrimaryButton 
                label="Contact Us" 
                onClick={onOrder}
                type="outline"
                size="large"
                className="border-2 border-purple-400/50 text-purple-100 hover:bg-purple-400/10"
              />
            </div>
          </div>
        </section>

        {/* Footer - Minimal */}
        <footer className="bg-gray-800/50 backdrop-blur-xl border-t border-purple-500/20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="md:col-span-2">
                <h3 className="text-xl font-black text-white mb-4 bg-gradient-to-r from-purple-400 to-pink-500 bg-clip-text text-transparent">
                  Jammie
                </h3>
                <p className="text-white/60 text-sm mb-6 max-w-md">
                  Redefining automotive luxury with innovation and unparalleled service.
                </p>
                <div className="flex space-x-3">
                  {['📘', '🐦', '📷', '💼'].map((icon, index) => (
                    <div 
                      key={index} 
                      className="w-8 h-8 bg-white/10 rounded-lg flex items-center justify-center hover:bg-purple-500/30 transition-all duration-300 cursor-pointer"
                    >
                      <span className="text-white text-sm">{icon}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              {[
                {
                  title: "Explore",
                  items: ['Electric Fleet', 'Luxury Series', 'Performance', 'SUVs']
                },
                {
                  title: "Support",
                  items: ['Financing', 'Delivery', 'Maintenance', 'Concierge']
                }
              ].map((column, colIndex) => (
                <div key={colIndex}>
                  <h4 className="text-lg font-bold text-white mb-4">
                    {column.title}
                  </h4>
                  <ul className="space-y-2">
                    {column.items.map((item, itemIndex) => (
                      <li key={itemIndex}>
                        <a href="#" className="text-white/60 hover:text-purple-300 transition-colors duration-300 text-sm">
                          {item}
                        </a>
                    </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            
            <div className="border-t border-white/10 mt-8 pt-8 text-center">
              <p className="text-white/50 text-sm">
                © 2024 Jammie. Crafted for excellence.
              </p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default LandingPage;