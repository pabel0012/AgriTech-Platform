import React, { useState, useEffect } from 'react';
import { FiStar, FiThumbsUp, FiX, FiLoader } from 'react-icons/fi';

const FarmerReviewsPage = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showModal, setShowModal] = useState(false);
  const [modalPage, setModalPage] = useState(0);
  const [modalTotal, setModalTotal] = useState(0);
  const [modalLoading, setModalLoading] = useState(false);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    reviewerName: '',
    reviewerEmail: '',
    reviewerType: 'farmer',
    content: '',
    rating: 5
  });
  const [submitLoading, setSubmitLoading] = useState(false);

  // Fetch first 3 reviews
  useEffect(() => {
    fetchReviews(0, 3);
  }, []);

  const fetchReviews = async (page, size) => {
    try {
      setLoading(true);
      const response = await fetch(`http://localhost:8080/api/reviews?page=${page}&size=${size}`);
      if (!response.ok) throw new Error('Failed to fetch reviews');
      
      const data = await response.json();
      setReviews(data.content || []);
      setModalTotal(data.totalPages || 0);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching reviews:', err);
      setLoading(false);
    }
  };

  const fetchModalReviews = async (page) => {
    try {
      setModalLoading(true);
      const response = await fetch(`http://localhost:8080/api/reviews?page=${page}&size=10`);
      if (!response.ok) throw new Error('Failed to fetch reviews');
      
      const data = await response.json();
      setReviews(data.content || []);
      setModalTotal(data.totalPages || 0);
      setModalLoading(false);
    } catch (err) {
      console.error('Error:', err);
      setModalLoading(false);
    }
  };

  const handleSubmitReview = async (e) => {
    e.preventDefault();
    
    if (!formData.reviewerName.trim() || !formData.content.trim()) {
      alert('Please fill in all fields');
      return;
    }

    setSubmitLoading(true);
    try {
      const response = await fetch('http://localhost:8080/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });

      if (!response.ok) throw new Error('Failed to submit review');

      alert('✅ Review submitted successfully!');
      setFormData({ reviewerName: '', reviewerEmail: '', reviewerType: 'farmer', content: '', rating: 5 });
      setShowForm(false);
      fetchReviews(0, 3);
    } catch (err) {
      alert('❌ Error: ' + err.message);
    } finally {
      setSubmitLoading(false);
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <FiStar
        key={i}
        className={`inline ${i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}`}
        size={16}
      />
    ));
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const diff = Date.now() - date;
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    
    if (days === 0) return 'Today';
    if (days === 1) return 'Yesterday';
    if (days < 7) return `${days}d ago`;
    if (days < 30) return `${Math.floor(days / 7)}w ago`;
    return date.toLocaleDateString();
  };

  // Review Card Component
  const ReviewCard = ({ review }) => (
    <div className="bg-white rounded-lg shadow p-5 hover:shadow-md transition">
      <div className="flex justify-between items-start mb-2">
        <div>
          <h3 className="font-bold text-gray-800">{review.reviewerName}</h3>
          <p className="text-xs text-gray-500">{formatDate(review.createdAt)}</p>
        </div>
        <span className={`px-2 py-1 rounded text-xs font-semibold ${
          review.reviewerType === 'expert' 
            ? 'bg-purple-100 text-purple-700' 
            : 'bg-green-100 text-green-700'
        }`}>
          {review.reviewerType === 'expert' ? 'Expert' : 'Farmer'}
        </span>
      </div>
      
      <div className="flex gap-1 mb-3">
        {renderStars(review.rating)}
      </div>
      
      <p className="text-gray-700 text-sm leading-relaxed mb-3">{review.content}</p>
      
      <div className="flex items-center gap-2 text-gray-600 text-sm">
        <button className="flex items-center gap-1 hover:text-green-600 transition">
          <FiThumbsUp size={14} /> Helpful
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-green-800 mb-3">Farmer Reviews & Feedback</h1>
          <p className="text-gray-600 text-lg">Real experiences from our farming community</p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-3 gap-4 mb-10">
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <p className="text-2xl font-bold text-green-600">{modalTotal * 10}</p>
            <p className="text-gray-600 text-sm">Total Reviews</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <div className="flex justify-center gap-1 mb-2">
              {renderStars(5)}
            </div>
            <p className="text-gray-600 text-sm">Avg Rating</p>
          </div>
          <div className="bg-white rounded-lg shadow p-6 text-center">
            <p className="text-2xl font-bold text-green-600">98%</p>
            <p className="text-gray-600 text-sm">Positive</p>
          </div>
        </div>

        {/* Share Your Experience Button/Form */}
        {!showForm && (
          <div className="text-center mb-10">
            <button
              onClick={() => setShowForm(true)}
              className="bg-green-600 hover:bg-green-700 text-white px-10 py-3 rounded-lg font-semibold transition transform hover:scale-105"
            >
              ✍️ Share Your Experience
            </button>
          </div>
        )}

        {/* Share Your Experience Form */}
        {showForm && (
          <div className="bg-white rounded-lg shadow-lg p-8 mb-10 border-l-4 border-green-600">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-green-800">Write Your Review</h2>
              <button onClick={() => setShowForm(false)} className="text-gray-500 hover:text-gray-700">
                <FiX size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmitReview} className="space-y-5">
              {/* Name */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Name *</label>
                <input
                  type="text"
                  value={formData.reviewerName}
                  onChange={(e) => setFormData({ ...formData, reviewerName: e.target.value })}
                  placeholder="Enter your name"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              {/* Email */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Email (Optional)</label>
                <input
                  type="email"
                  value={formData.reviewerEmail}
                  onChange={(e) => setFormData({ ...formData, reviewerEmail: e.target.value })}
                  placeholder="your@email.com"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              {/* Rating */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-3">Rating *</label>
                <div className="flex gap-3">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      type="button"
                      onClick={() => setFormData({ ...formData, rating: star })}
                      className="text-4xl transition transform hover:scale-110"
                    >
                      <FiStar
                        className={star <= formData.rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Review Text */}
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Your Review *</label>
                <textarea
                  value={formData.content}
                  onChange={(e) => setFormData({ ...formData, content: e.target.value })}
                  placeholder="Share your experience with our platform..."
                  rows="5"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                />
              </div>

              {/* Buttons */}
              <div className="flex gap-3 pt-4">
                <button
                  type="submit"
                  disabled={submitLoading}
                  className="flex-1 bg-green-600 hover:bg-green-700 disabled:bg-gray-400 text-white py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2"
                >
                  {submitLoading ? <FiLoader className="animate-spin" /> : '✓'} Submit Review
                </button>
                <button
                  type="button"
                  onClick={() => setShowForm(false)}
                  className="flex-1 bg-gray-300 hover:bg-gray-400 text-gray-700 py-3 rounded-lg font-semibold transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* Display 3 Reviews */}
        {loading ? (
          <div className="flex justify-center py-12">
            <FiLoader className="animate-spin text-green-600" size={32} />
          </div>
        ) : reviews.length > 0 ? (
          <>
            <div className="space-y-5 mb-10">
              {reviews.slice(0, 3).map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>

            {/* Show More Button */}
            <div className="text-center">
              <button
                onClick={() => {
                  setShowModal(true);
                  setModalPage(0);
                  fetchModalReviews(0);
                }}
                className="bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-lg font-semibold transition"
              >
                📖 Show More Reviews
              </button>
            </div>
          </>
        ) : (
          <div className="bg-white rounded-lg shadow p-12 text-center">
            <p className="text-gray-600 text-lg">No reviews yet. Be the first to share!</p>
          </div>
        )}
      </div>

      {/* Modal - All Reviews */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-lg shadow-2xl w-full max-w-2xl max-h-[90vh] flex flex-col">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center p-6 border-b">
              <h2 className="text-2xl font-bold text-green-800">All Reviews</h2>
              <button 
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700 transition"
              >
                <FiX size={28} />
              </button>
            </div>

            {/* Modal Body - Scrollable Reviews */}
            <div className="flex-1 overflow-y-auto p-6 space-y-4">
              {modalLoading ? (
                <div className="flex justify-center py-12">
                  <FiLoader className="animate-spin text-green-600" size={32} />
                </div>
              ) : reviews.length > 0 ? (
                reviews.map((review) => (
                  <ReviewCard key={review.id} review={review} />
                ))
              ) : (
                <p className="text-center text-gray-600">No reviews found</p>
              )}
            </div>

            {/* Modal Footer - Pagination */}
            <div className="border-t p-6 flex justify-between items-center">
              <button
                onClick={() => {
                  if (modalPage > 0) {
                    setModalPage(modalPage - 1);
                    fetchModalReviews(modalPage - 1);
                  }
                }}
                disabled={modalPage === 0}
                className="px-4 py-2 bg-gray-300 hover:bg-gray-400 disabled:bg-gray-200 disabled:text-gray-400 text-gray-700 rounded-lg transition"
              >
                ← Previous
              </button>
              
              <span className="text-sm font-semibold text-gray-700">
                Page {modalPage + 1} of {modalTotal}
              </span>

              <button
                onClick={() => {
                  if (modalPage < modalTotal - 1) {
                    setModalPage(modalPage + 1);
                    fetchModalReviews(modalPage + 1);
                  }
                }}
                disabled={modalPage >= modalTotal - 1}
                className="px-4 py-2 bg-green-600 hover:bg-green-700 disabled:bg-gray-200 disabled:text-gray-400 text-white rounded-lg transition"
              >
                Next →
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FarmerReviewsPage;
