import React, { useState, useEffect } from 'react';
import { FiChevronLeft, FiChevronRight, FiTrendingUp, FiAward, FiTarget, FiArrowRight } from 'react-icons/fi';

const FarmerSpotlights = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const spotlights = [
    {
      id: 1,
      name: "Rahim Khan",
      location: "Cumilla, Bangladesh",
      crop: "Rice Farming",
      image: "https://images.pexels.com/photos/4397829/pexels-photo-4397829.jpeg?w=400&h=400&fit=crop",
      badge: "🌾 Rice Expert",
      challenge: "Struggled with declining yields and high water costs due to traditional farming methods",
      breakthrough: "Implemented IoT sensors and AI weather forecasting",
      results: [
        { metric: "35%", label: "Yield Increase", icon: "📈" },
        { metric: "40%", label: "Water Saved", icon: "💧" },
        { metric: "৳80K", label: "Annual Savings", icon: "💰" }
      ],
      testimonial: "This platform completely transformed how I farm. Data-driven decisions replaced guesswork. My farm is now a model for the community!",
      impact: "Now mentoring 25 neighboring farmers, spreading sustainable practices across Cumilla district",
      beforeAfter: "From traditional flooding to precision drip irrigation with real-time monitoring"
    },
    {
      id: 2,
      name: "Fatema Begum",
      location: "Gazipur, Bangladesh",
      crop: "Organic Vegetables",
      image: "https://images.pexels.com/photos/3962286/pexels-photo-3962286.jpeg?w=400&h=400&fit=crop",
      badge: "🥬 Organic Leader",
      challenge: "Limited to local market sales, unable to reach restaurants and hotels in the city",
      breakthrough: "Connected with B2B marketplace, implemented demand forecasting",
      results: [
        { metric: "80%", label: "Sales Growth", icon: "📊" },
        { metric: "7+", label: "Hotel Contracts", icon: "🏨" },
        { metric: "5", label: "Team Members", icon: "👥" }
      ],
      testimonial: "The B2B marketplace changed everything. I went from selling at the market to supplying major hotels. My income tripled in one year!",
      impact: "Created employment for 5 women and established 'Gazi Vegetables' brand recognized across Dhaka",
      beforeAfter: "From small farmer to organized supplier with consistent contracts and premium pricing"
    },
    {
      id: 3,
      name: "Dr. Karim Master",
      location: "Sylhet, Bangladesh",
      crop: "Spice Farming",
      image: "https://images.pexels.com/photos/3971909/pexels-photo-3971909.jpeg?w=400&h=400&fit=crop",
      badge: "🌶️ Export Pioneer",
      challenge: "Traditional methods couldn't meet international quality standards, missing export opportunities",
      breakthrough: "Implemented quality tracking system and international buyer network",
      results: [
        { metric: "42%", label: "Quality Improvement", icon: "✨" },
        { metric: "8", label: "Export Countries", icon: "🌍" },
        { metric: "120", label: "Farmers Trained", icon: "🎓" }
      ],
      testimonial: "Technology and tradition combined beautifully. I now export spices to 8 countries while keeping family farming traditions alive.",
      impact: "Transformed local spice farming into international export business, training 120 farmers in modern techniques",
      beforeAfter: "From local market supplier to recognized international exporter with ISO certification"
    },
    {
      id: 4,
      name: "Nasrin Akhter",
      location: "Sylhet, Bangladesh",
      crop: "Tea Plantation",
      image: "https://images.pexels.com/photos/5529391/pexels-photo-5529391.jpeg?w=400&h=400&fit=crop",
      badge: "🍃 Tea Specialist",
      challenge: "Inconsistent tea quality affecting market price and reputation",
      breakthrough: "Adopted real-time leaf moisture monitoring and quality analytics",
      results: [
        { metric: "28%", label: "Price Premium", icon: "💎" },
        { metric: "55%", label: "Quality Control", icon: "🎯" },
        { metric: "3x", label: "Export Markets", icon: "📦" }
      ],
      testimonial: "Quality monitoring transformed our tea business. We now get premium prices and export-grade recognition. My grandfather's plantation is thriving!",
      impact: "Increased market demand and built direct relationships with international tea buyers",
      beforeAfter: "From commodity tea producer to premium quality supplier commanding better market prices"
    }
  ];

  // Auto-play carousel
  useEffect(() => {
    if (!isAutoPlay) return;
    
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % spotlights.length);
    }, 6000);

    return () => clearInterval(interval);
  }, [isAutoPlay, spotlights.length]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + spotlights.length) % spotlights.length);
    setIsAutoPlay(false);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % spotlights.length);
    setIsAutoPlay(false);
  };

  const handleDotClick = (index) => {
    setCurrentIndex(index);
    setIsAutoPlay(false);
  };

  const current = spotlights[currentIndex];

  return (
    <div className="w-full">
      {/* Main Spotlight Card */}
      <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden mb-12">
        {/* Background gradient */}
        <div className="absolute inset-0 bg-gradient-to-br from-green-50 via-white to-blue-50 opacity-80"></div>

        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-12 p-8 lg:p-12">
          {/* Left: Image & Info */}
          <div className="flex flex-col justify-between">
            <div>
              {/* Hero Image */}
              <div className="relative mb-8 rounded-2xl overflow-hidden shadow-xl bg-gradient-to-br from-gray-300 to-gray-500 min-h-80">
                <img 
                  src={current.image}
                  alt={current.name}
                  className="w-full h-80 object-cover"
                  style={{ display: 'none' }}
                />
                {/* Always show Fallback Avatar */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-gray-300 to-gray-500">
                  <div className="text-center">
                    <div className="text-6xl font-bold text-white opacity-90 mb-2">
                      {current.name.charAt(0)}
                    </div>
                    <p className="text-white font-semibold text-lg">{current.name}</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent"></div>
                
                {/* Badge */}
                <div className="absolute top-4 right-4 bg-white/95 backdrop-blur-sm px-4 py-2 rounded-full font-bold text-sm shadow-lg">
                  {current.badge}
                </div>

                {/* Counter */}
                <div className="absolute bottom-4 left-4 bg-green-600 text-white px-4 py-2 rounded-full font-bold">
                  {currentIndex + 1} / {spotlights.length}
                </div>
              </div>

              {/* Name & Location */}
              <div>
                <h3 className="text-3xl font-bold text-gray-800 mb-1">{current.name}</h3>
                <p className="text-green-600 font-semibold mb-3">{current.crop} • {current.location}</p>
                <div className="inline-block bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm font-medium">
                  {current.beforeAfter}
                </div>
              </div>
            </div>

            {/* Results Grid */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-gray-200">
              {current.results.map((result, idx) => (
                <div key={idx} className="text-center">
                  <div className="text-2xl mb-1">{result.icon}</div>
                  <div className="text-2xl font-bold text-green-600">{result.metric}</div>
                  <p className="text-xs text-gray-600 mt-1">{result.label}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Story & Impact */}
          <div className="flex flex-col justify-between">
            {/* Challenge Section */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <FiTarget className="w-6 h-6 text-orange-500 flex-shrink-0" />
                <h4 className="text-lg font-bold text-gray-800">The Challenge</h4>
              </div>
              <p className="text-gray-700 leading-relaxed ml-9">
                {current.challenge}
              </p>
            </div>

            {/* Breakthrough Section */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <FiTrendingUp className="w-6 h-6 text-green-500 flex-shrink-0" />
                <h4 className="text-lg font-bold text-gray-800">The Breakthrough</h4>
              </div>
              <p className="text-gray-700 leading-relaxed ml-9">
                {current.breakthrough}
              </p>
            </div>

            {/* Impact Section */}
            <div className="mb-8">
              <div className="flex items-center gap-3 mb-3">
                <FiAward className="w-6 h-6 text-yellow-500 flex-shrink-0" />
                <h4 className="text-lg font-bold text-gray-800">Community Impact</h4>
              </div>
              <p className="text-gray-700 leading-relaxed ml-9">
                {current.impact}
              </p>
            </div>

            {/* Testimonial */}
            <div className="bg-gradient-to-r from-green-100 to-blue-100 rounded-xl p-4 border-l-4 border-green-500">
              <p className="text-gray-800 italic font-semibold">
                "{current.testimonial}"
              </p>
              <p className="text-green-700 font-bold mt-2">— {current.name}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Controls */}
      <div className="flex items-center justify-between">
        {/* Navigation Buttons */}
        <div className="flex gap-4">
          <button
            onClick={handlePrev}
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110"
            title="Previous Farmer"
          >
            <FiChevronLeft className="w-6 h-6" />
          </button>
          <button
            onClick={handleNext}
            className="bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white p-3 rounded-full shadow-lg transition-all duration-300 transform hover:scale-110"
            title="Next Farmer"
          >
            <FiChevronRight className="w-6 h-6" />
          </button>
        </div>

        {/* Indicator Dots */}
        <div className="flex gap-3">
          {spotlights.map((_, idx) => (
            <button
              key={idx}
              onClick={() => handleDotClick(idx)}
              className={`transition-all duration-300 rounded-full ${
                idx === currentIndex
                  ? 'w-8 h-3 bg-gradient-to-r from-green-500 to-green-600'
                  : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
              }`}
              title={`Go to ${spotlights[idx].name}`}
            />
          ))}
        </div>

        {/* Auto-play Toggle */}
        <button
          onClick={() => setIsAutoPlay(!isAutoPlay)}
          className={`px-6 py-2 rounded-full font-semibold transition-all duration-300 flex items-center gap-2 ${
            isAutoPlay
              ? 'bg-green-500 text-white shadow-lg'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          {isAutoPlay ? '⏸ Pause' : '▶ Play'}
        </button>
      </div>

      {/* Quick Stats Bar */}
      <div className="mt-12 pt-8 border-t border-gray-200 grid grid-cols-2 md:grid-cols-4 gap-6">
        <div className="text-center">
          <div className="text-3xl font-bold text-green-600 mb-1">4+</div>
          <p className="text-gray-600 text-sm">Featured Farmers</p>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-blue-600 mb-1">15+</div>
          <p className="text-gray-600 text-sm">District Coverage</p>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-yellow-600 mb-1">৳5Cr+</div>
          <p className="text-gray-600 text-sm">Income Generated</p>
        </div>
        <div className="text-center">
          <div className="text-3xl font-bold text-purple-600 mb-1">250+</div>
          <p className="text-gray-600 text-sm">Farmers Trained</p>
        </div>
      </div>
    </div>
  );
};

export default FarmerSpotlights;
