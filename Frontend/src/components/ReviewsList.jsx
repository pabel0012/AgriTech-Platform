import React, { useState, useEffect } from 'react';
import { FiStar, FiLoader, FiX, FiChevronRight } from 'react-icons/fi';

const ReviewsList = ({ onShowForm }) => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [allReviews, setAllReviews] = useState([]);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      setLoading(true);
      const response = await fetch('http://localhost:8080/api/reviews?page=0&size=100');
      if (!response.ok) throw new Error('Failed to fetch reviews');
      
      const data = await response.json();
      setAllReviews(data.content || []);
      setReviews((data.content || []).slice(0, 3));
      setError('');
    } catch (err) {
      setError('Error loading reviews');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const renderStars = (rating) => {
    return Array.from({ length: 5 }).map((_, i) => (
      <FiStar
        key={i}
        size={14}
        className={i < rating ? 'fill-yellow-400 text-yellow-400' : 'text-gray-300'}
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

  if (loading) {
    return (
      <div className="flex justify-center items-center py-12">
        <FiLoader className="animate-spin text-green-600" size={32} />
      </div>
    );
  }

  if (error) {
    return (
      <div className="bg-red-50 border border-red-200 text-red-700 p-4 rounded-lg text-center">
        {error}
      </div>
    );
  }

  return (
    <div>
      {/* Reviews List */}
      <div className="space-y-4 mb-6">
        {reviews.length > 0 ? (
          reviews.map((review) => (
            <div key={review.id} className="bg-white rounded-lg shadow p-4 hover:shadow-md transition">
              <div className="flex justify-between items-start mb-2">
                <div>
                  <h4 className="font-bold text-gray-800">{review.reviewerName}</h4>
                  <p className="text-xs text-gray-500">{formatDate(review.createdAt)}</p>
                </div>
                <span className={`px-2 py-1 rounded text-xs font-semibold ${
                  review.reviewerType === 'expert' 
                    ? 'bg-purple-100 text-purple-700' 
                    : 'bg-green-100 text-green-700'
                }`}>
                  {review.reviewerType === 'expert' ? '👨‍🌾 Expert' : '🚜 Farmer'}
                </span>
              </div>
              <div className="flex gap-1 mb-2">
                {renderStars(review.rating)}
              </div>
              <p className="text-gray-700 text-sm line-clamp-2">{review.content}</p>
            </div>
          ))
        ) : (
          <div className="text-center py-8 text-gray-500">
            <p>No reviews yet. Be the first to share!</p>
          </div>
        )}
      </div>

      {/* Action Buttons */}
      <div className="flex gap-3">
        <button
          onClick={onShowForm}
          className="flex-1 bg-green-600 text-white py-2 rounded-lg font-semibold hover:bg-green-700 transition"
        >
          Share Your Experience
        </button>
        {allReviews.length > 3 && (
          <button
            onClick={() => setShowModal(true)}
            className="flex-1 bg-gray-200 text-gray-700 py-2 rounded-lg font-semibold hover:bg-gray-300 transition flex items-center justify-center gap-2"
          >
            View All Reviews <FiChevronRight size={18} />
          </button>
        )}
      </div>

      {/* Modal - All Reviews */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-3xl w-full h-[85vh] flex flex-col">
            {/* Header */}
            <div className="flex justify-between items-center p-6 border-b sticky top-0 bg-white">
              <h2 className="text-2xl font-bold text-green-800">All Reviews</h2>
              <button
                onClick={() => setShowModal(false)}
                className="text-gray-500 hover:text-gray-700 transition"
              >
                <FiX size={24} />
              </button>
            </div>

            {/* Scrollable Reviews */}
            <div className="overflow-y-auto flex-1 p-6 space-y-3">
              {allReviews.map((review) => (
                <div key={review.id} className="bg-gray-50 rounded-lg p-4 border border-gray-200 hover:border-green-300 transition">
                  <div className="flex justify-between items-start mb-2">
                    <div>
                      <h4 className="font-bold text-gray-800">{review.reviewerName}</h4>
                      <p className="text-xs text-gray-500">{formatDate(review.createdAt)}</p>
                    </div>
                    <span className={`px-2 py-1 rounded text-xs font-semibold whitespace-nowrap ml-2 ${
                      review.reviewerType === 'expert' 
                        ? 'bg-purple-100 text-purple-700' 
                        : 'bg-green-100 text-green-700'
                    }`}>
                      {review.reviewerType === 'expert' ? 'Expert' : 'Farmer'}
                    </span>
                  </div>
                  <div className="flex gap-1 mb-2">
                    {renderStars(review.rating)}
                  </div>
                  <p className="text-gray-700 text-sm">{review.content}</p>
                </div>
              ))}
            </div>

            {/* Footer */}
            <div className="p-4 border-t bg-gray-50">
              <button
                onClick={() => setShowModal(false)}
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

export default ReviewsList;
