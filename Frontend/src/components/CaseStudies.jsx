import React, { useState } from 'react';
import { FiArrowRight, FiX, FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const CaseStudies = () => {
  const [selectedStudy, setSelectedStudy] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);

  const caseStudies = [
    {
      id: 1,
      title: "Rice Farming Revolution in Cumilla",
      farmer: "Rahim Khan",
      location: "Cumilla, Bangladesh",
      background: "Traditional rice farmer struggling with low yields and water management challenges",
      image: "https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=800&h=500&fit=crop",
      challenge: "Rahim's 50-acre rice farm faced severe pest infestations, inadequate irrigation, and unpredictable monsoons. Yields were declining year after year, and farming costs were skyrocketing.",
      solution: "Implemented IoT soil sensors for moisture monitoring, AI-powered weather forecasting system, and smart irrigation scheduling through the AgriTech platform.",
      results: [
        "Rice yield increased by 35% (from 18 to 24 maunds per acre)",
        "Water usage reduced by 40% through smart irrigation",
        "Pest damage decreased by 50%",
        "Annual savings: 80,000 BDT"
      ],
      testimonial: "This platform completely transformed my farming approach. Now I make data-driven decisions instead of guessing. My son is interested in farming again!",
      tools: ["Smart Irrigation", "AI Pest Detection", "Weather Advisory", "Soil Monitoring"]
    },
    {
      id: 2,
      title: "Digital Revolution in Vegetable Farming",
      farmer: "Fatema Begum",
      location: "Gazipur, Bangladesh",
      background: "Organic vegetable farmer seeking to scale operations and reach urban markets",
      image: "https://images.unsplash.com/photo-1464454709131-ffd692591ee5?w=800&h=500&fit=crop",
      challenge: "Fatema was limited to local market sales of her 10-acre organic farm. Connecting with city hotels and restaurants seemed impossible, and production planning was difficult.",
      solution: "Used the platform's B2B marketplace to connect directly with hotels and restaurants, leveraged demand forecasting services, and optimized supply chain management.",
      results: [
        "Market sales increased by 80%",
        "Secured supply contracts with 7 city hotels",
        "Maintained organic certification standards",
        "Established local brand 'Gazi Vegetables'"
      ],
      testimonial: "The platform connected me with the right buyers. My income has tripled, and I've hired 5 women employees. It's been transformative!",
      tools: ["B2B Marketplace", "Demand Forecasting", "Supply Chain Optimization", "Pricing Tools"]
    },
    {
      id: 3,
      title: "Spice Farming Modernization Success",
      farmer: "Dr. Karim Master (Agricultural Expert)",
      location: "Sylhet, Bangladesh",
      background: "Agricultural expert modernizing traditional spice farming for export quality",
      image: "https://images.unsplash.com/photo-1625246333333-68ce9e640f0a?w=800&h=500&fit=crop",
      challenge: "Traditional spice farming methods couldn't meet international quality standards. Export opportunities were being missed, limiting income to local markets only.",
      solution: "Implemented quality tracking system to ensure international standards, connected with international buyer networks through the platform, and streamlined ISO certification processes.",
      results: [
        "Spice quality improved by 42%",
        "Successfully entered international export markets",
        "Trained 120 local farmers in modern techniques",
        "Value addition increased by 60%"
      ],
      testimonial: "Technology and tradition work beautifully together. Combined with my family's agricultural knowledge and the platform's tools, we now export spices to 8 countries!",
      tools: ["Quality Tracking", "International Network", "Certification Hub", "Export Guidance"]
    }
  ];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % caseStudies.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + caseStudies.length) % caseStudies.length);
  };

  const currentStudy = caseStudies[currentIndex];
  const selectedCaseStudy = caseStudies.find(s => s.id === selectedStudy);

  return (
    <div>
      {/* Case Studies Carousel */}
      <div className="mb-8">
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-0">
            {/* Image */}
            <div className="relative h-80 md:h-96 overflow-hidden bg-gray-200">
              <img
                src={currentStudy.image}
                alt={currentStudy.title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="500"%3E%3Crect fill="%23e5e7eb" width="800" height="500"/%3E%3Ctext x="50%25" y="50%25" font-size="32" fill="%236b7280" text-anchor="middle" dy=".3em"%3ECase Study%3C/text%3E%3C/svg%3E';
                }}
              />
              <div className="absolute top-4 right-4 bg-green-600 text-white px-4 py-2 rounded-full text-sm font-semibold">
                {currentIndex + 1} / {caseStudies.length}
              </div>
            </div>

            {/* Content */}
            <div className="p-8 flex flex-col justify-between">
              <div>
                <p className="text-sm text-green-600 font-semibold mb-2">Case Study {currentIndex + 1}</p>
                <h3 className="text-3xl font-bold text-gray-800 mb-2">{currentStudy.title}</h3>
                <p className="text-gray-600 mb-1"><span className="font-semibold">Farmer:</span> {currentStudy.farmer}</p>
                <p className="text-gray-600 mb-4"><span className="font-semibold">Location:</span> {currentStudy.location}</p>
                
                <p className="text-gray-700 mb-6">{currentStudy.background}</p>

                {/* Quick Stats */}
                <div className="bg-green-50 rounded-lg p-4 mb-6">
                  <p className="text-sm font-semibold text-green-700 mb-2">Key Results:</p>
                  <ul className="space-y-1">
                    {currentStudy.results.slice(0, 2).map((result, idx) => (
                      <li key={idx} className="text-sm text-gray-700">✓ {result}</li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedStudy(currentStudy.id)}
                  className="flex-1 bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition flex items-center justify-center gap-2"
                >
                  Read Full Story <FiArrowRight size={18} />
                </button>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div className="flex justify-between items-center p-4 bg-gray-50 border-t">
            <button
              onClick={handlePrev}
              className="p-2 hover:bg-gray-200 rounded-lg transition"
              title="Previous case study"
            >
              <FiChevronLeft size={24} className="text-gray-700" />
            </button>

            <div className="flex gap-2">
              {caseStudies.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2 transition-all ${
                    idx === currentIndex
                      ? 'bg-green-600 w-6'
                      : 'bg-gray-300 w-2 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={handleNext}
              className="p-2 hover:bg-gray-200 rounded-lg transition"
              title="Next case study"
            >
              <FiChevronRight size={24} className="text-gray-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Modal - Full Case Study */}
      {selectedCaseStudy && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-3xl w-full h-[85vh] flex flex-col overflow-hidden">
            {/* Header */}
            <div className="sticky top-0 bg-gradient-to-r from-green-600 to-green-700 text-white p-6 flex justify-between items-start">
              <div>
                <h2 className="text-3xl font-bold mb-2">{selectedCaseStudy.title}</h2>
                <p className="text-green-100">{selectedCaseStudy.farmer} • {selectedCaseStudy.location}</p>
              </div>
              <button
                onClick={() => setSelectedStudy(null)}
                className="text-white hover:text-green-100 transition flex-shrink-0 ml-4"
              >
                <FiX size={28} />
              </button>
            </div>

            {/* Content */}
            <div className="p-8 overflow-y-auto flex-1">
              <div className="space-y-6">
                {/* Challenge */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                    🎯 The Challenge
                  </h3>
                  <p className="text-gray-700 leading-relaxed">{selectedCaseStudy.challenge}</p>
                </div>

                {/* Solution */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                    💡 The Solution
                  </h3>
                  <p className="text-gray-700 leading-relaxed mb-4">{selectedCaseStudy.solution}</p>
                  <div className="flex flex-wrap gap-2">
                    {selectedCaseStudy.tools.map((tool, idx) => (
                      <span key={idx} className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm font-semibold">
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Results */}
                <div>
                  <h3 className="text-2xl font-bold text-gray-800 mb-3 flex items-center gap-2">
                    📈 The Results
                  </h3>
                  <div className="bg-green-50 rounded-lg p-4 space-y-2">
                    {selectedCaseStudy.results.map((result, idx) => (
                      <p key={idx} className="text-gray-700 flex items-start gap-3">
                        <span className="text-green-600 font-bold flex-shrink-0">✓</span>
                        <span>{result}</span>
                      </p>
                    ))}
                  </div>
                </div>

                {/* Testimonial */}
                <div className="bg-blue-50 rounded-lg p-4 border-l-4 border-blue-500">
                  <p className="text-gray-700 italic mb-2">"{selectedCaseStudy.testimonial}"</p>
                  <p className="text-gray-600 font-semibold">— {selectedCaseStudy.farmer}</p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="p-4 border-t bg-gray-50">
              <button
                onClick={() => setSelectedStudy(null)}
                className="w-full bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CaseStudies;
