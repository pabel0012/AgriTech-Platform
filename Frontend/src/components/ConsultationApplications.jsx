import React, { useState, useEffect } from 'react';
import { FiCheckCircle, FiXCircle, FiClock, FiMessageSquare, FiUser, FiMail, FiPhone, FiMapPin, FiCalendar } from 'react-icons/fi';
import { useAuth } from '../context/AuthContext';

const ConsultationApplications = () => {
  const { user } = useAuth();
  const [applications, setApplications] = useState(() => {
    const saved = localStorage.getItem('consultation_applications');
    return saved ? JSON.parse(saved) : [];
  });

  const [filterStatus, setFilterStatus] = useState('all');
  const [selectedApp, setSelectedApp] = useState(null);
  const [approvalModal, setApprovalModal] = useState(null);
  const [appointmentTime, setAppointmentTime] = useState('');

  // Load applications from localStorage on component mount and when storage changes
  useEffect(() => {
    const loadApplications = () => {
      const saved = localStorage.getItem('consultation_applications');
      if (saved) {
        const apps = JSON.parse(saved);
        console.log('📋 Loaded applications from localStorage:', apps);
        setApplications(apps);
      } else {
        console.log('📋 No applications found in localStorage');
        setApplications([]);
      }
    };

    loadApplications();

    // Listen for changes from other tabs/windows
    window.addEventListener('storage', loadApplications);
    return () => window.removeEventListener('storage', loadApplications);
  }, []);

  const handleApprove = (id) => {
    setApprovalModal(id);
  };

  const formatDateTime = (dateTimeString) => {
    if (!dateTimeString) return '';
    // Convert from "2026-01-25T10:00" to "25 Jan 2026 at 10:00 AM"
    const date = new Date(dateTimeString);
    return date.toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  };

  const completeApproval = (id) => {
    if (!appointmentTime) {
      alert('Please select appointment time');
      return;
    }

    // Format the appointment time for display
    const formattedTime = formatDateTime(appointmentTime);

    const updatedApplications = applications.map(app =>
      app.id === id
        ? { 
            ...app, 
            status: 'approved', 
            reviewedAt: new Date().toLocaleString(),
            appointmentTime: appointmentTime,
            formattedAppointmentTime: formattedTime
          }
        : app
    );

    // Find the app to get email
    const app = updatedApplications.find(a => a.id === id);

    // Validate that the farmer email is present and valid
    if (!app.email || app.email.trim() === '') {
      alert('❌ Error: Farmer email is missing. Cannot send notification.');
      console.error('❌ Approval failed - no email for farmer');
      return;
    }

    console.log(`✅ Approving consultation for farmer: ${app.email}`);

    // Send notification to farmer with formatted time
    const notification = {
      id: Date.now(),
      farmerId: app.email,  // CRITICAL: This must match logged-in farmer's email
      type: 'consultation_approved',
      message: `✅ Your consultation has been APPROVED! Please come on ${formattedTime}`,
      applicationId: id,
      read: false,
      createdAt: new Date().toISOString(),
      appointmentTime: formattedTime
    };

    console.log(`📧 Creating notification for farmerId: "${notification.farmerId}"`);

    const existingNotifications = JSON.parse(localStorage.getItem('farmer_notifications') || '[]');
    existingNotifications.push(notification);
    localStorage.setItem('farmer_notifications', JSON.stringify(existingNotifications));

    console.log(`📧 Notification saved. Total notifications: ${existingNotifications.length}`);

    // Update applications
    setApplications(updatedApplications);
    localStorage.setItem('consultation_applications', JSON.stringify(updatedApplications));

    setApprovalModal(null);
    setAppointmentTime('');
  };

  const handleReject = (id) => {
    const updatedApplications = applications.map(app =>
      app.id === id
        ? { ...app, status: 'rejected', reviewedAt: new Date().toLocaleString() }
        : app
    );

    // Find the app to get email
    const app = updatedApplications.find(a => a.id === id);

    // Validate that the farmer email is present and valid
    if (!app.email || app.email.trim() === '') {
      alert('❌ Error: Farmer email is missing. Cannot send rejection notification.');
      console.error('❌ Rejection failed - no email for farmer');
      return;
    }

    console.log(`❌ Rejecting consultation for farmer: ${app.email}`);

    // Send rejection notification to farmer
    const notification = {
      id: Date.now(),
      farmerId: app.email,  // CRITICAL: This must match logged-in farmer's email
      type: 'consultation_rejected',
      message: `❌ Your consultation request has been REJECTED. Please contact support or submit a new request.`,
      applicationId: id,
      read: false,
      createdAt: new Date().toISOString()
    };

    console.log(`📧 Creating rejection notification for farmerId: "${notification.farmerId}"`);

    const existingNotifications = JSON.parse(localStorage.getItem('farmer_notifications') || '[]');
    existingNotifications.push(notification);
    localStorage.setItem('farmer_notifications', JSON.stringify(existingNotifications));

    console.log(`📧 Rejection notification saved. Total notifications: ${existingNotifications.length}`);

    // Update applications
    setApplications(updatedApplications);
    localStorage.setItem('consultation_applications', JSON.stringify(updatedApplications));
  };

  const filteredApplications = applications.filter(app => {
    if (filterStatus === 'all') return true;
    return app.status === filterStatus;
  });

  const getStatusColor = (status) => {
    switch(status) {
      case 'pending': return 'bg-yellow-100 border-yellow-300 text-yellow-800';
      case 'approved': return 'bg-green-100 border-green-300 text-green-800';
      case 'rejected': return 'bg-red-100 border-red-300 text-red-800';
      default: return 'bg-gray-100 border-gray-300 text-gray-800';
    }
  };

  const getStatusIcon = (status) => {
    switch(status) {
      case 'pending': return <FiClock className="mr-2 inline" />;
      case 'approved': return <FiCheckCircle className="mr-2 inline text-green-600" />;
      case 'rejected': return <FiXCircle className="mr-2 inline text-red-600" />;
      default: return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container mx-auto px-4 py-8">
        {/* Header */}
        <div className="mb-8 flex justify-between items-center">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Consultation Applications</h1>
            <p className="text-gray-600">Review and manage farmer consultation requests</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={() => {
                const saved = localStorage.getItem('consultation_applications');
                setApplications(saved ? JSON.parse(saved) : []);
                console.log('Reloaded:', saved ? JSON.parse(saved) : []);
              }}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors"
            >
              ↻ Refresh
            </button>
            {/* Dev Test Data Button */}
            {applications.length === 0 && (
              <button
                onClick={() => {
                  const farmerEmail = user?.email || 'test@example.com';
                  const testData = [
                    {
                      id: 1001,
                      name: 'রফিকুল ইসলাম',
                      email: farmerEmail,
                      phone: '01712345678',
                      farmSize: '5 acres',
                      cropType: 'Rice',
                      consultationType: 'disease-detection',
                      issueDescription: 'আমার ধানের ফসলে পাতায় বাদামি দাগ দেখা যাচ্ছে। এটি কীভাবে চিকিৎসা করব?',
                      preferredDate: '2026-01-25',
                      preferredTime: '10:00',
                      agreeToTerms: true,
                      status: 'pending',
                      submittedAt: new Date().toISOString(),
                      reviewedAt: null,
                    },
                    {
                      id: 1002,
                      name: 'ফারিয়া খান',
                      email: farmerEmail,
                      phone: '01898765432',
                      farmSize: '3 acres',
                      cropType: 'Vegetables',
                      consultationType: 'pest-management',
                      issueDescription: 'সবজি বাগানে পোকার উপদ্রব খুব বেশি। প্রাকৃতিক সমাধান জানতে চাই।',
                      preferredDate: '2026-01-26',
                      preferredTime: '14:00',
                      agreeToTerms: true,
                      status: 'pending',
                      submittedAt: new Date(Date.now() - 86400000).toISOString(),
                      reviewedAt: null,
                    },
                  ];
                  localStorage.setItem('consultation_applications', JSON.stringify(testData));
                  setApplications(testData);
                  console.log('✅ Test data created for farmer:', farmerEmail);
                  alert('✅ Test data added with YOUR email! Now approve to send notification to yourself.');
                }}
                className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-semibold transition-colors text-sm"
              >
                + Test Data
              </button>
            )}
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-yellow-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Pending</p>
                <p className="text-3xl font-bold text-yellow-600">
                  {applications.filter(a => a.status === 'pending').length}
                </p>
              </div>
              <FiClock className="text-yellow-500" size={40} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Approved</p>
                <p className="text-3xl font-bold text-green-600">
                  {applications.filter(a => a.status === 'approved').length}
                </p>
              </div>
              <FiCheckCircle className="text-green-500" size={40} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Rejected</p>
                <p className="text-3xl font-bold text-red-600">
                  {applications.filter(a => a.status === 'rejected').length}
                </p>
              </div>
              <FiXCircle className="text-red-500" size={40} />
            </div>
          </div>

          <div className="bg-white p-6 rounded-lg shadow-md border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-600 text-sm font-semibold">Total</p>
                <p className="text-3xl font-bold text-blue-600">
                  {applications.length}
                </p>
              </div>
              <FiMessageSquare className="text-blue-500" size={40} />
            </div>
          </div>
        </div>

        {/* Filter Buttons */}
        <div className="flex gap-2 mb-6 flex-wrap">
          {['all', 'pending', 'approved', 'rejected'].map(status => (
            <button
              key={status}
              onClick={() => setFilterStatus(status)}
              className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                filterStatus === status
                  ? 'bg-green-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 border border-gray-300 hover:bg-gray-50'
              }`}
            >
              {status.charAt(0).toUpperCase() + status.slice(1)}
            </button>
          ))}
        </div>

        {/* Applications List */}
        <div className="space-y-4">
          {filteredApplications.length === 0 ? (
            <div className="bg-white p-12 rounded-lg shadow-md text-center">
              <FiMessageSquare className="mx-auto text-gray-400 mb-4" size={48} />
              <p className="text-gray-600 text-lg">No applications found</p>
            </div>
          ) : (
            filteredApplications.map(app => (
              <div
                key={app.id}
                className="bg-white rounded-lg shadow-md overflow-hidden border-l-4 border-green-500 hover:shadow-lg transition-shadow cursor-pointer"
                onClick={() => setSelectedApp(selectedApp?.id === app.id ? null : app)}
              >
                {/* Application Header */}
                <div className="p-6 bg-gradient-to-r from-green-50 to-blue-50">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2">
                        <h3 className="text-xl font-bold text-gray-800">{app.name}</h3>
                        <span className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-semibold border ${getStatusColor(app.status)}`}>
                          {getStatusIcon(app.status)}
                          {app.status.charAt(0).toUpperCase() + app.status.slice(1)}
                        </span>
                      </div>
                      <p className="text-gray-600 text-sm flex items-center">
                        <FiUser className="mr-2" />
                        Crop: <span className="font-semibold ml-2">{app.cropType}</span>
                      </p>
                    </div>
                    <p className="text-xs text-gray-500 text-right">
                      Submitted: {new Date(app.submittedAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>

                {/* Expanded Details */}
                {selectedApp?.id === app.id && (
                  <div className="border-t border-gray-200 p-6 bg-white">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-6">
                      {/* Contact Information */}
                      <div>
                        <h4 className="text-lg font-bold text-gray-800 mb-4">Contact Information</h4>
                        <div className="space-y-3">
                          <p className="flex items-center text-gray-700">
                            <FiUser className="mr-3 text-green-600" />
                            {app.name}
                          </p>
                          <p className="flex items-center text-gray-700">
                            <FiMail className="mr-3 text-green-600" />
                            {app.email}
                          </p>
                          <p className="flex items-center text-gray-700">
                            <FiPhone className="mr-3 text-green-600" />
                            {app.phone}
                          </p>
                          {app.farmSize && (
                            <p className="flex items-center text-gray-700">
                              <FiMapPin className="mr-3 text-green-600" />
                              Farm Size: {app.farmSize}
                            </p>
                          )}
                        </div>
                      </div>

                      {/* Farm & Consultation Details */}
                      <div>
                        <h4 className="text-lg font-bold text-gray-800 mb-4">Consultation Details</h4>
                        <div className="space-y-3">
                          <p className="text-gray-700">
                            <span className="font-semibold">Consultation Type:</span> {app.consultationType}
                          </p>
                          <p className="text-gray-700">
                            <span className="font-semibold">Preferred Date:</span> {app.preferredDate || 'Not specified'}
                          </p>
                          <p className="text-gray-700">
                            <span className="font-semibold">Preferred Time:</span> {app.preferredTime || 'Not specified'}
                          </p>
                          {app.reviewedAt && (
                            <p className="text-gray-700">
                              <span className="font-semibold">Reviewed At:</span> {app.reviewedAt}
                            </p>
                          )}
                          {app.appointmentTime && app.status === 'approved' && (
                            <p className="text-gray-700 bg-green-50 p-3 rounded-lg border-l-4 border-green-500">
                              <span className="font-semibold text-green-700">✅ Appointment Time:</span>
                              <span className="text-green-700 ml-2">{app.formattedAppointmentTime || formatDateTime(app.appointmentTime)}</span>
                            </p>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Issue Description */}
                    <div className="mb-6">
                      <h4 className="text-lg font-bold text-gray-800 mb-3">Issue Description</h4>
                      <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
                        <p className="text-gray-700 whitespace-pre-wrap">{app.issueDescription}</p>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    {app.status === 'pending' && (
                      <div className="flex gap-4 justify-end">
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleReject(app.id);
                          }}
                          className="flex items-center px-6 py-3 bg-red-500 text-white font-semibold rounded-lg hover:bg-red-600 transition-colors"
                        >
                          <FiXCircle className="mr-2" />
                          Reject
                        </button>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleApprove(app.id);
                          }}
                          className="flex items-center px-6 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
                        >
                          <FiCheckCircle className="mr-2" />
                          Approve
                        </button>
                      </div>
                    )}

                    {app.status !== 'pending' && (
                      <div className="text-right text-gray-600 text-sm">
                        Status: <span className="font-semibold">{app.status.toUpperCase()}</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Approval Modal */}
      {approvalModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-2xl max-w-md w-full p-8">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">Set Appointment Time</h2>
            <p className="text-gray-600 mb-6">Please set the appointment time for the consultation.</p>
            
            <div className="mb-6">
              <label className="block text-sm font-semibold text-gray-700 mb-2">Appointment Date & Time</label>
              <input
                type="datetime-local"
                value={appointmentTime}
                onChange={(e) => setAppointmentTime(e.target.value)}
                className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-transparent"
              />
              <p className="text-xs text-gray-500 mt-2">Format: YYYY-MM-DD HH:MM</p>
            </div>

            <div className="flex gap-4">
              <button
                onClick={() => {
                  setApprovalModal(null);
                  setAppointmentTime('');
                }}
                className="flex-1 px-4 py-3 bg-gray-300 text-gray-800 font-semibold rounded-lg hover:bg-gray-400 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={() => completeApproval(approvalModal)}
                className="flex-1 px-4 py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition-colors"
              >
                Complete Approval
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ConsultationApplications;