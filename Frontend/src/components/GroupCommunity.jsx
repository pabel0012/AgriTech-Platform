import React from 'react';
import { Link } from 'react-router-dom';
import { FiUsers, FiMessageSquare, FiActivity } from 'react-icons/fi';

const GroupCommunity = () => {
  return (
    <div className="mb-20 p-8 bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl shadow-lg border-2 border-blue-200">
      <div className="flex items-center justify-between">
        <div className="flex-1">
          <h2 className="text-4xl font-bold mb-4 text-blue-800 flex items-center gap-3">
            <FiUsers className="text-purple-600" size={40} />
            Group Community Platform
          </h2>
          <p className="text-lg text-gray-700 mb-6 max-w-2xl">
            Connect with farmers and agricultural experts from around the world. Share your experiences, ask questions, 
            and learn from the community. Our vibrant community is where knowledge is shared and solutions are found.
          </p>
          
          <div className="flex gap-4 items-center mb-6">
            <div className="flex items-center gap-2 text-gray-600">
              <FiMessageSquare className="text-blue-600" />
              <span>Share Posts & Ideas</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <FiActivity className="text-green-600" />
              <span>Real-time Updates</span>
            </div>
            <div className="flex items-center gap-2 text-gray-600">
              <FiUsers className="text-purple-600" />
              <span>Threaded Discussions</span>
            </div>
          </div>

          <Link
            to="/community"
            className="inline-block px-8 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-bold rounded-lg hover:shadow-lg transform hover:scale-105 transition-all duration-300"
          >
            Join Our Community 🚀
          </Link>
        </div>

        <div className="hidden md:block ml-8">
          <div className="w-48 h-48 bg-white rounded-2xl shadow-lg p-6 border-4 border-blue-200">
            <div className="text-center">
              <div className="text-5xl font-bold text-blue-600 mb-2">500+</div>
              <p className="text-gray-600 font-semibold mb-4">Active Members</p>
              <div className="text-3xl">👨‍🌾👩‍🌾👨‍💼👩‍💼</div>
              <p className="text-sm text-gray-500 mt-3">Farmers & Experts</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default GroupCommunity;
