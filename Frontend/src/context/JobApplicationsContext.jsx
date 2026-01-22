import React, { createContext, useContext, useState, useCallback, useEffect, useRef } from 'react';

// Global context for job applications - accessible from all components
const JobApplicationsContext = createContext();

export const JobApplicationsProvider = ({ children }) => {
  const initializationAttempted = useRef(false);
  
  console.log('📦 JobApplicationsContext Provider: Creating provider');
  
  // Initialize state with data from sessionStorage
  const [applications, setApplications] = useState([]);

  // Initialization - MUST run only once and MUST load data
  useEffect(() => {
    if (initializationAttempted.current) {
      console.log('⏭️ Skipping initialization - already done');
      return;
    }
    initializationAttempted.current = true;
    
    console.log('🚀 INITIALIZATION STARTING');
    const saved = sessionStorage.getItem('SESSION_JOB_APPLICATIONS');
    console.log('🔍 sessionStorage.getItem(SESSION_JOB_APPLICATIONS):', saved);
    
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        console.log('✅ PARSED SUCCESSFULLY:', parsed.length, 'applications');
        console.log('✅ Applications:', parsed);
        setApplications(parsed);
        console.log('✅ State updated with', parsed.length, 'applications');
      } catch (e) {
        console.error('❌ Error parsing:', e);
        setApplications([]);
      }
    } else {
      console.log('⚠️ sessionStorage is empty');
      setApplications([]);
    }
  }, []); // Empty dependencies - only run once

  // Add application
  const addApplication = useCallback((app) => {
    console.log('📦 addApplication called with:', app);
    setApplications(prev => {
      const updated = [...prev, app];
      console.log('📦 Updated applications:', updated.length);
      sessionStorage.setItem('SESSION_JOB_APPLICATIONS', JSON.stringify(updated));
      
      // DISPATCH CUSTOM EVENT to notify Provider of changes
      window.dispatchEvent(new CustomEvent('jobApplicationsUpdated', { detail: updated }));
      console.log('📦 Custom event dispatched - jobApplicationsUpdated');
      
      return updated;
    });
  }, []);

  // Update application
  const updateApplication = useCallback((id, updates) => {
    setApplications(prev => {
      const updated = prev.map(app => 
        app.id === id ? { ...app, ...updates } : app
      );
      sessionStorage.setItem('SESSION_JOB_APPLICATIONS', JSON.stringify(updated));
      
      // DISPATCH CUSTOM EVENT
      window.dispatchEvent(new CustomEvent('jobApplicationsUpdated', { detail: updated }));
      
      console.log('📦 Application updated');
      return updated;
    });
  }, []);

  // Delete application
  const deleteApplication = useCallback((id) => {
    setApplications(prev => {
      const updated = prev.filter(app => app.id !== id);
      sessionStorage.setItem('SESSION_JOB_APPLICATIONS', JSON.stringify(updated));
      
      // DISPATCH CUSTOM EVENT
      window.dispatchEvent(new CustomEvent('jobApplicationsUpdated', { detail: updated }));
      
      console.log('📦 Application deleted. Total now:', updated.length);
      return updated;
    });
  }, []);

  // Clear all applications
  const clearAllApplications = useCallback(() => {
    setApplications([]);
    sessionStorage.removeItem('SESSION_JOB_APPLICATIONS');
    
    // DISPATCH CUSTOM EVENT
    window.dispatchEvent(new CustomEvent('jobApplicationsUpdated', { detail: [] }));
    
    console.log('📦 All applications cleared');
  }, []);

  // Listen for storage changes from OTHER tabs (window 'storage' event doesn't fire for same-window changes)
  useEffect(() => {
    console.log('📦 Provider: Setting up cross-tab storage listener');
    
    const handleStorageChange = (e) => {
      if (e.key === 'SESSION_JOB_APPLICATIONS') {
        console.log('🔄 Provider: Storage changed from other tab/window!');
        const saved = sessionStorage.getItem('SESSION_JOB_APPLICATIONS');
        if (saved) {
          try {
            const parsed = JSON.parse(saved);
            console.log('🔄 Provider: Syncing from storage, applications:', parsed.length);
            setApplications(parsed);
          } catch (err) {
            console.error('❌ Error updating from storage:', err);
          }
        }
      }
    };

    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Listen for CUSTOM events from addApplication (same-window updates)
  useEffect(() => {
    console.log('📦 Provider: Setting up custom event listener for same-window updates');
    
    const handleJobApplicationsUpdated = (e) => {
      console.log('🎯 Provider: Received jobApplicationsUpdated event!', e.detail.length, 'applications');
      setApplications(e.detail);
    };

    window.addEventListener('jobApplicationsUpdated', handleJobApplicationsUpdated);
    return () => window.removeEventListener('jobApplicationsUpdated', handleJobApplicationsUpdated);
  }, []);

  // Get applications by status
  const getApplicationsByStatus = useCallback((status) => {
    return applications.filter(app => app.status === status);
  }, [applications]);

  // Get total count
  const getTotalCount = useCallback(() => {
    return applications.length;
  }, [applications]);

  const value = {
    applications,
    addApplication,
    updateApplication,
    deleteApplication,
    clearAllApplications,
    getApplicationsByStatus,
    getTotalCount
  };

  return (
    <JobApplicationsContext.Provider value={value}>
      {children}
    </JobApplicationsContext.Provider>
  );
};

// Hook to use the context
export const useJobApplications = () => {
  const context = useContext(JobApplicationsContext);
  if (!context) {
    throw new Error('useJobApplications must be used within JobApplicationsProvider');
  }
  return context;
};
