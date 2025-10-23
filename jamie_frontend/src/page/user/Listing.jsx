import React, { useState } from 'react';
import PrimaryButton from '../../components/PrimaryButton';

const Listing = ({ onOrder, onBack }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [sortBy, setSortBy] = useState('featured');
  const carsPerPage = 6;

  const cars = [
    {
      id: 1,
      model: "Porsche 911 Turbo S",
      image: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Iconic sports car with breathtaking acceleration and precision handling.",
      price: "$216,000",
      category: "sports",
      features: ["640 HP", "AWD", "Sport Chrono", "Carbon Ceramics"],
      rating: 4.9,
      year: 2024,
      mileage: "19 MPG",
      transmission: "8-Speed PDK",
      availability: "In Stock"
    },
    {
      id: 2,
      model: "Mercedes-Benz S-Class",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "The benchmark for luxury sedans with cutting-edge technology and comfort.",
      price: "$114,000",
      category: "luxury",
      features: ["MBUX AI", "Rear Executive", "Burmester 4D", "E-Active Body"],
      rating: 4.8,
      year: 2024,
      mileage: "24 MPG",
      transmission: "9-Speed Auto",
      availability: "In Stock"
    },
    {
      id: 3,
      model: "Tesla Model S Plaid",
      image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "The pinnacle of electric performance with tri-motor setup and autonomous driving.",
      price: "$89,990",
      category: "electric",
      features: ["1,020 HP", "0-60 in 1.99s", "Autopilot", "Glass Roof"],
      rating: 4.9,
      year: 2024,
      mileage: "396 miles",
      transmission: "Single-Speed",
      availability: "Limited Stock"
    },
    {
      id: 4,
      model: "BMW i7 xDrive60",
      image: "https://images.unsplash.com/photo-1555215695-3004980ad54e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "All-electric luxury sedan with theater screen and executive lounge.",
      price: "$120,000",
      category: "electric",
      features: ["536 HP", "31-inch Screen", "Crystal Controls", "Air Suspension"],
      rating: 4.8,
      year: 2024,
      mileage: "318 miles",
      transmission: "Single-Speed",
      availability: "In Stock"
    },
    {
      id: 5,
      model: "Audi RS e-tron GT",
      image: "https://images.unsplash.com/photo-1606664515524-ed2f786a0bd6?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Electric grand tourer with stunning design and explosive performance.",
      price: "$142,000",
      category: "electric",
      features: ["637 HP", "2.9s 0-60", "Matrix LED", "Carbon Roof"],
      rating: 4.8,
      year: 2024,
      mileage: "232 miles",
      transmission: "2-Speed Auto",
      availability: "Coming Soon"
    },
    {
      id: 6,
      model: "Range Rover Autobiography",
      image: "https://images.unsplash.com/photo-1544636331-e26879cd4d9b?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Ultimate luxury SUV with commanding presence and exquisite craftsmanship.",
      price: "$165,000",
      category: "suv",
      features: ["Executive Seats", "Terrain Response", "Meridian Audio", "Air Suspension"],
      rating: 4.7,
      year: 2024,
      mileage: "22 MPG",
      transmission: "8-Speed Auto",
      availability: "In Stock"
    },
    {
      id: 7,
      model: "Lamborghini Huracán EVO",
      image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Exotic supercar with naturally aspirated V10 and razor-sharp handling.",
      price: "$261,000",
      category: "sports",
      features: ["V10 Engine", "ALA System", "Carbon Fiber", "Magnetic Suspension"],
      rating: 4.9,
      year: 2024,
      mileage: "14 MPG",
      transmission: "7-Speed DCT",
      availability: "Limited Stock"
    },
    {
      id: 8,
      model: "Lexus LC 500 Convertible",
      image: "https://images.unsplash.com/photo-1583121274602-3e2820c69888?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Grand touring convertible with stunning design and V8 soundtrack.",
      price: "$102,000",
      category: "luxury",
      features: ["5.0L V8", "Retractable Top", "Mark Levinson", "24-way Seats"],
      rating: 4.7,
      year: 2024,
      mileage: "19 MPG",
      transmission: "10-Speed Auto",
      availability: "In Stock"
    },
    {
      id: 9,
      model: "Porsche Taycan Turbo",
      image: "https://images.unsplash.com/photo-1560958089-b8a1929cea89?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=1000&q=80",
      description: "Electric sports sedan with track capability and daily usability.",
      price: "$152,000",
      category: "electric",
      features: ["670 HP", "Overboost", "Porsche 4D", "Performance Battery+"],
      rating: 4.8,
      year: 2024,
      mileage: "212 miles",
      transmission: "2-Speed Auto",
      availability: "In Stock"
    }
  ];

  const categories = [
    { id: 'all', name: 'All Vehicles', icon: '🚗', count: cars.length },
    { id: 'electric', name: 'Electric', icon: '⚡', count: cars.filter(car => car.category === 'electric').length },
    { id: 'sports', name: 'Sports', icon: '🏎️', count: cars.filter(car => car.category === 'sports').length },
    { id: 'luxury', name: 'Luxury', icon: '💎', count: cars.filter(car => car.category === 'luxury').length },
    { id: 'suv', name: 'SUVs', icon: '🚙', count: cars.filter(car => car.category === 'suv').length }
  ];

  const sortOptions = [
    { id: 'featured', name: 'Featured' },
    { id: 'price-low', name: 'Price: Low to High' },
    { id: 'price-high', name: 'Price: High to Low' },
    { id: 'rating', name: 'Highest Rated' },
    { id: 'newest', name: 'Newest First' }
  ];

  const filteredCars = cars.filter(car => {
    const matchesSearch = car.model.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === 'all' || car.category === selectedCategory;
    return matchesSearch && matchesCategory;
  }).sort((a, b) => {
    switch (sortBy) {
      case 'price-low':
        return parseFloat(a.price.replace(/[^0-9.]/g, '')) - parseFloat(b.price.replace(/[^0-9.]/g, ''));
      case 'price-high':
        return parseFloat(b.price.replace(/[^0-9.]/g, '')) - parseFloat(a.price.replace(/[^0-9.]/g, ''));
      case 'rating':
        return b.rating - a.rating;
      case 'newest':
        return b.year - a.year;
      default:
        return 0;
    }
  });

  const indexOfLastCar = currentPage * carsPerPage;
  const indexOfFirstCar = indexOfLastCar - carsPerPage;
  const currentCars = filteredCars.slice(indexOfFirstCar, indexOfLastCar);
  const totalPages = Math.ceil(filteredCars.length / carsPerPage);

  const getAvailabilityColor = (availability) => {
    switch (availability) {
      case 'In Stock': return 'text-green-400 bg-green-400/20 border-green-400/30';
      case 'Limited Stock': return 'text-yellow-400 bg-yellow-400/20 border-yellow-400/30';
      case 'Coming Soon': return 'text-blue-400 bg-blue-400/20 border-blue-400/30';
      default: return 'text-gray-400 bg-gray-400/20 border-gray-400/30';
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Enhanced Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/3 right-1/4 w-80 h-80 bg-purple-500/10 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-blue-500/5 rounded-full blur-2xl"></div>
        
        {/* Enhanced Grid Overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(rgba(34,211,238,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(34,211,238,0.03)_1px,transparent_1px)] bg-[size:80px_80px] [mask-image:radial-gradient(ellipse_80%_50%_at_50%_50%,black,transparent)]"></div>
      </div>

      {/* Modern Header */}
      <header className="relative z-30 bg-white/5 backdrop-blur-2xl shadow-2xl border-b border-white/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-6">
          <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center gap-6">
            {/* Back Button and Title */}
            <div className="flex items-center gap-6">
              <button 
                onClick={onBack}
                className="group flex items-center gap-3 text-cyan-400 hover:text-cyan-300 font-semibold transition-all duration-300 hover:translate-x-1 bg-white/5 backdrop-blur-sm px-5 py-3 rounded-2xl border border-white/10 hover:border-cyan-400/30 shadow-lg"
              >
                <span className="text-xl group-hover:-translate-x-1 transition-transform">←</span>
                <span className="hidden sm:inline">Back to Home</span>
                <span className="sm:hidden">Back</span>
              </button>
              
              <div className="text-center lg:text-left">
                <h1 className="text-3xl sm:text-4xl font-black text-white bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent animate-gradient-x">
                  Premium Collection
                </h1>
                <p className="text-white/60 mt-2 font-light">Discover your perfect luxury vehicle</p>
              </div>
            </div>

            {/* Stats */}
            <div className="flex items-center gap-4 bg-white/5 backdrop-blur-sm px-6 py-3 rounded-2xl border border-white/10 shadow-lg">
              <div className="text-center">
                <div className="text-2xl font-black text-cyan-400">{filteredCars.length}</div>
                <div className="text-white/60 text-sm font-light">Vehicles</div>
              </div>
              <div className="w-px h-8 bg-white/20"></div>
              <div className="text-center">
                <div className="text-2xl font-black text-blue-400">{categories.length}</div>
                <div className="text-white/60 text-sm font-light">Categories</div>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Enhanced Search and Filter Bar */}
        <div className="bg-white/5 backdrop-blur-2xl rounded-3xl shadow-2xl p-8 mb-12 border border-white/10 hover:border-cyan-400/20 transition-all duration-500">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-end">
            {/* Search Input */}
            <div className="lg:col-span-1">
              <label className="block text-white/80 text-sm font-semibold mb-3">Search Vehicles</label>
              <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-cyan-400 text-xl">🔍</span>
                </div>
                <input
                  type="text"
                  placeholder="Find your dream car..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full pl-12 pr-4 py-4 border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/30 bg-white/5 backdrop-blur-sm text-white placeholder-white/50 transition-all duration-300 hover:border-white/30 shadow-lg text-lg"
                />
              </div>
            </div>

            {/* Category Filter */}
            <div className="lg:col-span-1">
              <label className="block text-white/80 text-sm font-semibold mb-3">Category</label>
              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
                {categories.map(category => (
                  <button
                    key={category.id}
                    onClick={() => {
                      setSelectedCategory(category.id);
                      setCurrentPage(1);
                    }}
                    className={`flex flex-col items-center p-3 rounded-2xl font-medium transition-all duration-300 text-sm backdrop-blur-sm border ${
                      selectedCategory === category.id
                        ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-lg shadow-cyan-500/25 transform scale-105 border-cyan-500/50'
                        : 'bg-white/5 text-white/80 hover:bg-white/10 border-white/20 hover:border-cyan-400/30 hover:scale-105 shadow-lg'
                    }`}
                  >
                    <span className="text-2xl mb-1">{category.icon}</span>
                    <span>{category.name}</span>
                    <span className="text-xs opacity-70 mt-1">{category.count}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Sort Options */}
            <div className="lg:col-span-1">
              <label className="block text-white/80 text-sm font-semibold mb-3">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full px-4 py-4 border border-white/20 rounded-2xl focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/30 bg-white/5 backdrop-blur-sm text-white transition-all duration-300 hover:border-white/30 shadow-lg"
              >
                {sortOptions.map(option => (
                  <option key={option.id} value={option.id} className="bg-slate-800">
                    {option.name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>

        {/* Modern Car Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 2xl:grid-cols-3 gap-8 mb-12">
          {currentCars.map(car => (
            <div 
              key={car.id} 
              className="group relative bg-gradient-to-br from-white/5 to-white/10 backdrop-blur-2xl rounded-3xl shadow-2xl overflow-hidden hover:shadow-cyan-500/25 transition-all duration-700 border border-white/10 hover:border-cyan-400/30 hover:scale-105"
            >
              {/* Background Glow Effect */}
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              {/* Image Section */}
              <div className="relative overflow-hidden">
                <img
                  src={car.image}
                  alt={car.model}
                  className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent"></div>
                
                {/* Top Badges */}
                <div className="absolute top-4 left-4 flex flex-col gap-2">
                  <div className={`px-3 py-2 rounded-xl text-xs font-bold backdrop-blur-sm border ${getAvailabilityColor(car.availability)}`}>
                    {car.availability}
                  </div>
                  <div className="bg-white/10 backdrop-blur-sm text-white px-3 py-2 rounded-xl text-sm font-semibold border border-white/20">
                    {car.year}
                  </div>
                </div>

                {/* Rating Badge */}
                <div className="absolute top-4 right-4 flex items-center gap-1 bg-white/10 backdrop-blur-sm text-white px-3 py-2 rounded-xl border border-yellow-400/30 shadow-lg">
                  <span className="text-yellow-400">⭐</span>
                  <span className="text-sm font-bold">{car.rating}</span>
                </div>

                {/* Category Badge */}
                <div className="absolute bottom-4 left-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg backdrop-blur-sm border border-cyan-400/30">
                  {car.category.toUpperCase()}
                </div>
              </div>
              
              {/* Content Section */}
              <div className="relative p-8">
                <h3 className="text-2xl font-black text-white mb-4 group-hover:text-cyan-400 transition-colors duration-300 leading-tight">
                  {car.model}
                </h3>
                <p className="text-white/70 mb-6 leading-relaxed text-base font-light">
                  {car.description}
                </p>
                
                {/* Enhanced Specs Grid */}
                <div className="grid grid-cols-3 gap-4 mb-6">
                  <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-cyan-400/30 transition-colors duration-300 shadow-lg">
                    <div className="text-xs text-white/60 font-medium mb-2">EFFICIENCY</div>
                    <div className="text-sm font-semibold text-cyan-400">{car.mileage}</div>
                  </div>
                  <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-blue-400/30 transition-colors duration-300 shadow-lg">
                    <div className="text-xs text-white/60 font-medium mb-2">TRANSMISSION</div>
                    <div className="text-sm font-semibold text-blue-400">{car.transmission}</div>
                  </div>
                  <div className="text-center bg-white/10 backdrop-blur-sm rounded-xl p-4 border border-white/10 hover:border-purple-400/30 transition-colors duration-300 shadow-lg">
                    <div className="text-xs text-white/60 font-medium mb-2">RATING</div>
                    <div className="text-sm font-semibold text-purple-400">{car.rating}/5.0</div>
                  </div>
                </div>
                
                {/* Features */}
                <div className="flex flex-wrap gap-2 mb-6">
                  {car.features.slice(0, 4).map((feature, index) => (
                    <span 
                      key={index} 
                      className="bg-cyan-500/20 backdrop-blur-sm text-cyan-300 px-3 py-2 rounded-xl text-sm border border-cyan-400/30 hover:bg-cyan-500/30 transition-all duration-300 hover:scale-105 shadow-sm"
                    >
                      {feature}
                    </span>
                  ))}
                </div>
                
                {/* Price and CTA */}
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 pt-6 border-t border-white/10">
                  <div className="flex flex-col">
                    <div className="text-3xl font-black bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
                      {car.price}
                    </div>
                    <div className="text-sm text-white/50 font-light">Starting Price</div>
                  </div>
                  <PrimaryButton 
                    label="Order Now" 
                    onClick={() => onOrder(car)}
                    type="primary"
                    size="medium"
                    className="w-full sm:w-auto bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 shadow-lg shadow-cyan-500/25 transform hover:scale-105 border-0 px-8"
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Enhanced No Results */}
        {currentCars.length === 0 && (
          <div className="text-center py-20 bg-white/5 backdrop-blur-2xl rounded-3xl shadow-2xl border border-white/10 hover:border-cyan-400/30 transition-all duration-500">
            <div className="text-8xl mb-6 animate-bounce">🚗</div>
            <h3 className="text-3xl font-black text-white mb-4 bg-gradient-to-r from-cyan-400 to-blue-500 bg-clip-text text-transparent">
              No matching vehicles found
            </h3>
            <p className="text-white/60 mb-8 text-lg font-light max-w-md mx-auto">
              Try adjusting your search criteria or browse all categories
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedCategory('all');
                setSortBy('featured');
              }}
              className="text-cyan-400 hover:text-cyan-300 font-semibold text-lg transition-all duration-300 hover:scale-105 bg-white/5 backdrop-blur-sm px-8 py-4 rounded-2xl border border-white/10 hover:border-cyan-400/30 shadow-lg"
            >
              Reset All Filters
            </button>
          </div>
        )}

        {/* Modern Pagination */}
        {totalPages > 1 && (
          <div className="flex flex-wrap justify-center items-center gap-4 backdrop-blur-sm bg-white/5 rounded-3xl p-8 border border-white/10 shadow-2xl">
            <button
              onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className="flex items-center gap-3 px-6 py-4 border border-white/20 rounded-2xl disabled:opacity-50 hover:bg-white/10 transition-all duration-300 font-medium text-white/80 hover:text-white hover:border-cyan-400/30 hover:scale-105 backdrop-blur-sm shadow-lg"
            >
              <span className="text-xl">←</span>
              Previous
            </button>
            
            <div className="flex flex-wrap gap-2">
              {[...Array(totalPages)].map((_, index) => (
                <button
                  key={index + 1}
                  onClick={() => setCurrentPage(index + 1)}
                  className={`px-5 py-4 rounded-2xl font-medium transition-all duration-300 backdrop-blur-sm shadow-lg min-w-[50px] ${
                    currentPage === index + 1
                      ? 'bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-cyan-500/25 transform scale-105'
                      : 'border border-white/20 hover:bg-white/10 text-white/80 hover:text-white hover:border-cyan-400/30 hover:scale-105'
                  }`}
                >
                  {index + 1}
                </button>
              ))}
            </div>
            
            <button
              onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className="flex items-center gap-3 px-6 py-4 border border-white/20 rounded-2xl disabled:opacity-50 hover:bg-white/10 transition-all duration-300 font-medium text-white/80 hover:text-white hover:border-cyan-400/30 hover:scale-105 backdrop-blur-sm shadow-lg"
            >
              Next
              <span className="text-xl">→</span>
            </button>
          </div>
        )}
      </div>

      <style jsx>{`
        @keyframes gradient-x {
          0%, 100% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 4s ease infinite;
        }
      `}</style>
    </div>
  );
};

export default Listing;