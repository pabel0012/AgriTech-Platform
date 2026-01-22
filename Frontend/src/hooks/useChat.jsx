import { useContext } from "react";
import { ChatContext } from "../context/ChatContext";

export const useChat = () => {
	const context = useContext(ChatContext);

	if (!context) {
		throw new Error("useChat must be used within ChatProvider");
	}

	const {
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
	} = context;

	// Send text message
	const sendTextMessage = (text, receiverId) => {
		return sendMessage(receiverId, text, "TEXT");
	};

	// Send file message
	const sendFileMessage = async (file, receiverId) => {
		const formData = new FormData();
		formData.append("file", file);
		formData.append("receiverId", receiverId);

		try {
			// Upload file first
			const uploadResponse = await fetch("/api/chat/upload", {
				method: "POST",
				body: formData,
			});

			const { fileUrl, fileName } = await uploadResponse.json();

			// Send message with file
			return sendMessage(receiverId, `📎 ${fileName} ${fileUrl}`, "FILE");
		} catch (error) {
			console.error("Failed to send file:", error);
			throw error;
		}
	};

	// Mark conversation as read
	const markConversationAsRead = (userId) => {
		const unreadMessageIds = messages
			.filter((msg) => msg.senderId === userId && !msg.read)
			.map((msg) => msg.id);

		if (unreadMessageIds.length > 0) {
			unreadMessageIds.forEach((id) => markAsRead(id));
		}
	};

	// Get unread count for specific user
	const getUnreadCountForUser = (userId) => {
		return messages.filter((msg) => msg.senderId === userId && !msg.read)
			.length;
	};

	// Get last message for user
	const getLastMessageForUser = (userId) => {
		const userMessages = messages
			.filter((msg) => msg.senderId === userId || msg.receiverId === userId)
			.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp));

		return userMessages[0];
	};

	// Search messages
	const searchMessages = (query) => {
		return messages.filter((msg) =>
			msg.content?.toLowerCase().includes(query.toLowerCase())
		);
	};

	// Filter messages by user
	const getMessagesWithUser = (userId) => {
		return messages
			.filter((msg) => msg.senderId === userId || msg.receiverId === userId)
			.sort((a, b) => new Date(a.timestamp) - new Date(b.timestamp));
	};

	// Format message time
	const formatMessageTime = (timestamp) => {
		const date = new Date(timestamp);
		const now = new Date();
		const diff = now - date;

		if (diff < 60000) return "Just now";
		if (diff < 3600000) return `${Math.floor(diff / 60000)} minutes ago`;
		if (diff < 86400000)
			return date.toLocaleTimeString("bn-BD", {
				hour: "2-digit",
				minute: "2-digit",
			});
		if (diff < 604800000)
			return date.toLocaleDateString("bn-BD", { weekday: "short" });
		return date.toLocaleDateString("bn-BD");
	};

	// Get online status for user
	const getUserStatus = (userId) => {
		return onlineUsers.has(userId);
	};

	return {
		// State
		messages,
		conversations,
		unreadCount,
		activeUser: activeConversation,
		activeConversation,
		isConnected,
		onlineUsers,

		// Actions
		setActiveUser: setActiveConversation,
		sendTextMessage,
		sendFileMessage,
		markConversationAsRead,
		deleteMessage,
		loadMessages: loadConversation,
		loadConversation,
		loadRecentConversations,

		// Utility functions
		getUnreadCountForUser,
		getLastMessageForUser,
		searchMessages,
		getMessagesWithUser,
		formatMessageTime,
		getUserStatus,
	};
};
