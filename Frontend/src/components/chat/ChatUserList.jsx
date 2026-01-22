import React, { useState, useContext, useEffect } from "react";
import {
	Search,
	Filter,
	UserPlus,
	MoreVertical,
	Phone,
	Video,
	Mail,
} from "lucide-react";
import { ChatContext } from "../../context/ChatContext";
import { useAuth } from "../../context/AuthContext";

const ChatUserList = ({ onSelectUser, activeUserId }) => {
	const [searchTerm, setSearchTerm] = useState("");
	const [filter, setFilter] = useState("all"); // all, online, unread
	const { conversations, loadRecentConversations, onlineUsers } = useContext(ChatContext);
	const { user: currentUser } = useAuth(); // Get current user

	// Load conversations on mount
	useEffect(() => {
		console.log("📋 ChatUserList mounting, loading conversations...");
		loadRecentConversations();
	}, [loadRecentConversations]);

	useEffect(() => {
		console.log("📋 Conversations updated in ChatUserList:", conversations);
	}, [conversations]);

	const users = [
		{
			id: 1,
			name: "ডা. আলী আহমেদ",
			role: "কৃষি বিশেষজ্ঞ",
			online: true,
			lastMessage: "আপনার ফসলের ছবি পাঠালাম",
			timestamp: "10:30 AM",
			unread: 2,
			typing: false,
		},
		{
			id: 2,
			name: "সুমন সরকার",
			role: "বাজার বিশেষজ্ঞ",
			online: true,
			lastMessage: "আজ ধানের দাম বেড়েছে",
			timestamp: "09:45 AM",
			unread: 0,
			typing: true,
		},
		{
			id: 3,
			name: "ডা. রহিমা খাতুন",
			role: "ফসল রোগ বিশেষজ্ঞ",
			online: false,
			lastMessage: "ওষুধ প্রয়োগের নিয়ম",
			timestamp: "Yesterday",
			unread: 1,
			typing: false,
		},
		{
			id: 4,
			name: "করিম উদ্দিন",
			role: "কৃষক",
			online: true,
			lastMessage: "সার কিনতে হবে",
			timestamp: "2 days ago",
			unread: 0,
			typing: false,
		},
		{
			id: 5,
			name: "কৃষি বিভাগ হেল্পলাইন",
			role: "অফিসিয়াল",
			online: true,
			lastMessage: "সেবা নম্বর: 333",
			timestamp: "Week ago",
			unread: 0,
			typing: false,
		},
	];

	// Merge conversations with users - conversations have actual messages, users are fallback
	let displayUsers = [];

	console.log("🔍 Current User:", currentUser);
	console.log("🔍 Current User ID:", currentUser?.id, "Type:", typeof currentUser?.id);
	console.log("🔍 Conversations:", conversations);
	console.log("🟢 Online Users Set:", Array.from(onlineUsers));

	if (conversations && conversations.length > 0) {
		// Filter out current user and ADMIN users from conversations
		const filteredConversations = conversations.filter((conv) => {
			const currentUserId = Number(currentUser?.id); // Ensure it's a number
			const convId = conv?.id;
			const partnerId = conv?.partnerId;
			const senderId = Number(conv?.senderId);
			const receiverId = Number(conv?.receiverId);
			const senderRole = conv?.senderRole;
			const receiverRole = conv?.receiverRole;
			
			// Determine the partner (the other person in conversation)
			const actualPartnerId = senderId === currentUserId ? receiverId : senderId;
			const actualPartnerRole = senderId === currentUserId ? receiverRole : senderRole;
			
			// Check if partner is ADMIN
			const isPartnerAdmin = 
				actualPartnerRole === "ADMIN" || 
				actualPartnerRole === "Admin" || 
				actualPartnerRole === "অ্যাডমিন";

			console.log("🔍 Filtering conversation:", {
				convId,
				senderId,
				receiverId,
				currentUserId,
				actualPartnerId,
				actualPartnerRole,
				isPartnerAdmin,
				isSelf: actualPartnerId === currentUserId,
				shouldInclude: actualPartnerId !== currentUserId && !isPartnerAdmin
			});

			// Only include if: 
			// 1. Partner is NOT current user 
			// 2. Partner is NOT ADMIN
			return actualPartnerId !== currentUserId && !isPartnerAdmin;
		});
		console.log("✅ Filtered Conversations (after removing self & ADMIN):", filteredConversations);
		
		// Add online status to conversations
		displayUsers = filteredConversations.map(conv => {
			const partnerId = Number(conv.partnerId || conv.id);
			const isOnline = onlineUsers.has(partnerId);
			console.log("🟢 Setting online status for partner", partnerId, ":", isOnline, "| onlineUsers:", Array.from(onlineUsers));
			return {
				...conv,
				online: isOnline
			};
		});

		console.log("✅ Display users set (conversations only, no AVAILABLE_USERS):", displayUsers.length);
	} else {
		// No conversations yet
		console.log("🔍 No conversations found");
		displayUsers = [];
	}

	console.log("📋 displayUsers (final):", displayUsers.length, displayUsers);
	console.log("🟢 Online count:", displayUsers.filter(u => u.online).length);
	console.log("👥 User names in display list:", displayUsers.map(u => ({ id: u.id, name: u.name, partnerName: u.partnerName })));
	console.log("🔍 Current user fullName:", currentUser?.fullName);

	const filteredUsers = displayUsers.filter((user) => {
		// Safety check for undefined user properties
		if (!user || !user.name) return false;

		const matchesSearch =
			user.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
			(user.role && user.role.toLowerCase().includes(searchTerm.toLowerCase()));

		if (filter === "online") return matchesSearch && user.online;
		if (filter === "unread") return matchesSearch && user.unread > 0;
		return matchesSearch;
	});

	return (
		<div className="w-full md:w-96 lg:w-[420px] border-r border-gray-200 bg-white flex flex-col h-full shadow-sm">
			{/* Header with Modern Styling */}
			<div className="p-4 border-b border-gray-100 bg-gradient-to-b from-white to-gray-50">
				<div className="flex items-center justify-between mb-4">
					<h1 className="text-2xl font-bold text-gray-900">📨 বার্তা</h1>
					<button className="p-2.5 hover:bg-blue-100 rounded-full transition-all hover:scale-110 text-blue-600">
						<UserPlus className="h-6 w-6" />
					</button>
				</div>

				{/* Search with Enhanced Styling */}
				<div className="relative mb-3">
					<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5 pointer-events-none" />
					<input
						type="text"
						placeholder="নাম বা সংবাদ খুঁজুন..."
						value={searchTerm}
						onChange={(e) => setSearchTerm(e.target.value)}
						className="w-full pl-10 pr-4 py-2.5 bg-gray-100 border-0 rounded-full text-sm focus:outline-none focus:bg-gray-200 focus:ring-2 focus:ring-blue-400 transition-all font-medium"
					/>
				</div>

				{/* Filters */}
				<div className="flex space-x-1.5 overflow-x-auto pb-2">
					<button
						onClick={() => setFilter("all")}
						className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
							filter === "all"
								? "bg-blue-600 text-white shadow-md"
								: "bg-gray-100 text-gray-700 hover:bg-gray-200"
						}`}
					>
						সব
					</button>
					<button
						onClick={() => setFilter("online")}
						className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
							filter === "online"
								? "bg-green-600 text-white shadow-md"
								: "bg-gray-100 text-gray-700 hover:bg-gray-200"
						}`}
					>
						🟢 অনলাইন
					</button>
					<button
						onClick={() => setFilter("unread")}
						className={`px-4 py-1.5 rounded-full text-sm font-bold whitespace-nowrap transition-all ${
							filter === "unread"
								? "bg-orange-600 text-white shadow-md"
								: "bg-gray-100 text-gray-700 hover:bg-gray-200"
						}`}
					>
						📌 অপঠিত
					</button>
					<button className="p-1.5 hover:bg-gray-100 rounded-full transition-all">
						<Filter className="h-5 w-5 text-gray-600" />
					</button>
				</div>
			</div>

			{/* User List */}
			<div className="flex-1 overflow-y-auto">
				{filteredUsers.length === 0 ? (
					<div className="p-8 text-center text-gray-500">
						<p>কোন ব্যবহারকারী খুঁজে পাওয়া যায়নি</p>
					</div>
				) : (
					filteredUsers.map((user) => (
						<div
							key={user.id}
							onClick={() => onSelectUser(user.id)}
							className={`p-4 border-b hover:bg-blue-50 cursor-pointer transition-all duration-200 ${
								activeUserId === user.id
									? "bg-blue-100 border-l-4 border-l-blue-600 shadow-sm"
									: "hover:shadow-md"
							}`}
						>
							<div className="flex items-start gap-3">
								{/* Avatar with Status */}
								<div className="relative flex-shrink-0">
									<div
										className={`h-14 w-14 rounded-full flex items-center justify-center text-white font-bold text-lg shadow-md transition-transform hover:scale-110 ${
											user.online
												? "bg-gradient-to-br from-green-400 to-emerald-500"
												: "bg-gradient-to-br from-gray-400 to-gray-600"
										}`}
									>
										{user.name.charAt(0)}
									</div>
									<div
										className={`absolute bottom-0 right-0 h-4 w-4 rounded-full border-3 border-white shadow-md ${
											user.online ? "bg-green-500 animate-pulse" : "bg-gray-400"
										}`}
									/>
								</div>

								{/* User Info */}
								<div className="flex-1 min-w-0">
									<div className="flex justify-between items-start gap-2">
										<div className="flex-1 min-w-0">
											<h3 className="font-bold text-gray-900 truncate text-base">
												{user.name}
											</h3>
											<p className="text-xs text-gray-500 font-medium">{user.role}</p>
										</div>
										<div className="flex items-center gap-1 flex-shrink-0">
											<span className="text-xs text-gray-500 font-semibold">
												{user.timestamp}
											</span>
											<button className="p-1.5 hover:bg-gray-200 rounded-full transition-all">
												<MoreVertical className="h-4 w-4 text-gray-500" />
											</button>
										</div>
									</div>

									<div className="mt-2 flex items-center justify-between gap-2">
										<p
											className={`text-sm truncate line-clamp-1 ${
												user.unread > 0
													? "font-semibold text-gray-900"
													: "text-gray-600"
											}`}
										>
											{user.typing ? (
												<span className="text-blue-600 italic font-semibold">
													✏️ টাইপ করছেন...
												</span>
											) : (
												user.lastMessage
											)}
										</p>
										{user.unread > 0 && (
											<span className="bg-blue-600 text-white text-xs font-bold rounded-full h-6 w-6 flex items-center justify-center shadow-md">
												{user.unread}
											</span>
										)}
									</div>
								</div>
							</div>

							{/* Action Buttons (on hover) */}
							<div className="flex justify-end gap-1 mt-2 opacity-0 hover:opacity-100 transition-opacity">
								<button className="p-2 hover:bg-blue-100 rounded-full transition-colors">
									<Phone className="h-4 w-4 text-blue-600" />
								</button>
								<button className="p-2 hover:bg-blue-100 rounded-full transition-colors">
									<Video className="h-4 w-4 text-blue-600" />
								</button>
								<button className="p-1 hover:bg-green-100 rounded">
									<Mail className="h-4 w-4 text-green-600" />
								</button>
							</div>
						</div>
					))
				)}
			</div>

			{/* Footer Stats */}
			<div className="p-3 border-t bg-gray-50">
				<div className="flex items-center justify-between text-sm text-gray-600">
					<div className="flex items-center">
						<div className="h-2 w-2 bg-green-500 rounded-full mr-2"></div>
						<span>অনলাইন: {displayUsers.filter((u) => u.online).length} জন</span>
					</div>
					<div>মোট: {displayUsers.length} জন</div>
				</div>
			</div>
		</div>
	);
};

export default ChatUserList;
