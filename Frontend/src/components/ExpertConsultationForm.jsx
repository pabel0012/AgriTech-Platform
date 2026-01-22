import React, { useState } from 'react';
import { FiSend, FiPhone, FiMail, FiMapPin, FiCalendar, FiCheck } from 'react-icons/fi';

const ExpertConsultationForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    farmSize: '',
    cropType: '',
    consultationType: 'disease-detection',
    issueDescription: '',
    preferredDate: '',
    preferredTime: '',
    agreeToTerms: false,
  });

  const [submitted, setSubmitted] = useState(false);

  const consultationTypes = [
    { id: 'disease-detection', label: 'Crop Disease Detection' },
    { id: 'soil-analysis', label: 'Soil Analysis & Testing' },
    { id: 'pest-management', label: 'Pest Management' },
    { id: 'irrigation', label: 'Irrigation Planning' },
    { id: 'fertilization', label: 'Fertilization Strategy' },
    { id: 'general', label: 'General Agricultural Advice' },
  ];

  const cropTypes = [
    'Rice',
    'Wheat',
    'Maize',
    'Vegetables',
    'Pulses',
    'Spices',
    'Tea',
    'Tobacco',
    'Cotton',
    'Other',
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // Email validation - REQUIRED
    if (!formData.email || formData.email.trim() === '') {
      alert('❌ Email is required! Please fill in your email address.');
      return;
    }

    // Email format validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(formData.email)) {
      alert('❌ Please enter a valid email address (e.g., farmer@example.com)');
      return;
    }

    if (!formData.agreeToTerms) {
      alert('Please agree to the terms and conditions');
      return;
    }

    // Create application object with unique ID and timestamp
    const applicationData = {
      id: Date.now(),
      ...formData,
      status: 'pending',
      submittedAt: new Date().toISOString(),
      reviewedAt: null,
    };

    // Save to localStorage with confirmation logging
    const existingApplications = JSON.parse(localStorage.getItem('consultation_applications') || '[]');
    existingApplications.push(applicationData);
    localStorage.setItem('consultation_applications', JSON.stringify(existingApplications));

    console.log('✅ Consultation Application Submitted with Email:', applicationData.email);
    console.log('📋 Full Application Data:', applicationData);
    setSubmitted(true);
    
    setTimeout(() => {
      setFormData({
        name: '',
        email: '',
        phone: '',
        farmSize: '',
        cropType: '',
        consultationType: 'disease-detection',
        issueDescription: '',
        preferredDate: '',
        preferredTime: '',
        agreeToTerms: false,
      });
      setSubmitted(false);
    }, 3000);
  };

  if (submitted) {
    return (
      <div className="p-8 bg-gradient-to-r from-green-50 to-blue-50 rounded-2xl shadow-lg">
        <div className="text-center">
          <div className="inline-flex items-center justify-center w-16 h-16 bg-green-500 rounded-full mb-4">
            <FiCheck className="text-white" size={32} />
          </div>
          <h3 className="text-3xl font-bold text-green-700 mb-2">Application Submitted!</h3>
          <p className="text-gray-600 mb-2">Thank you for your application</p>
          <p className="text-sm text-gray-500">Our expert consultants will contact you within 24-48 hours at the provided contact information.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full bg-gradient-to-b from-blue-50 to-white rounded-2xl shadow-2xl overflow-hidden">
      {/* Header */}
      <div className="bg-gradient-to-r from-green-700 to-blue-700 p-8 text-white">
        <h2 className="text-4xl font-bold mb-2">Expert Agricultural Consultation</h2>
        <p className="text-blue-100">Book a consultation with our certified agricultural experts</p>
      </div>

      {/* Form Content */}
      <div className="p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Personal Information */}
          <div className="bg-gray-50 p-6 rounded-xl">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="w-8 h-8 bg-green-500 text-white rounded-full flex items-center justify-center mr-3">1</span>
              Personal Information
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="text"
                name="name"
                placeholder="Full Name *"
                value={formData.name}
                onChange={handleChange}
                required
                className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <input
                type="email"
                name="email"
                placeholder="Email Address *"
                value={formData.email}
                onChange={handleChange}
                required
                className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <input
                type="tel"
                name="phone"
                placeholder="Phone Number *"
                value={formData.phone}
                onChange={handleChange}
                required
                className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <input
                type="text"
                name="farmSize"
                placeholder="Farm Size (acres/hectares)"
                value={formData.farmSize}
                onChange={handleChange}
                className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Farm Details */}
          <div className="bg-gray-50 p-6 rounded-xl">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center mr-3">2</span>
              Farm Details
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Crop Type *</label>
                <select
                  name="cropType"
                  value={formData.cropType}
                  onChange={handleChange}
                  required
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select Crop Type</option>
                  {cropTypes.map(crop => (
                    <option key={crop} value={crop}>{crop}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">Consultation Type *</label>
                <select
                  name="consultationType"
                  value={formData.consultationType}
                  onChange={handleChange}
                  className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  {consultationTypes.map(type => (
                    <option key={type.id} value={type.id}>{type.label}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Issue Details */}
          <div className="bg-gray-50 p-6 rounded-xl">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <span className="w-8 h-8 bg-yellow-500 text-white rounded-full flex items-center justify-center mr-3">3</span>
              Issue Description
            </h3>
            <textarea
              name="issueDescription"
              placeholder="Describe your issue or concern in detail... (minimum 20 characters) *"
              value={formData.issueDescription}
              onChange={handleChange}
              required
              minLength="20"
              rows="4"
              className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent resize-none"
            />
            <p className="text-xs text-gray-500 mt-2">
              {formData.issueDescription.length}/500 characters
            </p>
          </div>

          {/* Consultation Schedule */}
          <div className="bg-gray-50 p-6 rounded-xl">
            <h3 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <FiCalendar className="mr-2 text-purple-500" />
              Preferred Consultation Date & Time
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <input
                type="date"
                name="preferredDate"
                value={formData.preferredDate}
                onChange={handleChange}
                className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
              <input
                type="time"
                name="preferredTime"
                value={formData.preferredTime}
                onChange={handleChange}
                className="p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
              />
            </div>
            <p className="text-sm text-gray-600 mt-2">Our team operates Monday-Friday, 9 AM - 5 PM</p>
          </div>

          {/* Terms & Conditions */}
          <div className="bg-blue-50 p-4 rounded-xl border border-blue-200">
            <label className="flex items-start cursor-pointer">
              <input
                type="checkbox"
                name="agreeToTerms"
                checked={formData.agreeToTerms}
                onChange={handleChange}
                className="w-5 h-5 text-green-600 rounded focus:ring-2 focus:ring-green-500 mt-1 mr-3 cursor-pointer"
              />
              <span className="text-sm text-gray-700">
                I agree that my consultation data will be used to provide personalized expert advice and follow-up support.
              </span>
            </label>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-4 px-6 bg-gradient-to-r from-green-600 to-blue-600 text-white font-bold rounded-lg hover:from-green-700 hover:to-blue-700 transition-all transform hover:scale-105 flex items-center justify-center shadow-lg"
          >
            <FiSend className="mr-2" size={20} />
            Submit Consultation Request
          </button>
        </form>

        {/* Contact Information Footer */}
        <div className="mt-8 pt-6 border-t border-gray-300">
          <p className="text-sm text-gray-600 text-center mb-4">Need immediate assistance?</p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            <div className="flex flex-col items-center">
              <FiPhone className="text-green-600 mb-2" size={24} />
              <p className="text-sm font-semibold">Call Us</p>
              <p className="text-xs text-gray-600">+880-1234-567890</p>
            </div>
            <div className="flex flex-col items-center">
              <FiMail className="text-blue-600 mb-2" size={24} />
              <p className="text-sm font-semibold">Email</p>
              <p className="text-xs text-gray-600">experts@aop.com</p>
            </div>
            <div className="flex flex-col items-center">
              <FiMapPin className="text-red-600 mb-2" size={24} />
              <p className="text-sm font-semibold">Visit</p>
              <p className="text-xs text-gray-600">Dhaka, Bangladesh</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ExpertConsultationForm;
