import React, { useState } from 'react';
import { FiUsers, FiAward, FiMail } from 'react-icons/fi';
import ExpertConsultationForm from './ExpertConsultationForm';
import GroupCommunity from './GroupCommunity';

const AboutPage = () => {
  const teamMembers = [
    { name: 'Jane Doe', role: 'CEO & Founder', image: 'https://i.pravatar.cc/150?img=1' },
    { name: 'John Smith', role: 'Chief Technology Officer', image: 'https://i.pravatar.cc/150?img=2' },
    { name: 'Emily White', role: 'Head of Agriculture', image: 'https://i.pravatar.cc/150?img=3' },
    { name: 'Michael Green', role: 'Lead Developer', image: 'https://i.pravatar.cc/150?img=4' },
  ];

  const timeline = [
    { year: 2018, event: 'AgriTech was founded with a mission to empower farmers.' },
    { year: 2019, event: 'Launched our first product, a crop monitoring sensor.' },
    { year: 2020, event: 'Reached 10,000 active users across the country.' },
    { year: 2022, event: 'Secured Series A funding to expand our platform.' },
    { year: 2024, event: 'Introduced AI-powered analytics for precision farming.' },
  ];

  return (
    <div className="pt-24 pb-16 bg-white text-gray-800">
      <div className="container mx-auto px-6">
        {/* Section 1: Our Mission */}
        <div className="text-center mb-20">
          <h1 className="text-5xl font-extrabold text-green-800 mb-6">About AgriTech</h1>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            We are dedicated to building a sustainable future for agriculture by providing farmers with the tools and data they need to thrive.
          </p>
        </div>

        {/* Section 2: Our Team */}
        <div className="mb-20 p-8 bg-gray-50 rounded-2xl shadow-lg">
          <h2 className="text-4xl font-bold text-center mb-12 text-green-700">Meet Our Team</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-10">
            {teamMembers.map((member, index) => (
              <div key={index} className="text-center">
                <img src={member.image} alt={member.name} className="w-32 h-32 rounded-full mx-auto mb-4 shadow-md" />
                <h4 className="text-xl font-semibold">{member.name}</h4>
                <p className="text-gray-500">{member.role}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Section 3: Our History Timeline */}
        <div className="mb-20">
          <h2 className="text-4xl font-bold text-center mb-12 text-yellow-700">Our Journey</h2>
          <div className="relative max-w-2xl mx-auto">
            <div className="border-l-4 border-yellow-300 absolute h-full top-0 left-1/2 -ml-1"></div>
            {timeline.map((item, index) => (
              <div key={index} className={`mb-8 flex justify-between items-center w-full ${index % 2 === 0 ? 'flex-row-reverse' : ''}`}>
                <div className="w-5/12"></div>
                <div className="z-10 flex items-center justify-center w-12 h-12 bg-yellow-400 rounded-full shadow-lg">
                  <FiAward className="text-white" size={24} />
                </div>
                <div className="w-5/12 p-4 bg-white rounded-lg shadow-md">
                  <h4 className="font-bold text-lg mb-1">{item.year}</h4>
                  <p className="text-gray-600">{item.event}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Section 4: Our Values */}
        <div className="mb-20 text-center">
          <h2 className="text-4xl font-bold mb-12 text-red-700">Our Core Values</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="p-6">
              <h4 className="text-2xl font-bold mb-3">Innovation</h4>
              <p className="text-gray-600">We constantly innovate to bring the best technology to farmers.</p>
            </div>
            <div className="p-6">
              <h4 className="text-2xl font-bold mb-3">Sustainability</h4>
              <p className="text-gray-600">We are committed to practices that protect the environment.</p>
            </div>
            <div className="p-6">
              <h4 className="text-2xl font-bold mb-3">Customer Focus</h4>
              <p className="text-gray-600">Our customers' success is our top priority.</p>
            </div>
          </div>
        </div>

        {/* Section 5: Group Community */}
        <div className="mb-20">
          <GroupCommunity />
        </div>

        {/* Section 6: Expert Consultation */}
        <div className="mb-20">
          <ExpertConsultationForm />
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
