import React, { useState, useEffect } from 'react';
import { FiCheck, FiX, FiMail, FiPhone, FiUser, FiBriefcase, FiCalendar, FiMessageSquare, FiRefreshCw } from 'react-icons/fi';
import { useJobApplications } from '../context/JobApplicationsContext';

const AdminPanel = () => {
  // Use global context instead of local state
  const { applications, updateApplication, clearAllApplications } = useJobApplications();
  const [filteredApplications, setFilteredApplications] = useState([]);
  const [statusFilter, setStatusFilter] = useState("pending");
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showRejectModal, setShowRejectModal] = useState(false);
  const [rejectReason, setRejectReason] = useState("");
  const [notificationMessage, setNotificationMessage] = useState("");
  const [showNotification, setShowNotification] = useState(false);

  console.log('📋 AdminPanel render - applications from context:', applications.length);
  console.log('📋 Current statusFilter:', statusFilter);

  // Log when component mounts
  useEffect(() => {
    console.log('📋 AdminPanel mounted');
  }, []);

  // Log when context applications change
  useEffect(() => {
    console.log('📋 Applications changed in context:', applications.length);
  }, [applications]);

  // Filter applications by status
  useEffect(() => {
    const filtered = applications.filter(app => app.status === statusFilter);
    setFilteredApplications(filtered);
    console.log(`📋 Filtered ${statusFilter} applications:`, filtered.length, 'from total:', applications.length);
  }, [applications, statusFilter]);

  // Calculate counts for each status
  const getStatusCount = (status) => {
    return applications.filter(app => app.status === status).length;
  };

  // Handle refresh button click
  const handleRefresh = () => {
    console.log('📋 Manual refresh triggered');
  };

  // Update application using context
  const updateApplicationInStorage = (updatedApp) => {
    updateApplication(updatedApp.id, updatedApp);
    console.log('📋 AdminPanel: Updated application via context');
  };

  const handleApprove = (application) => {
    const approvalMessage = `Dear ${application.fullName}, Congratulations! Your application for ${application.jobTitle} has been APPROVED. Please check your email for next steps. Thank you!`;
    
    const updatedApp = {
      ...application,
      status: "approved",
      approvalDate: new Date().toLocaleDateString()
    };
    
    updateApplicationInStorage(updatedApp);

    // Simulate SMS sending
    console.log(`📱 SMS SENT to ${application.phone}:`);
    console.log(approvalMessage);

    setNotificationMessage(approvalMessage);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 4000);
    setShowDetailModal(false);
  };

  const handleReject = () => {
    if (!rejectReason.trim()) {
      alert("Please provide a reason for rejection");
      return;
    }

    const rejectionMessage = `Dear ${selectedApplication.fullName}, Thank you for your interest in ${selectedApplication.jobTitle}. Unfortunately, we are moving forward with other candidates at this time. ${rejectReason}. Best regards, HR Team`;
    
    const updatedApp = {
      ...selectedApplication,
      status: "rejected",
      rejectionReason: rejectReason,
      rejectionDate: new Date().toLocaleDateString()
    };
    
    updateApplicationInStorage(updatedApp);

    // Simulate SMS sending
    console.log(`📱 SMS SENT to ${selectedApplication.phone}:`);
    console.log(rejectionMessage);

    setNotificationMessage(rejectionMessage);
    setShowNotification(true);
    setTimeout(() => setShowNotification(false), 4000);
    setShowRejectModal(false);
    setShowDetailModal(false);
    setRejectReason("");
  };

  const sendNotification = (application, type) => {
    let message = "";
    if (type === "approved") {
      message = `✅ APPROVED: Your application for ${application.jobTitle} has been approved! Check your email for details.`;
    } else if (type === "rejected") {
      message = `❌ REJECTED: Unfortunately, your application for ${application.jobTitle} was not selected. Thank you for applying!`;
    }

    // Simulated SMS notification
    console.log(`📱 SMS Notification to ${application.phone}: ${message}`);
    
    return message;
  };

  const openApplicationDetail = (application) => {
    setSelectedApplication(application);
    setShowDetailModal(true);
  };

  const closeDetailModal = () => {
    setShowDetailModal(false);
    setSelectedApplication(null);
    setShowRejectModal(false);
    setRejectReason("");
  };

  const getStatusBadgeColor = (status) => {
    switch (status) {
      case "pending":
        return "bg-yellow-100 text-yellow-800";
      case "approved":
        return "bg-green-100 text-green-800";
      case "rejected":
        return "bg-red-100 text-red-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };

  // Add a test application for debugging
  const addTestApplication = () => {
    const testApp = {
      id: Date.now(),
      fullName: "Test Applicant",
      email: "test@example.com",
      phone: "+880 1234567890",
      jobTitle: "Software Engineer",
      jobDepartment: "Engineering",
      jobLocation: "Remote",
      experience: "3-5 years",
      resume: "This is a test resume content...",
      coverLetter: "I am very interested in this position...",
      status: "pending",
      applicationDate: new Date().toLocaleDateString(),
      appliedAt: new Date().toLocaleString()
    };
    
    addApplication(testApp);
    console.log('📋 AdminPanel: Test application added via context');
    alert('Test application added! Check the Pending tab.');
  };

  // Handle clear all - use context function
  const handleClearAll = () => {
    if (confirm('Are you sure you want to clear ALL applications?')) {
      clearAllApplications();
      console.log('📋 AdminPanel: All applications cleared!');
      alert('All applications cleared!');
    }
  };

  return (
    <div className="pt-24 pb-16 bg-gray-50 text-gray-800 min-h-screen">
      <div className="container mx-auto px-6">
        {/* Header */}
        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-800 mb-2">Job Applications</h1>
            <p className="text-gray-600">Manage and review incoming job applications ({applications.length} total)</p>
          </div>
          <div className="flex gap-2">
            <button
              onClick={handleClearAll}
              className="px-4 py-2 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors flex items-center gap-2"
            >
              Clear All
            </button>
            <button
              onClick={addTestApplication}
              className="px-4 py-2 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors flex items-center gap-2"
            >
              + Add Test
            </button>
            <button
              onClick={handleRefresh}
              className="px-4 py-2 bg-blue-600 text-white font-bold rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
            >
              <FiRefreshCw size={18} />
              Refresh
            </button>
          </div>
        </div>

        {/* Status Filters */}
        <div className="flex gap-4 mb-8 flex-wrap">
          {["pending", "approved", "rejected"].map(status => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-6 py-3 rounded-lg font-bold transition-all capitalize ${
                statusFilter === status
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-white text-gray-700 border-2 border-gray-200 hover:border-blue-600'
              }`}
            >
              {status} ({getStatusCount(status)})
            </button>
          ))}
        </div>

        {/* Notification Toast */}
        {showNotification && (
          <div className="fixed top-6 right-6 bg-green-500 text-white p-6 rounded-lg shadow-2xl animate-pulse z-40 max-w-md">
            <div className="flex items-start gap-3">
              <div className="text-2xl">📱</div>
              <div>
                <p className="font-bold text-lg mb-2">✅ SMS Notification Sent!</p>
                <p className="text-sm">{notificationMessage}</p>
              </div>
            </div>
          </div>
        )}

        {/* Applications Grid */}
        {filteredApplications.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg shadow-md">
            <FiBriefcase className="mx-auto text-gray-400 mb-4" size={64} />
            <p className="text-xl text-gray-600 mb-2">No {statusFilter} applications</p>
            <p className="text-gray-500 mb-4">Total applications in database: {applications.length}</p>
            <p className="text-sm text-gray-400">
              Submit an application from the About page → "Join Our Team" section, <br/>
              or click "Add Test" button above to add a test application.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredApplications.map(app => (
              <div key={app.id} className="bg-white rounded-lg shadow-md hover:shadow-lg transition-all overflow-hidden">
                {/* Card Header */}
                <div className="p-4 bg-gradient-to-r from-blue-600 to-blue-500 text-white">
                  <div className="flex justify-between items-start mb-2">
                    <h3 className="text-lg font-bold">{app.fullName}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-bold capitalize ${getStatusBadgeColor(app.status)}`}>
                      {app.status}
                    </span>
                  </div>
                  <p className="text-blue-100 text-sm">{app.jobTitle}</p>
                </div>

                {/* Card Body */}
                <div className="p-4 space-y-3">
                  <div className="flex items-center gap-2 text-gray-700">
                    <FiMail size={18} className="text-blue-600" />
                    <span className="text-sm truncate">{app.email}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <FiPhone size={18} className="text-blue-600" />
                    <span className="text-sm font-semibold">{app.phone}</span>
                  </div>
                  <div className="flex items-center gap-2 text-gray-700">
                    <FiBriefcase size={18} className="text-blue-600" />
                    <span className="text-sm">{app.experience} experience</span>
                  </div>

                  {/* Date Info */}
                  <div className="pt-2 border-t">
                    <div className="flex items-center gap-2 text-gray-600 text-xs">
                      <FiCalendar size={14} />
                      <span>Applied: {app.applicationDate || new Date().toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                {/* Card Footer */}
                {app.status === "pending" ? (
                  <div className="p-4 bg-gray-50 border-t flex gap-2">
                    <button
                      onClick={() => openApplicationDetail(app)}
                      className="flex-1 py-2 px-3 bg-blue-500 text-white text-sm font-bold rounded hover:bg-blue-600 transition-colors"
                    >
                      View Details
                    </button>
                  </div>
                ) : app.status === "approved" ? (
                  <div className="p-4 bg-green-50 border-t">
                    <p className="text-sm text-green-800">
                      <span className="font-bold">✅ Approved</span>
                      {app.approvalDate && <span> on {app.approvalDate}</span>}
                    </p>
                  </div>
                ) : (
                  <div className="p-4 bg-red-50 border-t">
                    <p className="text-sm text-red-800">
                      <span className="font-bold">❌ Rejected</span>
                      {app.rejectionDate && <span> on {app.rejectionDate}</span>}
                    </p>
                    {app.rejectionReason && (
                      <p className="text-xs text-red-700 mt-2 italic">Reason: {app.rejectionReason}</p>
                    )}
                  </div>
                )}
              </div>
            ))}
          </div>
        )}

        {/* Application Detail Modal */}
        {showDetailModal && selectedApplication && !showRejectModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
              {/* Modal Header */}
              <div className="p-6 border-b bg-gradient-to-r from-blue-600 to-blue-500 text-white sticky top-0">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-2xl font-bold">{selectedApplication.fullName}</h2>
                    <p className="text-blue-100">{selectedApplication.jobTitle}</p>
                  </div>
                  <button
                    onClick={closeDetailModal}
                    className="p-2 hover:bg-white/20 rounded-full transition-colors"
                  >
                    <FiX size={24} />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-6">
                {/* Applicant Info */}
                <div className="bg-gray-50 p-4 rounded-lg">
                  <h3 className="font-bold text-lg mb-4">Applicant Information</h3>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <p className="text-gray-600 text-sm">Full Name</p>
                      <p className="font-semibold">{selectedApplication.fullName}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Email</p>
                      <p className="font-semibold text-blue-600">{selectedApplication.email}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Phone Number</p>
                      <p className="font-semibold text-green-600">{selectedApplication.phone}</p>
                    </div>
                    <div>
                      <p className="text-gray-600 text-sm">Experience</p>
                      <p className="font-semibold">{selectedApplication.experience}</p>
                    </div>
                  </div>
                </div>

                {/* Resume */}
                <div>
                  <h3 className="font-bold text-lg mb-2">Resume/CV</h3>
                  <div className="p-4 bg-gray-50 rounded-lg max-h-48 overflow-y-auto">
                    <p className="text-gray-700 whitespace-pre-wrap text-sm">{selectedApplication.resume}</p>
                  </div>
                </div>

                {/* Cover Letter */}
                {selectedApplication.coverLetter && (
                  <div>
                    <h3 className="font-bold text-lg mb-2">Cover Letter</h3>
                    <div className="p-4 bg-gray-50 rounded-lg max-h-32 overflow-y-auto">
                      <p className="text-gray-700 whitespace-pre-wrap text-sm">{selectedApplication.coverLetter}</p>
                    </div>
                  </div>
                )}

                {/* SMS Notification Preview */}
                {selectedApplication.status === "pending" && (
                  <div className="p-4 bg-blue-50 border-2 border-blue-300 rounded-lg">
                    <p className="text-sm font-bold text-blue-900 mb-3">📱 SMS Notification Preview:</p>
                    <div className="space-y-4">
                      <div className="p-3 bg-white rounded border border-blue-200">
                        <p className="text-xs text-blue-600 font-semibold mb-1">If APPROVED:</p>
                        <p className="text-sm text-gray-800">
                          "Dear {selectedApplication.fullName}, Congratulations! Your application for {selectedApplication.jobTitle} has been APPROVED. Please check your email for next steps. Thank you!"
                        </p>
                        <p className="text-xs text-green-600 mt-2 font-semibold">📲 To: {selectedApplication.phone}</p>
                      </div>
                      <div className="p-3 bg-white rounded border border-blue-200">
                        <p className="text-xs text-blue-600 font-semibold mb-1">If REJECTED:</p>
                        <p className="text-sm text-gray-800">
                          "Dear {selectedApplication.fullName}, Thank you for your interest in {selectedApplication.jobTitle}. Unfortunately, we are moving forward with other candidates at this time. [Reason]. Best regards, HR Team"
                        </p>
                        <p className="text-xs text-red-600 mt-2 font-semibold">📲 To: {selectedApplication.phone}</p>
                      </div>
                    </div>
                  </div>
                )}

                {/* Action Buttons */}
                {selectedApplication.status === "pending" && (
                  <div className="flex gap-3 pt-4 border-t">
                    <button
                      onClick={() => handleApprove(selectedApplication)}
                      className="flex-1 py-4 px-4 bg-green-600 text-white font-bold rounded-lg hover:bg-green-700 transition-colors flex items-center justify-center gap-3 text-lg"
                    >
                      <FiCheck size={24} />
                      ✅ APPROVE APPLICATION
                    </button>
                    <button
                      onClick={() => setShowRejectModal(true)}
                      className="flex-1 py-4 px-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-3 text-lg"
                    >
                      <FiX size={24} />
                      ❌ REJECT APPLICATION
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Rejection Reason Modal */}
        {showRejectModal && selectedApplication && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full">
              {/* Modal Header */}
              <div className="p-6 border-b bg-gradient-to-r from-red-600 to-red-500 text-white">
                <h2 className="text-2xl font-bold">Reject Application</h2>
              </div>

              {/* Modal Body */}
              <div className="p-6 space-y-4">
                <p className="text-gray-700 text-lg font-semibold">
                  Are you sure you want to reject <strong>{selectedApplication.fullName}</strong>'s application for <strong>{selectedApplication.jobTitle}</strong>?
                </p>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Rejection Reason (Will be sent via SMS)
                  </label>
                  <textarea
                    value={rejectReason}
                    onChange={(e) => setRejectReason(e.target.value)}
                    placeholder="e.g., Selected another candidate with more experience..."
                    rows="4"
                    className="w-full p-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent"
                  />
                </div>

                {/* SMS Preview */}
                <div className="p-3 bg-red-50 border-2 border-red-300 rounded-lg">
                  <p className="text-sm font-bold text-red-900 mb-2">📱 SMS Message Preview:</p>
                  <div className="p-3 bg-white rounded border border-red-200">
                    <p className="text-sm text-gray-800">
                      "Dear {selectedApplication.fullName}, Thank you for your interest in {selectedApplication.jobTitle}. Unfortunately, we are moving forward with other candidates at this time. {rejectReason || '[Reason pending]'}. Best regards, HR Team"
                    </p>
                    <p className="text-xs text-red-600 mt-2 font-semibold">📲 To: {selectedApplication.phone}</p>
                  </div>
                </div>

                {/* SMS Info */}
                <div className="p-3 bg-yellow-50 rounded-lg border border-yellow-200">
                  <p className="text-xs font-semibold text-yellow-800 mb-1">⚠️ Important:</p>
                  <p className="text-xs text-yellow-800">An SMS will be sent to <strong>{selectedApplication.phone}</strong> immediately after rejection.</p>
                </div>
              </div>

              {/* Modal Footer */}
              <div className="p-6 border-t bg-gray-50 flex gap-3">
                <button
                  onClick={() => setShowRejectModal(false)}
                  className="flex-1 py-3 px-4 bg-gray-200 text-gray-800 font-bold rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={handleReject}
                  className="flex-1 py-3 px-4 bg-red-600 text-white font-bold rounded-lg hover:bg-red-700 transition-colors flex items-center justify-center gap-2"
                >
                  <FiX size={20} />
                  Confirm Reject & Send SMS
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminPanel;
