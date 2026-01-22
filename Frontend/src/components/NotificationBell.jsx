import React, { useState, useEffect, useRef } from "react";
import { FiBell, FiX, FiAlertTriangle, FiCloud, FiDollarSign, FiCalendar, FiCheckCircle, FiRefreshCw } from "react-icons/fi";
import { useAuth } from "../context/AuthContext";
import SockJS from "sockjs-client";
import { Client } from "@stomp/stompjs";

const NotificationBell = () => {
	const { user } = useAuth();
	const [notifications, setNotifications] = useState([]);
	const [unreadCount, setUnreadCount] = useState(0);
	const [showDropdown, setShowDropdown] = useState(false);
	const [stompClient, setStompClient] = useState(null);
	const [isLoadingWeather, setIsLoadingWeather] = useState(false);
	const [isLoadingHazard, setIsLoadingHazard] = useState(false);
	const dropdownRef = useRef(null);

	// Only show for farmers
	if (!user || user.role !== "FARMER") {
		return null;
	}

	useEffect(() => {
		// Fetch existing notifications (backend API)
		fetchNotifications();
		
		// Fetch consultation notifications from localStorage
		loadConsultationNotifications();

		// Setup WebSocket connection
		const socket = new SockJS("http://localhost:8080/ws");
		const client = new Client({
			webSocketFactory: () => socket,
			debug: (str) => console.log("STOMP Debug:", str),
			reconnectDelay: 5000,
			heartbeatIncoming: 4000,
			heartbeatOutgoing: 4000,
		});

		client.onConnect = () => {
			console.log("Notification WebSocket Connected");

			// Subscribe to farmer-specific notifications
			client.subscribe(`/topic/notifications/farmer/${user.id}`, (message) => {
				const notification = JSON.parse(message.body);
				handleNewNotification(notification);
			});

			// Subscribe to broadcast notifications for all farmers
			client.subscribe("/topic/notifications/farmers/all", (message) => {
				const notification = JSON.parse(message.body);
				handleNewNotification(notification);
			});
		};

		client.onStompError = (frame) => {
			console.error("STOMP Error:", frame);
		};

		client.activate();
		setStompClient(client);

		// Listen for localStorage changes (for real-time consultation notifications)
		const handleStorageChange = (e) => {
			console.log('🔄 Storage event detected:', e.key);
			if (e.key === 'farmer_notifications') {
				console.log('🔄 Farmer notifications changed, reloading...');
				loadConsultationNotifications();
			}
		};

		window.addEventListener('storage', handleStorageChange);

		// Also add a polling mechanism to check every 2 seconds for new notifications
		const interval = setInterval(() => {
			loadConsultationNotifications();
		}, 2000);

		return () => {
			if (client) {
				client.deactivate();
			}
			window.removeEventListener('storage', handleStorageChange);
			clearInterval(interval);
		};
	}, [user?.id]);

	// Click outside to close dropdown
	useEffect(() => {
		const handleClickOutside = (event) => {
			if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
				setShowDropdown(false);
			}
		};

		document.addEventListener("mousedown", handleClickOutside);
		return () => document.removeEventListener("mousedown", handleClickOutside);
	}, []);

	const fetchNotifications = async () => {
		try {
			const response = await fetch(`http://localhost:8080/api/notifications/farmer/${user.id}`, {
				headers: {
					Authorization: `Bearer ${localStorage.getItem("token")}`,
				},
			});
			const data = await response.json();
			setNotifications(data);
			setUnreadCount(data.filter((n) => !n.read).length);
		} catch (error) {
			console.error("Error fetching notifications:", error);
		}
	};

	const loadConsultationNotifications = () => {
		try {
			console.log('📋 Loading consultation notifications from localStorage...');
			const storedNotifications = localStorage.getItem('farmer_notifications');
			console.log('📋 Stored notifications:', storedNotifications);
			
			if (storedNotifications) {
				const parsed = JSON.parse(storedNotifications);
				console.log('📋 Parsed notifications:', parsed);
				console.log('📋 Current farmer email:', user?.email);
				console.log('📋 Current farmer object:', user);
				
				// Filter notifications for current farmer (by email) - STRICT EMAIL MATCH
				const farmerNotifications = parsed.filter(n => {
					const isMatch = n.farmerId === user?.email;
					console.log(`🔍 Checking notification: "${n.farmerId}" === "${user?.email}" → ${isMatch} (Type: ${typeof n.farmerId} vs ${typeof user?.email})`);
					return isMatch;
				});
				
				console.log(`📋 Filtered farmer notifications: ${farmerNotifications.length} out of ${parsed.length}`);
				
				// Convert to notification format compatible with the display
				const formattedNotifications = farmerNotifications.map(n => ({
					id: n.id,
					type: n.type === 'consultation_approved' ? 'APPOINTMENT_REMINDER' : 'HAZARD_ALERT',
					title: n.type === 'consultation_approved' ? '✅ Consultation Approved' : '❌ Consultation Rejected',
					message: n.message,
					timestamp: n.createdAt,
					read: n.read || false,
				}));
				
				console.log('📋 Formatted notifications:', formattedNotifications);
				
				// Update notifications
				if (formattedNotifications.length > 0) {
					setNotifications(formattedNotifications);
					setUnreadCount(formattedNotifications.filter((n) => !n.read).length);
					console.log('✅ Consultation notifications loaded! Count:', formattedNotifications.length, '| Unread:', formattedNotifications.filter((n) => !n.read).length);
				} else {
					console.log('⚠️ No notifications found for this farmer - Email mismatch or no pending notifications');
					setNotifications([]);
					setUnreadCount(0);
				}
			} else {
				console.log('⚠️ No farmer_notifications in localStorage');
				setNotifications([]);
				setUnreadCount(0);
			}
		} catch (error) {
			console.error("Error loading consultation notifications:", error);
		}
	};

	const handleNewNotification = (notification) => {
		setNotifications((prev) => [notification, ...prev]);
		setUnreadCount((prev) => prev + 1);

		// Play notification sound
		const audio = new Audio("/notification-sound.mp3");
		audio.play().catch((e) => console.log("Audio play failed:", e));

		// Show browser notification if permitted
		if (Notification.permission === "granted") {
			new Notification(notification.title, {
				body: notification.message,
				icon: "/logo.png",
			});
		}
	};

	const markAsRead = async (notificationId) => {
		try {
			await fetch(`http://localhost:8080/api/notifications/${notificationId}/read`, {
				method: "PUT",
				headers: {
					Authorization: `Bearer ${localStorage.getItem("token")}`,
				},
			});

			setNotifications((prev) =>
				prev.map((n) => (n.id === notificationId ? { ...n, read: true } : n))
			);
			setUnreadCount((prev) => Math.max(0, prev - 1));
		} catch (error) {
			console.error("Error marking notification as read:", error);
		}
	};

	const markAllAsRead = async () => {
		try {
			await fetch(`http://localhost:8080/api/notifications/farmer/${user.id}/read-all`, {
				method: "PUT",
				headers: {
					Authorization: `Bearer ${localStorage.getItem("token")}`,
				},
			});

			setNotifications((prev) => prev.map((n) => ({ ...n, read: true })));
			setUnreadCount(0);
		} catch (error) {
			console.error("Error marking all as read:", error);
		}
	};

	const deleteNotification = async (notificationId) => {
		try {
			await fetch(`http://localhost:8080/api/notifications/${notificationId}`, {
				method: "DELETE",
				headers: {
					Authorization: `Bearer ${localStorage.getItem("token")}`,
				},
			});

			setNotifications((prev) => prev.filter((n) => n.id !== notificationId));
			setUnreadCount((prev) => Math.max(0, prev - 1));
		} catch (error) {
			console.error("Error deleting notification:", error);
		}
	};
	
	// Test: Fetch real-time weather
	const fetchRealtimeWeather = async () => {
		setIsLoadingWeather(true);
		try {
			const response = await fetch(`http://localhost:8080/api/notifications/realtime/weather/${user.id}`, {
				method: "POST",
				headers: {
					Authorization: `Bearer ${localStorage.getItem("token")}`,
				},
			});
			const result = await response.json();
			if (result.success) {
				console.log("✅ Real-time weather notification sent:", result);
			}
		} catch (error) {
			console.error("❌ Failed to fetch real-time weather:", error);
		} finally {
			setIsLoadingWeather(false);
		}
	};
	
	// Test: Check real-time hazards
	const checkRealtimeHazards = async () => {
		setIsLoadingHazard(true);
		try {
			const response = await fetch(`http://localhost:8080/api/notifications/realtime/hazard-check/${user.id}`, {
				method: "POST",
				headers: {
					Authorization: `Bearer ${localStorage.getItem("token")}`,
				},
			});
			const result = await response.json();
			if (result.success) {
				console.log("✅ Hazard check completed:", result);
				if (!result.hazardDetected) {
					alert("✅ Weather is safe - no hazards detected");
				}
			}
		} catch (error) {
			console.error("❌ Failed to check hazards:", error);
		} finally {
			setIsLoadingHazard(false);
		}
	};

	const getNotificationIcon = (type) => {
		switch (type) {
			case "PRICE_UPDATE":
				return <FiDollarSign className="text-green-600" size={20} />;
			case "WEATHER_UPDATE":
				return <FiCloud className="text-blue-600" size={20} />;
			case "APPOINTMENT_REMINDER":
				return <FiCheckCircle className="text-green-600" size={20} />;
			case "HAZARD_ALERT":
				return <FiAlertTriangle className="text-red-600" size={20} />;
			case "CONSULTATION_APPROVED":
				return <FiCheckCircle className="text-green-600" size={20} />;
			case "CONSULTATION_REJECTED":
				return <FiAlertTriangle className="text-red-600" size={20} />;
			default:
				return <FiBell className="text-gray-600" size={20} />;
		}
	};

	const getNotificationColor = (type) => {
		switch (type) {
			case "PRICE_UPDATE":
				return "bg-green-50 border-green-200";
			case "WEATHER_UPDATE":
				return "bg-blue-50 border-blue-200";
			case "APPOINTMENT_REMINDER":
				return "bg-green-50 border-green-200";
			case "HAZARD_ALERT":
				return "bg-red-50 border-red-200";
			case "CONSULTATION_APPROVED":
				return "bg-green-50 border-green-200";
			case "CONSULTATION_REJECTED":
				return "bg-red-50 border-red-200";
			default:
				return "bg-gray-50 border-gray-200";
		}
	};

	const formatTime = (timestamp) => {
		const date = new Date(timestamp);
		const now = new Date();
		const diffMs = now - date;
		const diffMins = Math.floor(diffMs / 60000);
		const diffHours = Math.floor(diffMs / 3600000);
		const diffDays = Math.floor(diffMs / 86400000);

		if (diffMins < 1) return "Just now";
		if (diffMins < 60) return `${diffMins} min ago`;
		if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? "s" : ""} ago`;
		if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? "s" : ""} ago`;
		return date.toLocaleDateString();
	};

	return (
		<div className="relative" ref={dropdownRef}>
			{/* Test Buttons - Real-time Weather & Hazard Check */}
			<div className="fixed bottom-4 right-4 z-50 flex flex-col gap-2 opacity-70 hover:opacity-100 transition-opacity">
				<button
					onClick={fetchRealtimeWeather}
					disabled={isLoadingWeather}
					className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
					title="Get real-time weather update"
				>
					<FiCloud size={18} />
					{isLoadingWeather ? "Loading..." : "🌤️ Real Weather"}
				</button>
				<button
					onClick={checkRealtimeHazards}
					disabled={isLoadingHazard}
					className="bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg shadow-lg flex items-center gap-2 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
					title="Check for weather hazards"
				>
					<FiAlertTriangle size={18} />
					{isLoadingHazard ? "Checking..." : "⚠️ Check Hazards"}
				</button>
			</div>
		
			{/* Notification Bell */}
			<button
				onClick={() => setShowDropdown(!showDropdown)}
				className="relative p-2 text-gray-700 hover:bg-gray-100 rounded-full transition-colors"
			>
				<FiBell size={24} />
				{unreadCount > 0 && (
					<span className="absolute top-0 right-0 bg-red-500 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
						{unreadCount > 9 ? "9+" : unreadCount}
					</span>
				)}
			</button>

			{/* Notification Dropdown */}
			{showDropdown && (
				<div className="absolute right-0 mt-2 w-96 bg-white rounded-lg shadow-2xl border border-gray-200 z-50 max-h-[600px] flex flex-col">
					{/* Header */}
					<div className="flex items-center justify-between p-4 border-b border-gray-200">
						<h3 className="text-lg font-bold text-gray-800">Notifications</h3>
						<div className="flex gap-2">
							<button
								onClick={() => loadConsultationNotifications()}
								title="Refresh notifications"
								className="p-1 text-gray-600 hover:text-green-600 hover:bg-green-50 rounded transition-colors"
							>
								<FiRefreshCw size={16} />
							</button>
							{unreadCount > 0 && (
								<button
									onClick={markAllAsRead}
									className="text-sm text-green-600 hover:text-green-700 font-semibold"
								>
									Mark all as read
								</button>
							)}
						</div>
					</div>

					{/* Notifications List */}
					<div className="overflow-y-auto flex-1">
						{notifications.length === 0 ? (
							<div className="flex flex-col items-center justify-center py-12 text-gray-400">
								<FiCheckCircle size={48} className="mb-3" />
								<p className="text-sm">No notifications</p>
							</div>
						) : (
							notifications.map((notification) => (
								<div
									key={notification.id}
									className={`p-4 border-b border-gray-100 hover:bg-gray-50 transition-colors ${
										!notification.read ? "bg-blue-50" : ""
									}`}
								>
									<div className="flex items-start gap-3">
										{/* Icon */}
										<div
											className={`p-2 rounded-lg ${getNotificationColor(
												notification.type
											)}`}
										>
											{getNotificationIcon(notification.type)}
										</div>

										{/* Content */}
										<div className="flex-1 min-w-0">
											<h4 className="font-semibold text-gray-800 text-sm mb-1">
												{notification.title}
											</h4>
											<p className="text-sm text-gray-600 mb-2">
												{notification.message}
											</p>
											<p className="text-xs text-gray-400">
												{formatTime(notification.timestamp)}
											</p>
										</div>

										{/* Actions */}
										<div className="flex flex-col gap-2">
											{!notification.read && (
												<button
													onClick={() => markAsRead(notification.id)}
													className="text-green-600 hover:text-green-700"
													title="Mark as read"
												>
													<FiCheckCircle size={16} />
												</button>
											)}
											<button
												onClick={() => deleteNotification(notification.id)}
												className="text-red-600 hover:text-red-700"
												title="Delete"
											>
												<FiX size={16} />
											</button>
										</div>
									</div>
								</div>
							))
						)}
					</div>
				</div>
			)}
		</div>
	);
};

export default NotificationBell;
