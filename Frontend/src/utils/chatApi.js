// Direct API URL (no process.env)
const API_BASE_URL = "http://localhost:8080/api";

const handleResponse = async (response) => {
	// Handle JWT expiration (401 Unauthorized)
	if (response.status === 401 || response.status === 403) {
		console.warn("⚠️ JWT Token Expired or Invalid - Clearing session");
		// Clear auth tokens
		localStorage.removeItem("token");
		localStorage.removeItem("user");
		localStorage.removeItem("userId");
		localStorage.removeItem("userEmail");
		// Redirect to login
		if (typeof window !== 'undefined') {
			setTimeout(() => {
				window.location.href = "/login";
			}, 500);
		}
		throw new Error("Session expired. Please login again.");
	}

	if (!response.ok) {
		const errorText = await response.text();
		console.error("API Error:", response.status, errorText);
		throw new Error(
			errorText || `Request failed with status ${response.status}`
		);
	}
	return response.json();
};

// Generate a demo token for testing
const getDemoToken = () => {
	return "demo-token-" + Date.now();
};

export const chatApi = {
	// Get all chat users
	getChatUsers: async () => {
		// For demo, return mock data
		return [
			{
				id: 1,
				name: "ডা. আলী আহমেদ",
				role: "কৃষি বিশেষজ্ঞ",
				online: true,
				lastMessage: "আপনার ফসলের ছবি পাঠালাম",
				timestamp: "10:30 AM",
				unread: 2,
			},
			{
				id: 2,
				name: "সুমন সরকার",
				role: "বাজার বিশেষজ্ঞ",
				online: true,
				lastMessage: "আজ ধানের দাম বেড়েছে",
				timestamp: "09:45 AM",
				unread: 0,
			},
			{
				id: 3,
				name: "ডা. রহিমা খাতুন",
				role: "ফসল রোগ বিশেষজ্ঞ",
				online: false,
				lastMessage: "ওষুধ প্রয়োগের নিয়ম",
				timestamp: "Yesterday",
				unread: 1,
			},
		];
	},

	// Get messages with a user
	getMessages: async (userId) => {
		try {
			const response = await fetch(`${API_BASE_URL}/chat/messages/${userId}`, {
				headers: {
					Authorization: `Bearer ${
						localStorage.getItem("token") || getDemoToken()
					}`,
					"Content-Type": "application/json",
				},
			});

			if (
				response.status === 403 ||
				response.status === 401 ||
				response.status === 404
			) {
				// If unauthorized or not found, return mock data for demo
				console.log("Using mock data for messages");
				return getMockMessages(userId);
			}

			return handleResponse(response);
		} catch (error) {
			console.log("API call failed, using mock data:", error.message);
			return getMockMessages(userId);
		}
	},

	// Get recent messages
	getRecentMessages: async () => {
		try {
			const response = await fetch(`${API_BASE_URL}/chat/messages/recent`, {
				headers: {
					Authorization: `Bearer ${
						localStorage.getItem("token") || getDemoToken()
					}`,
					"Content-Type": "application/json",
				},
			});

			if (
				response.status === 403 ||
				response.status === 401 ||
				response.status === 404
			) {
				return [];
			}

			return handleResponse(response);
		} catch (error) {
			console.log("Using mock recent messages");
			return [];
		}
	},

	// Save a message
	saveMessage: async (content, receiverId) => {
		try {
			const messageData = {
				content,
				receiverId,
				senderId: 1, // Current user ID
				senderName: "আপনি",
				senderRole: "কৃষক",
				receiverName: receiverId === 1 ? "ডা. আলী আহমেদ" : "সুমন সরকার",
				receiverRole: receiverId === 1 ? "কৃষি বিশেষজ্ঞ" : "বাজার বিশেষজ্ঞ",
			};

			const response = await fetch(`${API_BASE_URL}/chat/messages`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${
						localStorage.getItem("token") || getDemoToken()
					}`,
				},
				body: JSON.stringify(messageData),
			});

			if (
				response.status === 403 ||
				response.status === 401 ||
				response.status === 404
			) {
				// Return mock saved message
				return {
					id: Date.now(),
					...messageData,
					createdAt: new Date().toISOString(),
					status: "SENT",
				};
			}

			return handleResponse(response);
		} catch (error) {
			console.log("Save message failed, returning mock:", error.message);
			return {
				id: Date.now(),
				content,
				receiverId,
				senderId: 1,
				senderName: "আপনি",
				createdAt: new Date().toISOString(),
				status: "SENT",
			};
		}
	},

	// Mark messages as read
	markAsRead: async (messageIds) => {
		try {
			const response = await fetch(`${API_BASE_URL}/chat/messages/read`, {
				method: "PUT",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${
						localStorage.getItem("token") || getDemoToken()
					}`,
				},
				body: JSON.stringify({ messageIds }),
			});

			if (
				response.status === 403 ||
				response.status === 401 ||
				response.status === 404
			) {
				return { success: true };
			}

			return handleResponse(response);
		} catch (error) {
			console.log("Mark as read failed:", error.message);
			return { success: true };
		}
	},

	// Get unread message count
	getUnreadCount: async () => {
		try {
			const response = await fetch(
				`${API_BASE_URL}/chat/messages/unread/count`,
				{
					headers: {
						Authorization: `Bearer ${
							localStorage.getItem("token") || getDemoToken()
						}`,
					},
				}
			);

			if (
				response.status === 403 ||
				response.status === 401 ||
				response.status === 404
			) {
				return 0;
			}

			const data = await handleResponse(response);
			return data || 0;
		} catch (error) {
			console.log("Get unread count failed:", error.message);
			return 0;
		}
	},

	// Other methods with similar fallbacks
	deleteMessage: async (messageId) => {
		try {
			const response = await fetch(
				`${API_BASE_URL}/chat/messages/${messageId}`,
				{
					method: "DELETE",
					headers: {
						Authorization: `Bearer ${
							localStorage.getItem("token") || getDemoToken()
						}`,
					},
				}
			);
			return { success: true };
		} catch (error) {
			console.log("Delete message failed:", error.message);
			return { success: true };
		}
	},

	uploadFile: async (file) => {
		return {
			fileUrl: URL.createObjectURL(file),
			fileName: file.name,
			success: true,
		};
	},

	searchMessages: async (query) => {
		return [];
	},

	getUserStatus: async (userId) => {
		return { online: userId % 2 === 0, lastSeen: new Date().toISOString() };
	},

	// Get conversation between current user and another user
	getConversation: async (currentUserId, otherUserId) => {
		try {
			const response = await fetch(
				`${API_BASE_URL}/chat/messages/${otherUserId}`,
				{
					headers: {
						Authorization: `Bearer ${
							localStorage.getItem("token") || getDemoToken()
						}`,
						"Content-Type": "application/json",
					},
				}
			);

			if (
				response.status === 403 ||
				response.status === 401 ||
				response.status === 404
			) {
				console.log("Using mock data for conversation");
				return getMockMessages(otherUserId);
			}

			return handleResponse(response);
		} catch (error) {
			console.log("Get conversation failed, using mock data:", error.message);
			return getMockMessages(otherUserId);
		}
	},

	// Get recent conversations for a user
	getRecentConversations: async (userId) => {
		try {
			console.log("📡 Fetching recent conversations from API...");
			const response = await fetch(`${API_BASE_URL}/chat/messages/recent`, {
				headers: {
					Authorization: `Bearer ${
						localStorage.getItem("token") || getDemoToken()
					}`,
					"Content-Type": "application/json",
				},
			});

			console.log("📡 API Response status:", response.status);

			if (
				response.status === 403 ||
				response.status === 401 ||
				response.status === 404
			) {
				console.log("⚠️ Auth error, returning empty list");
				return [];
			}

			const data = await handleResponse(response);
			console.log("📡 Recent conversations received:", data);
			return data || [];
		} catch (error) {
			console.error("❌ Get recent conversations failed:", error.message);
			return [];
		}
	},

	// Mark multiple messages as read
	markMultipleAsRead: async (messageIds) => {
		try {
			const response = await fetch(`${API_BASE_URL}/chat/messages/read`, {
				method: "PUT",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${
						localStorage.getItem("token") || getDemoToken()
					}`,
				},
				body: JSON.stringify(messageIds),
			});

			if (
				response.status === 403 ||
				response.status === 401 ||
				response.status === 404
			) {
				return { success: true };
			}

			return handleResponse(response);
		} catch (error) {
			console.log("Mark multiple as read failed:", error.message);
			return { success: true };
		}
	},

	// Send a message
	sendMessage: async (messageDto) => {
		try {
			const response = await fetch(`${API_BASE_URL}/chat/messages`, {
				method: "POST",
				headers: {
					"Content-Type": "application/json",
					Authorization: `Bearer ${
						localStorage.getItem("token") || getDemoToken()
					}`,
				},
				body: JSON.stringify(messageDto),
			});

			if (
				response.status === 403 ||
				response.status === 401 ||
				response.status === 404
			) {
				// Return mock saved message
				return {
					id: Date.now(),
					...messageDto,
					timestamp: new Date().toISOString(),
					read: false,
				};
			}

			return handleResponse(response);
		} catch (error) {
			console.log("Send message failed, returning mock:", error.message);
			return {
				id: Date.now(),
				...messageDto,
				timestamp: new Date().toISOString(),
				read: false,
			};
		}
	},
};

// Helper function for mock messages
function getMockMessages(userId) {
	const mockMessages = {
		1: [
			{
				id: 1,
				senderId: 1,
				senderName: "আপনি",
				receiverId: 1,
				receiverName: "ডা. আলী আহমেদ",
				content:
					"আসসালামু আলাইকুম! আমার ধানের পাতায় হলুদ দাগ দেখা দিয়েছে। কি করব?",
				createdAt: "2024-01-15T10:30:00",
				status: "READ",
			},
			{
				id: 2,
				senderId: 1,
				senderName: "ডা. আলী আহমেদ",
				receiverId: 1,
				receiverName: "আপনি",
				content: "ওয়ালাইকুম আসসালাম। ছবি পাঠাতে পারবেন? ধানের বয়স কত দিন?",
				createdAt: "2024-01-15T10:32:00",
				status: "DELIVERED",
			},
		],
		2: [
			{
				id: 3,
				senderId: 1,
				senderName: "আপনি",
				receiverId: 2,
				receiverName: "সুমন সরকার",
				content: "ধানের দাম কেমন চলছে?",
				createdAt: "2024-01-15T09:30:00",
				status: "READ",
			},
			{
				id: 4,
				senderId: 2,
				senderName: "সুমন সরকার",
				receiverId: 1,
				receiverName: "আপনি",
				content: "আজ ধানের দাম ১২৫০ টাকা প্রতি মণ",
				createdAt: "2024-01-15T09:35:00",
				status: "DELIVERED",
			},
		],
	};

	return mockMessages[userId] || [];
}
