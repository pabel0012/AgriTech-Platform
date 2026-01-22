import React from 'react';
import { FiArrowLeft } from 'react-icons/fi';
import { Link } from 'react-router-dom';
import ConsultationApplications from './ConsultationApplications';

const ExpertDashboard = () => {
  return (
    <div className="pt-24 min-h-screen bg-gray-50">
      {/* Back Button */}
      <div className="container mx-auto px-4 py-4">
        <Link to="/" className="inline-flex items-center text-green-600 hover:text-green-700 font-semibold">
          <FiArrowLeft className="mr-2" />
          Back to Home
        </Link>
      </div>

      {/* Main Content */}
      <ConsultationApplications />
    </div>
  );
};

export default ExpertDashboard;
