import React, { useState, useEffect } from "react";
import { Routes, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Features from "./components/Features";
import News from "./components/News";
import WeatherForecast from "./components/WeatherForecast";
import Testimonials from "./components/Testimonials";
import Footer from "./components/Footer";
import FeaturesPage from "./components/FeaturesPage";
import AboutPage from "./components/AboutPage";
import TestimonialsPage from "./components/TestimonialsPage";
import LoginPage from "./components/LoginPage";
import ServicesPage from "./components/ServicesPage";
import ChatbotPage from "./components/ChatbotPage";
import AdminDashboard from "./components/AdminDashboard";
import ProtectedRoute from "./components/ProtectedRoute";
import AdminLayout from "./components/AdminLayout";
import UserManagementPage from "./components/UserManagementPage";
import AdminAccessories from "./components/AdminAccessories";
import AdminOrders from "./components/AdminOrders";
import AdminAnalytics from "./components/AdminAnalytics";
import AdminPanel from "./components/AdminPanel";
import FloatingChatWidget from "./components/FloatingChatWidget"; // Import floating chat widget
import ExpertDashboard from "./components/ExpertDashboard"; // Import expert dashboard
import CommunityPage from "./components/CommunityPage"; // Import community page

// Chat System Components
import ChatPage from "./components/ChatPage";
import ChatIcon from "./components/chat/ChatIcon";
import { useAuth } from "./context/AuthContext";

export default function App() {
	console.log('🔵 App.jsx rendering');
	const [backendMessage, setBackendMessage] = useState("");
	const location = useLocation();
	const { isAuthenticated } = useAuth();
	const [jobApplications, setJobApplications] = useState([]);

	// Function to load applications from localStorage
	const loadApplicationsFromStorage = () => {
		const savedApplications = localStorage.getItem('jobApplications');
		if (savedApplications) {
			try {
				const parsed = JSON.parse(savedApplications);
				setJobApplications(parsed);
				console.log('📋 Loaded job applications:', parsed.length);
			} catch (e) {
				console.error('Error parsing job applications:', e);
			}
		}
	};

	// Load applications from localStorage on mount
	useEffect(() => {
		loadApplicationsFromStorage();
	}, []);

	// Listen for storage changes (when AboutPage adds new application)
	useEffect(() => {
		const handleStorageChange = (e) => {
			if (e.key === 'jobApplications') {
				console.log('📋 Storage change detected for jobApplications');
				loadApplicationsFromStorage();
			}
		};

		// Listen for storage events from other tabs/windows
		window.addEventListener('storage', handleStorageChange);

		// Also listen for custom event from same window
		const handleCustomEvent = () => {
			console.log('📋 Custom event: jobApplicationsUpdated');
			loadApplicationsFromStorage();
		};
		window.addEventListener('jobApplicationsUpdated', handleCustomEvent);

		return () => {
			window.removeEventListener('storage', handleStorageChange);
			window.removeEventListener('jobApplicationsUpdated', handleCustomEvent);
		};
	}, []);

	// NOTE: Removed auto-save to localStorage to prevent conflicts with AdminPanel
	// AdminPanel now manages its own localStorage directly

	const fetchBackendMessage = async () => {
		try {
			const response = await fetch("http://localhost:8080/api/hello");
			const data = await response.json();
			setBackendMessage(data.message);
		} catch (error) {
			console.error("Error fetching backend message:", error);
			setBackendMessage("Failed to fetch message from backend.");
		}
	};

	// Handle application updates from AdminPanel
	const handleUpdateApplication = (updatedApplication) => {
		setJobApplications(prev => 
			prev.map(app => app.id === updatedApplication.id ? updatedApplication : app)
		);
	};

	// Check if current page is admin or chat page
	const isAdminPage = location.pathname.startsWith("/admin");
	const isChatPage = location.pathname.startsWith("/chat");
	const isChatbotPage = location.pathname === "/chatbot";

	// Show floating chat widget only on non-admin, non-chat pages, and when user is authenticated
	const showFloatingWidget =
		!isAdminPage && !isChatPage && !isChatbotPage && isAuthenticated;

	return (
		<div className="bg-white text-gray-800 font-sans min-h-screen">
			{!isAdminPage && <Navbar />}

			<Routes>
				<Route
					path="/"
					element={
						<>
							<Hero
								fetchBackendMessage={fetchBackendMessage}
								backendMessage={backendMessage}
							/>
							<WeatherForecast />
							<Features />
							<News />
							<Testimonials />
						</>
					}
				/>
				<Route path="/features" element={<FeaturesPage />} />
				<Route path="/about" element={<AboutPage />} />
				<Route path="/testimonials" element={<TestimonialsPage />} />
				<Route path="/services" element={<ServicesPage />} />
				<Route path="/community" element={<CommunityPage />} />
				<Route path="/login" element={<LoginPage />} />
				<Route path="/chatbot" element={<ChatbotPage />} />
				{/* Chat System Routes */}
				<Route path="/chat" element={<ChatPage />} />
				<Route path="/chat/:userId" element={<ChatPage />} />
				<Route path="/chat/new" element={<ChatPage />} />
				{/* Admin Routes */}
				<Route element={<ProtectedRoute allowedRoles={["ADMIN"]} />}>
					<Route element={<AdminLayout />}>
						<Route path="/admin/dashboard" element={<AdminDashboard />} />
						<Route path="/admin/users" element={<UserManagementPage />} />
						<Route path="/admin/accessories" element={<AdminAccessories />} />
						<Route path="/admin/orders" element={<AdminOrders />} />
						<Route path="/admin/analytics" element={<AdminAnalytics />} />

					</Route>
				</Route>

				{/* Expert Routes */}
				<Route element={<ProtectedRoute allowedRoles={["EXPERT"]} />}>
					<Route path="/expert/dashboard" element={<ExpertDashboard />} />
				</Route>
			</Routes>

			{/* Floating Chat Widget */}
			{showFloatingWidget && <FloatingChatWidget />}

			{/* Footer */}
			{!isAdminPage && !isChatPage && !isChatbotPage && <Footer />}
		</div>
	);
}
