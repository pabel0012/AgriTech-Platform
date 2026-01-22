// import React, { createContext, useState, useEffect, useCallback } from "react";
// import { websocketService } from "../utils/websocketService";
// import { chatApi } from "../utils/chatApi";

// export const ChatContext = createContext();

// export const ChatProvider = ({ children }) => {
// 	const [messages, setMessages] = useState([]);
// 	const [unreadCount, setUnreadCount] = useState(0);
// 	const [onlineUsers, setOnlineUsers] = useState(0);
// 	const [activeUser, setActiveUser] = useState(null);
// 	const [isConnected, setIsConnected] = useState(false);
// 	const [isTyping, setIsTyping] = useState(false);
// 	const [users, setUsers] = useState([]);
// 	const [notification, setNotification] = useState(null);
// 	const [connectionError, setConnectionError] = useState(null);

// 	// WebSocket message handler
// 	const handleNewMessage = useCallback(
// 		(message) => {
// 			setMessages((prev) => [...prev, message]);

// 			if (message.senderId !== activeUser?.id) {
// 				setUnreadCount((prev) => prev + 1);
// 				showNotification(message);
// 			}
// 		},
// 		[activeUser]
// 	);

// 	const handleOnlineUsersUpdate = useCallback((onlineUsersList) => {
// 		setOnlineUsers(onlineUsersList.length);
// 		setUsers((prev) =>
// 			prev.map((user) => ({
// 				...user,
// 				online: onlineUsersList.some((onlineUser) => onlineUser.id === user.id),
// 			}))
// 		);
// 	}, []);

// 	const handleTypingUpdate = useCallback(
// 		(typingData) => {
// 			if (typingData.userId === activeUser?.id) {
// 				setIsTyping(typingData.isTyping);
// 			}
// 		},
// 		[activeUser]
// 	);

// 	const showNotification = (message) => {
// 		if ("Notification" in window && Notification.permission === "granted") {
// 			new Notification("New Message", {
// 				body: `${message.senderName}: ${
// 					message.message?.substring(0, 50) || "নতুন বার্তা"
// 				}...`,
// 				icon: "/favicon.ico",
// 				requireInteraction: true,
// 			});
// 		}

// 		setNotification({
// 			id: Date.now(),
// 			sender: message.senderName,
// 			message: message.message || "নতুন বার্তা",
// 			timestamp: new Date(),
// 		});

// 		playNotificationSound();
// 	};

// 	const playNotificationSound = () => {
// 		try {
// 			const audio = new Audio("/notification.mp3");
// 			audio.volume = 0.5;
// 			audio.play().catch((e) => console.log("Audio play failed:", e));
// 		} catch (e) {
// 			console.log("Notification sound error:", e);
// 		}
// 	};

// 	// Send message function
// 	const sendMessage = useCallback(
// 		async (text, receiverId) => {
// 			if (!text.trim()) return;

// 			const message = {
// 				id: Date.now(),
// 				message: text,
// 				senderId: 1, // Current user ID
// 				receiverId,
// 				timestamp: new Date().toISOString(),
// 				status: "sending",
// 				senderName: "আপনি",
// 				senderRole: "কৃষক",
// 			};

// 			// Optimistic update
// 			setMessages((prev) => [...prev, message]);

// 			try {
// 				if (isConnected) {
// 					await websocketService.sendMessage(text, receiverId);
// 				}

// 				// Also save to database via API
// 				await chatApi.saveMessage(text, receiverId);

// 				// Update status
// 				setMessages((prev) =>
// 					prev.map((msg) =>
// 						msg.id === message.id ? { ...msg, status: "sent" } : msg
// 					)
// 				);
// 			} catch (error) {
// 				console.error("Failed to send message:", error);
// 				setMessages((prev) =>
// 					prev.map((msg) =>
// 						msg.id === message.id ? { ...msg, status: "failed" } : msg
// 					)
// 				);
// 			}
// 		},
// 		[isConnected]
// 	);

// 	const sendTypingIndicator = useCallback(
// 		(receiverId, isTyping) => {
// 			if (isConnected) {
// 				websocketService.sendTyping(receiverId, isTyping);
// 			}
// 		},
// 		[isConnected]
// 	);

// 	const markAsRead = useCallback(async (messageIds) => {
// 		try {
// 			await chatApi.markAsRead(messageIds);
// 			setUnreadCount((prev) => Math.max(0, prev - messageIds.length));
// 			setMessages((prev) =>
// 				prev.map((msg) =>
// 					messageIds.includes(msg.id) ? { ...msg, status: "read" } : msg
// 				)
// 			);
// 		} catch (error) {
// 			console.error("Failed to mark as read:", error);
// 		}
// 	}, []);

// 	const deleteMessage = useCallback(async (messageId) => {
// 		try {
// 			await chatApi.deleteMessage(messageId);
// 			setMessages((prev) => prev.filter((msg) => msg.id !== messageId));
// 		} catch (error) {
// 			console.error("Failed to delete message:", error);
// 		}
// 	}, []);

// 	const clearNotification = useCallback(() => {
// 		setNotification(null);
// 	}, []);

// 	// Initialize WebSocket connection
// 	useEffect(() => {
// 		const connectWebSocket = async () => {
// 			try {
// 				console.log("Attempting WebSocket connection...");

// 				await websocketService.connect(
// 					handleNewMessage,
// 					handleOnlineUsersUpdate,
// 					handleTypingUpdate
// 				);

// 				setIsConnected(true);
// 				setConnectionError(null);
// 				console.log("✅ WebSocket connected successfully");

// 				// Load initial data
// 				loadInitialData();
// 			} catch (error) {
// 				console.error("WebSocket connection failed:", error);
// 				setIsConnected(false);
// 				setConnectionError(error.message);

// 				// Still load data from API/mock
// 				loadInitialData();

// 				// Try to reconnect after 5 seconds
// 				setTimeout(() => {
// 					console.log("Attempting reconnection...");
// 					connectWebSocket();
// 				}, 5000);
// 			}
// 		};

// 		connectWebSocket();

// 		return () => {
// 			websocketService.disconnect();
// 		};
// 	}, [handleNewMessage, handleOnlineUsersUpdate, handleTypingUpdate]);

// 	const loadInitialData = async () => {
// 		try {
// 			const [chatUsers, unread, recentMessages] = await Promise.all([
// 				chatApi.getChatUsers(),
// 				chatApi.getUnreadCount(),
// 				chatApi.getRecentMessages(),
// 			]);

// 			setUsers(chatUsers);
// 			setUnreadCount(unread);
// 			setMessages(recentMessages);
// 			setOnlineUsers(chatUsers.filter((user) => user.online).length);
// 		} catch (error) {
// 			console.error("Failed to load initial data:", error);
// 		}
// 	};

// 	const loadMessages = async (userId) => {
// 		try {
// 			const messages = await chatApi.getMessages(userId);
// 			setMessages(messages);
// 			setActiveUser(users.find((u) => u.id === userId));
// 		} catch (error) {
// 			console.error("Failed to load messages:", error);
// 		}
// 	};

// 	const value = {
// 		// State
// 		messages,
// 		unreadCount,
// 		onlineUsers,
// 		activeUser,
// 		isConnected,
// 		isTyping,
// 		users,
// 		notification,
// 		connectionError,

// 		// Actions
// 		setActiveUser,
// 		sendMessage,
// 		sendTypingIndicator,
// 		markAsRead,
// 		deleteMessage,
// 		clearNotification,
// 		loadMessages,
// 	};

// 	return (
// 		<ChatContext.Provider value={value}>
// 			{children}

// 			{/* Connection Status Indicator */}
// 			{connectionError && (
// 				<div className="fixed top-4 left-1/2 transform -translate-x-1/2 z-50 bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-2 rounded shadow-lg">
// 					<div className="flex items-center">
// 						<span className="mr-2">⚠️</span>
// 						<span>WebSocket: {connectionError}</span>
// 						<button
// 							onClick={() => window.location.reload()}
// 							className="ml-4 text-sm bg-yellow-500 hover:bg-yellow-600 text-white px-2 py-1 rounded"
// 						>
// 							Retry
// 						</button>
// 					</div>
// 				</div>
// 			)}

// 			{/* In-app Notification */}
// 			{notification && (
// 				<div className="fixed top-16 right-4 z-50 w-80 bg-white rounded-lg shadow-xl border border-green-200 p-4 animate-slide-in">
// 					<div className="flex justify-between items-start">
// 						<div className="flex items-start">
// 							<div className="h-10 w-10 bg-green-100 rounded-full flex items-center justify-center mr-3">
// 								<span className="text-green-600 font-bold">💬</span>
// 							</div>
// 							<div>
// 								<h4 className="font-bold text-gray-800">
// 									{notification.sender}
// 								</h4>
// 								<p className="text-sm text-gray-600 mt-1">
// 									{notification.message}
// 								</p>
// 								<p className="text-xs text-gray-500 mt-2">
// 									{new Date(notification.timestamp).toLocaleTimeString("bn-BD")}
// 								</p>
// 							</div>
// 						</div>
// 						<button
// 							onClick={clearNotification}
// 							className="text-gray-400 hover:text-gray-600"
// 						>
// 							✕
// 						</button>
// 					</div>
// 				</div>
// 			)}
// 		</ChatContext.Provider>
// 	);
// };

import React, {
	createContext,
	useContext,
	useState,
	useEffect,
	useCallback,
} from "react";
import websocketService from "../utils/websocketService";
import { chatApi } from "../utils/chatApi";

const ChatContext = createContext();

export { ChatContext };

export const ChatProvider = ({ children, currentUserId = 1 }) => {
	const [messages, setMessages] = useState([]);
	const [conversations, setConversations] = useState([]);
	const [unreadCount, setUnreadCount] = useState(0);
	const [activeConversation, setActiveConversation] = useState(null);
	const [onlineUsers, setOnlineUsers] = useState(new Set());
	const [isConnected, setIsConnected] = useState(false);
	const [isConnecting, setIsConnecting] = useState(false);

	// Connect to WebSocket
	const connectWebSocket = useCallback(async () => {
		if (isConnecting || isConnected) {
			console.log("Already connected or connecting");
			return;
		}

		setIsConnecting(true);
		console.log("Attempting to connect WebSocket for user:", currentUserId);

		try {
			await websocketService.connect(currentUserId);
			setIsConnected(true);
			console.log("WebSocket connected successfully");

			// Subscribe to personal messages
			websocketService.subscribe(
				`/user/${currentUserId}/queue/messages`,
				handleNewMessage
			);

			// Subscribe to online status updates
			websocketService.subscribe(`/topic/online`, handleOnlineStatusUpdate);

			// Send online status after connection is stable
			setTimeout(() => {
				sendOnlineStatus(true);
			}, 1500);
		} catch (error) {
			console.error("WebSocket connection failed:", error);
			setIsConnected(false);

			// Retry connection after delay
			setTimeout(() => {
				setIsConnecting(false);
				connectWebSocket();
			}, 3000);
		} finally {
			setIsConnecting(false);
		}
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, [currentUserId]); // Only depend on currentUserId

	// Load unread count - define early (used by other functions)
	const loadUnreadCount = useCallback(async () => {
		try {
			const count = await chatApi.getUnreadCount(currentUserId);
			setUnreadCount(count);
		} catch (error) {
			console.error("Error loading unread count:", error);
		}
	}, [currentUserId]);

	// Load recent conversations - define early (used by other functions)
	const loadRecentConversations = useCallback(async () => {
		try {
			console.log("📥 loadRecentConversations called for user:", currentUserId);
			const allMessages = await chatApi.getRecentConversations(currentUserId);
			console.log("📥 All messages received from API:", allMessages);

			// Group messages by conversation partner and keep only the latest message
			const conversationMap = new Map();

			allMessages.forEach((msg) => {
				// Determine the conversation partner
				const partnerId =
					msg.senderId === currentUserId ? msg.receiverId : msg.senderId;
				const partnerName =
					msg.senderId === currentUserId ? msg.receiverName : msg.senderName;
				const partnerRole =
					msg.senderId === currentUserId ? msg.receiverRole : msg.senderRole;

				console.log("🔄 Processing message:", {
					msgId: msg.id,
					senderId: msg.senderId,
					senderName: msg.senderName,
					receiverId: msg.receiverId,
					receiverName: msg.receiverName,
					currentUserId,
					calculatedPartnerId: partnerId,
					calculatedPartnerName: partnerName,
					partnerRole
				});

				// Create a unique key for this conversation
				const conversationKey = `${Math.min(
					currentUserId,
					partnerId
				)}-${Math.max(currentUserId, partnerId)}`;

				// Keep only the latest message for each conversation
				if (
					!conversationMap.has(conversationKey) ||
					new Date(msg.createdAt) >
						new Date(conversationMap.get(conversationKey).createdAt)
				) {
					conversationMap.set(conversationKey, {
						...msg,
						id: partnerId, // Use partner ID as the conversation ID
						name: partnerName, // Add name field for ChatUserList
						partnerId,
						partnerName,
						lastMessage: msg.content,
						timestamp: msg.createdAt,
						unread: msg.read ? 0 : 1, // Mark as unread if not read
					});
				}
			});

			// Convert map to array and sort by most recent
			const recentConversations = Array.from(conversationMap.values()).sort(
				(a, b) => new Date(b.createdAt) - new Date(a.createdAt)
			);

			console.log(
				"📥 Grouped conversations (latest message per partner):",
				recentConversations
			);
			setConversations(recentConversations);
			console.log("✅ setConversations called with grouped data");
		} catch (error) {
			console.error("Error loading recent conversations:", error);
		}
	}, [currentUserId]);

	// Handle new message received via WebSocket
	const handleNewMessage = useCallback(
		(message) => {
			console.log("📩 New message received via WebSocket:", message);

			setMessages((prev) => {
				// Avoid duplicates - check by ID
				const exists = prev.some((m) => m.id === message.id);
				if (exists) {
					console.log(
						"⚠️ Message already exists in state, skipping duplicate:",
						message.id
					);
					return prev;
				}
				console.log("✅ New message added to state");
				return [...prev, message];
			});

			// Update unread count if message is not from current user
			if (message.senderId !== currentUserId && !message.read) {
				setUnreadCount((prev) => prev + 1);

				// Show browser notification
				if ("Notification" in window && Notification.permission === "granted") {
					new Notification("নতুন বার্তা", {
						body: `${message.senderName || "কেউ একজন"}: ${
							message.content?.substring(0, 50) || "নতুন বার্তা"
						}`,
						icon: "/favicon.ico",
					});
				} else if (
					"Notification" in window &&
					Notification.permission !== "denied"
				) {
					Notification.requestPermission();
				}
			}

			// Update conversations list
			loadRecentConversations().catch((err) => {
				console.error("Failed to load recent conversations:", err);
			});
		},
		[currentUserId, loadRecentConversations]
	);

	// Handle online status updates
	const handleOnlineStatusUpdate = useCallback((status) => {
		console.log("🔔 Online status update received:", status);

		// Extract userId and isOnline from the notification
		const userId = status.userId || status.senderId;
		const isOnline = status.isOnline !== undefined ? status.isOnline : status.online;
		
		console.log("👤 Processing online status: userId =", userId, ", isOnline =", isOnline);

		if (userId) {
			setOnlineUsers((prev) => {
				const newSet = new Set(prev);
				if (isOnline) {
					newSet.add(userId);
					console.log("✅ User", userId, "is now ONLINE. Online users:", Array.from(newSet));
				} else {
					newSet.delete(userId);
					console.log("❌ User", userId, "is now OFFLINE. Online users:", Array.from(newSet));
				}
				return newSet;
			});
		}
	}, []);

	// Send a message
	const sendMessage = useCallback(
		async (
			receiverId,
			content,
			type = "TEXT",
			senderName = "Current User",
			receiverName = "User",
			senderRole = "User",
			receiverRole = "User"
		) => {
			try {
				const messageDto = {
					senderId: currentUserId,
					senderName: senderName,
					senderRole: senderRole,
					receiverId: receiverId,
					receiverName: receiverName,
					receiverRole: receiverRole,
					content: content,
					messageType: type,
				};

				console.log("📤 Message DTO being sent to backend:", messageDto);

				// Save message via REST API first
				const savedMessage = await chatApi.sendMessage(messageDto);
				console.log("📤 ✅ Message saved via API:", savedMessage);

				// Add to local messages (optimistic update)
				setMessages((prev) => {
					// Avoid duplicates
					const exists = prev.some((m) => m.id === savedMessage.id);
					if (exists) return prev;
					return [...prev, savedMessage];
				});
				console.log("📤 Message added to local state");

				// Reload conversations to update inbox - WAIT for it to complete
				console.log("📤 About to reload conversations...");
				await loadRecentConversations();
				console.log("📤 Conversations reloaded!");

				return savedMessage;
			} catch (error) {
				console.error("❌ Error sending message:", error);
				throw error;
			}
		},
		[currentUserId, loadRecentConversations]
	);

	// Send online status
	const sendOnlineStatus = useCallback(
		(isOnline) => {
			if (!websocketService.isConnected()) {
				// Silently return - this can happen during connection setup or cleanup
				return;
			}

			try {
				websocketService.sendMessage("/app/chat.updateOnlineStatus", {
					userId: currentUserId,
					isOnline: isOnline,
				});
				console.log("Online status sent:", isOnline);
			} catch (error) {
				console.error("Error sending online status:", error);
			}
		},
		[currentUserId]
	);

	// Load conversation with a specific user
	const loadConversation = useCallback(
		async (currentUserId, userId) => {
			try {
				console.log(
					"📩 Loading conversation between",
					currentUserId,
					"and",
					userId
				);
				const conversationMessages = await chatApi.getConversation(
					currentUserId,
					userId
				);

				console.log(
					`📩 Loaded ${conversationMessages.length} messages from API:`,
					conversationMessages
				);

				// Always set the messages from database
				setMessages(conversationMessages);
				console.log("✅ setMessages called, messages state updated");
				setActiveConversation(userId);

				// Mark messages as read
				const unreadMessageIds = conversationMessages
					.filter((m) => m.receiverId === currentUserId && !m.read)
					.map((m) => m.id);

				if (unreadMessageIds.length > 0) {
					console.log(
						`📩 Marking ${unreadMessageIds.length} messages as read...`
					);
					await chatApi.markMultipleAsRead(unreadMessageIds);
					loadUnreadCount();
				}
			} catch (error) {
				console.error("Error loading conversation:", error);
			}
		},
		[loadUnreadCount]
	);

	// Mark message as read
	const markAsRead = useCallback(
		async (messageId) => {
			try {
				await chatApi.markAsRead(messageId);
				setMessages((prev) =>
					prev.map((m) => (m.id === messageId ? { ...m, read: true } : m))
				);
				loadUnreadCount();
			} catch (error) {
				console.error("Error marking message as read:", error);
			}
		},
		[loadUnreadCount]
	);

	// Delete message
	const deleteMessage = useCallback(async (messageId) => {
		try {
			await chatApi.deleteMessage(messageId);
			setMessages((prev) => prev.filter((m) => m.id !== messageId));
		} catch (error) {
			console.error("Error deleting message:", error);
		}
	}, []);

	// Initialize on mount
	useEffect(() => {
		console.log("ChatContext initializing...");

		// Load initial data
		loadRecentConversations();
		loadUnreadCount();

		// 🔥 Connect WebSocket (replaces polling)
		connectWebSocket();

		// Cleanup on unmount
		return () => {
			console.log("ChatContext cleanup...");
			sendOnlineStatus(false);
			websocketService.disconnect();
		};
		// eslint-disable-next-line react-hooks/exhaustive-deps
	}, []); // Run only once on mount

	const value = {
		messages,
		conversations,
		unreadCount,
		activeConversation,
		onlineUsers,
		isConnected,
		sendMessage,
		loadConversation,
		loadRecentConversations,
		markAsRead,
		deleteMessage,
		setActiveConversation,
	};

	return <ChatContext.Provider value={value}>{children}</ChatContext.Provider>;
};

export const useChat = () => {
	const context = useContext(ChatContext);
	if (!context) {
		throw new Error("useChat must be used within ChatProvider");
	}
	return context;
};
