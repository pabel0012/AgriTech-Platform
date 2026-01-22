import React, { useState } from 'react';
import { FiStar, FiThumbsUp, FiMessageSquare, FiPlay, FiArrowRight } from 'react-icons/fi';
import SuccessStoryModal from './SuccessStoryModal';
import ReviewsForm from './ReviewsForm';
import ReviewsList from './ReviewsList';
import FarmerSpotlights from './FarmerSpotlights';

const TestimonialsPage = () => {
  const [activeStory, setActiveStory] = useState(null);
  const [activeVideo, setActiveVideo] = useState(null);
  const [showReviewForm, setShowReviewForm] = useState(false);
  const [refreshReviews, setRefreshReviews] = useState(0);
  
  const handleSubmitReview = async (formData) => {
    try {
      const response = await fetch('http://localhost:8080/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error('Failed to submit review');

      alert('✅ Review submitted successfully!');
      setShowReviewForm(false);
      setRefreshReviews(prev => prev + 1);
    } catch (err) {
      alert('❌ Error submitting review: ' + err.message);
    }
  };

  const successStories = [
    {
      id: 1,
      title: 'Rice Farming Revolution',
      farmer: 'Karim Ahmed',
      location: 'Narayanganj District',
      yield_increase: '45%',
      water_saved: '35%',
      description: 'Doubled rice production using smart irrigation and AI disease detection systems.',
      image: 'https://images.unsplash.com/photo-1574943320219-553eb213f72d?w=500&h=300&fit=crop',
      color: 'from-green-400 to-green-600'
    },
    {
      id: 2,
      title: 'Vegetable Farming Success',
      farmer: 'Fatima Begum',
      location: 'Barisal District',
      yield_increase: '60%',
      water_saved: '40%',
      description: 'Improved vegetable quality using organic methods and weather forecasting.',
      image: 'https://images.unsplash.com/photo-1464454709131-ffd692591ee5?w=500&h=300&fit=crop',
      color: 'from-orange-400 to-orange-600'
    },
    {
      id: 3,
      title: 'Flower Farm Business',
      farmer: 'Rahim Miya',
      location: 'Chittagong District',
      yield_increase: '75%',
      water_saved: '50%',
      description: 'Tripled flower sales using digital marketplace and drone technology.',
      image: 'https://images.unsplash.com/photo-1471181286841-466bda3592e8?w=500&h=300&fit=crop',
      color: 'from-pink-400 to-pink-600'
    }
  ];

  return (
    <div className="pt-24 pb-16 bg-white text-gray-800">
      <div className="container mx-auto px-6">

        {/* Section 1: Hero Quote */}
        <div className="text-center mb-20">
          <h1 className="text-5xl font-extrabold text-green-800 mb-6">What Our Farmers Say</h1>
          <blockquote className="text-xl text-gray-600 max-w-3xl mx-auto italic">
            "This is the future of farming. The insights and efficiency gains are unparalleled."
          </blockquote>
        </div>

        {/* Section 2: Success Stories in Action - REDESIGNED */}
        <div className="mb-20 p-8 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl shadow-xl">
          <h2 className="text-4xl font-bold text-center mb-4 text-green-700">Success Stories in Action</h2>
          <p className="text-center text-gray-600 mb-12 max-w-2xl mx-auto">Real farmers, real results. Watch how our technology has transformed agricultural practices and increased yields across multiple regions.</p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {successStories.map((story) => (
              <div 
                key={story.id}
                className="group bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
              >
                {/* Image Container */}
                <div className="relative h-64 overflow-hidden bg-gray-200">
                  <img 
                    src={story.image} 
                    alt={story.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                    onError={(e) => {
                      e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="500" height="300"%3E%3Crect fill="%23e5e7eb" width="500" height="300"/%3E%3Ctext x="50%25" y="50%25" font-size="24" fill="%236b7280" text-anchor="middle" dy=".3em"%3EFarm Image%3C/text%3E%3C/svg%3E';
                    }}
                  />
                  <div className={`absolute inset-0 bg-gradient-to-t ${story.color} opacity-0 group-hover:opacity-40 transition-opacity duration-300 flex items-center justify-center`}>
                    <FiPlay className="w-16 h-16 text-white" />
                  </div>
                  
                  {/* Stats Badges */}
                  <div className="absolute top-4 right-4 flex gap-2">
                    <div className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                      ↑ {story.yield_increase}
                    </div>
                    <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm font-bold shadow-lg">
                      💧 {story.water_saved}
                    </div>
                  </div>
                </div>

                {/* Content Container */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-800 mb-2">{story.title}</h3>
                  
                  {/* Farmer Info */}
                  <div className="mb-4 pb-4 border-b border-gray-200">
                    <p className="font-semibold text-green-700">{story.farmer}</p>
                    <p className="text-sm text-gray-600">{story.location}</p>
                  </div>

                  {/* Description */}
                  <p className="text-gray-600 text-sm mb-4">{story.description}</p>

                  {/* Read More Button */}
                  <button 
                    onClick={() => setActiveStory(story)}
                    className="w-full bg-gradient-to-r from-green-500 to-green-600 text-white font-semibold py-2 rounded-lg hover:from-green-600 hover:to-green-700 transition-all duration-300 flex items-center justify-center gap-2 group/btn"
                  >
                    <span>Learn More</span>
                    <FiArrowRight className="group-hover/btn:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Stats Summary */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12 pt-8 border-t border-gray-300">
            <div className="text-center">
              <div className="text-4xl font-bold text-green-600 mb-2">105%</div>
              <p className="text-gray-600">Avg Yield Increase</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">42%</div>
              <p className="text-gray-600">Water Saved</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-yellow-600 mb-2">98%</div>
              <p className="text-gray-600">Satisfaction Rate</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold text-purple-600 mb-2">2.5K+</div>
              <p className="text-gray-600">Success Stories</p>
            </div>
          </div>
        </div>

        {/* Section 3: Farmer Reviews & Share Experience */}
        <div className="mb-20 p-8 bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl shadow-lg border border-green-200">
          <h2 className="text-4xl font-bold text-center mb-2 text-green-700">Farmer Reviews & Feedback</h2>
          <p className="text-center text-gray-600 mb-8">Join thousands of farmers sharing their experiences with AgriTech</p>
          
          <ReviewsList key={refreshReviews} onShowForm={() => setShowReviewForm(true)} />
        </div>

        {/* Section 4: Farmer Spotlights - Featured Success Stories */}
        <div className="mb-20 p-8 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl shadow-lg border border-green-200">
          <h2 className="text-4xl font-bold text-center mb-4 text-green-700">Featured Farmer Spotlights</h2>
          <p className="text-center text-gray-600 mb-12">Meet the farmers transforming agriculture through innovation and determination</p>
          <FarmerSpotlights />
        </div>

        {/* Section 5: Modal for Form */}
        {showReviewForm && (
          <ReviewsForm 
            onSubmit={handleSubmitReview}
            onClose={() => setShowReviewForm(false)}
          />
        )}

      </div>

      {/* Success Story Modal */}
      {activeStory && (
        <SuccessStoryModal 
          story={activeStory} 
          onClose={() => setActiveStory(null)} 
        />
      )}
    </div>
  );
};

export default TestimonialsPage;
