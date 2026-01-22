import React, { useState, useRef, useEffect, useContext } from "react";
import {
	ArrowLeft,
	Phone,
	Video,
	MoreVertical,
	Search,
	Users,
	Paperclip,
	Smile,
	Send,
	Mic,
	Image as ImageIcon,
	File,
	Download,
	X,
	Mail,
	Star,
	MessageCircle,
} from "lucide-react";
import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";
import { ChatContext } from "../../context/ChatContext";
import { useAuth } from "../../context/AuthContext";
import { useNavigate, useParams } from "react-router-dom";
import { getUserById } from "../../utils/authApi";

const ChatBox = ({ onBack }) => {
	const { userId } = useParams();
	const navigate = useNavigate();
	const { user: currentUser } = useAuth(); // Get current logged-in user
	const {
		sendMessage,
		messages,
		activeConversation,
		loadConversation,
		deleteMessage,
	} = useContext(ChatContext);
	const [showAttachMenu, setShowAttachMenu] = useState(false);
	const [showEmojiPicker, setShowEmojiPicker] = useState(false);
	const [showUserInfo, setShowUserInfo] = useState(false);
	const [searchTerm, setSearchTerm] = useState("");
	const [chatUser, setChatUser] = useState(null);
	const [loadingChatUser, setLoadingChatUser] = useState(true);
	const messagesEndRef = useRef(null);
	const fileInputRef = useRef(null);

	// Handle back navigation
	const handleBack = () => {
		if (onBack) {
			onBack();
		} else {
			navigate("/chat");
		}
	};

	// Load conversation when userId changes
	useEffect(() => {
		if (userId) {
			loadConversation(currentUser?.id, parseInt(userId));

			// Load chat user data from API
			setLoadingChatUser(true);
			getUserById(parseInt(userId))
				.then((result) => {
					if (result.success) {
						console.log("✅ Chat user loaded:", result.data);
						setChatUser({
							id: result.data.id,
							name: result.data.fullName,
							role:
								result.data.role === "FARMER"
									? "কৃষক"
									: result.data.role === "EXPERT"
									? "কৃষি বিশেষজ্ঞ"
									: result.data.role === "ADMIN"
									? "অ্যাডমিন"
									: result.data.role,
							email: result.data.email,
							online: true,
							lastSeen: "এখন অনলাইন",
							phone: "+880 1712-345678",
							expertise: ["ধান চাষ", "সার ব্যবস্থাপনা", "রোগ দমন"],
							rating: 4.8,
							totalChats: 342,
						});
					} else {
						console.warn("⚠️ Failed to load chat user:", result.error);
					}
				})
				.catch((err) => {
					console.error("❌ Error loading chat user:", err);
				})
				.finally(() => {
					setLoadingChatUser(false);
				});
		}
	}, [userId, loadConversation]);

	// Get current user name from auth context
	const currentUserName = currentUser?.fullName || currentUser?.name || "আপনি";
	const currentUserRole = currentUser?.role || "কৃষক";

	// Sort messages by timestamp (oldest first)
	const sortedMessages = [...messages].sort(
		(a, b) =>
			new Date(a.createdAt || a.timestamp) -
			new Date(b.createdAt || b.timestamp)
	);

	const filteredMessages = sortedMessages.filter((msg) =>
		msg.content?.toLowerCase().includes(searchTerm.toLowerCase())
	);

	const handleSendMessage = async (text) => {
		if (!text.trim() || !chatUser) return;

		try {
			console.log("📨 Sending message...");
			console.log("   Sender Name:", currentUserName);
			console.log("   Sender Role:", currentUserRole);
			console.log("   Receiver Name:", chatUser.name);
			console.log("   Receiver Role:", chatUser.role);
			console.log("   Auth User Data:", currentUser);

			await sendMessage(
				parseInt(userId),
				text,
				"TEXT",
				currentUserName,
				chatUser.name,
				currentUserRole,
				chatUser.role
			);
			console.log("✅ Message sent successfully");
		} catch (error) {
			console.error("❌ Failed to send message:", error);
		}
	};

	const handleFileUpload = (event) => {
		const files = event.target.files;
		Array.from(files).forEach((file) => {
			console.log("Uploading file:", file.name);
			// Handle file upload logic
		});
		setShowAttachMenu(false);
	};

	const scrollToBottom = () => {
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	};

	useEffect(() => {
		scrollToBottom();
		console.log("📨 ChatBox rendered with messages:", messages);
	}, [messages]);

	// 🔥 Load conversation when user ID changes (WebSocket will handle updates)
	useEffect(() => {
		if (userId && currentUser?.id) {
			console.log("📥 Loading conversation for user:", userId);
			loadConversation(currentUser?.id, parseInt(userId)).catch((err) => {
				console.error("Failed to load conversation:", err);
			});
		}
	}, [userId, currentUser?.id, loadConversation]);

	return (
		<div className="flex flex-col h-full bg-[#f0f2f5]">
			{/* Loading state */}
			{loadingChatUser && (
				<div className="flex items-center justify-center h-full">
					<div className="text-center">
						<div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
						<p className="text-gray-600">কথোপকথন লোড হচ্ছে...</p>
					</div>
				</div>
			)}
			{/* Chat content */}
			{!loadingChatUser && chatUser && (
				<>
					{/* Chat Header - Enhanced Messenger Style with Back Button */}
				<div className="bg-white px-4 py-3 flex items-center justify-between shadow-md border-b-2 border-gray-100">
					<div className="flex items-center flex-1 min-w-0">
						{/* Back Button - Always Visible */}
						<button
							onClick={handleBack}
							className="mr-3 p-2.5 hover:bg-blue-100 rounded-full transition-all duration-200 hover:scale-110 flex-shrink-0 text-blue-600"
							title="ইনবক্সে ফিরে যান"
						>
							<ArrowLeft className="h-6 w-6" />
						</button>

						{/* User Info - Shows Chat Partner (not logged-in user) */}
						<div
							className="flex items-center cursor-pointer hover:bg-gray-50 rounded-xl p-2.5 flex-1 min-w-0 transition-colors duration-200"
							onClick={() => setShowUserInfo(true)}
						>
							<div className="relative flex-shrink-0">
									<div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold shadow-lg text-lg">
										{chatUser?.name?.charAt(0) || "?"}
									</div>
									<div className={`absolute -bottom-0.5 -right-0.5 h-4 w-4 rounded-full border-[3px] border-white shadow-sm ${
										chatUser?.online ? "bg-green-500 animate-pulse" : "bg-gray-400"
									}`}></div>
								</div>

								<div className="ml-3 flex-1 min-w-0">
									<h2 className="font-bold text-gray-900 text-base truncate">
										{chatUser?.name || "ব্যবহারকারী"}
									</h2>
									<p className="text-xs font-medium flex items-center gap-1">
										{chatUser?.online ? (
											<><span className="text-green-600">🟢 সক্রিয় আছেন</span></>
										) : (
											<><span className="text-gray-500">সক্রিয় নন</span></>
										)}
									</p>
								</div>
							</div>
						</div>

						{/* Header Actions */}
						<div className="flex items-center space-x-0.5 ml-2">
							<div className="hidden lg:block relative">
								<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
								<input
									type="text"
									placeholder="খুঁজুন..."
									value={searchTerm}
									onChange={(e) => setSearchTerm(e.target.value)}
									className="pl-9 pr-8 py-2 bg-gray-100 rounded-full text-sm w-36 focus:outline-none focus:bg-gray-200 focus:ring-2 focus:ring-blue-200 transition-all"
								/>
								{searchTerm && (
									<button
										onClick={() => setSearchTerm("")}
										className="absolute right-2 top-1/2 transform -translate-y-1/2 hover:bg-gray-300 rounded-full p-1 transition-colors"
									>
										<X className="h-3.5 w-3.5 text-gray-600" />
									</button>
								)}
							</div>

							<button
								className="p-2.5 hover:bg-blue-50 rounded-full text-blue-600 transition-colors"
								title="ফোন কল"
							>
								<Phone className="h-5 w-5" />
							</button>
							<button
								className="hidden sm:block p-2.5 hover:bg-blue-50 rounded-full text-blue-600 transition-colors"
								title="ভিডিও কল"
							>
								<Video className="h-5 w-5" />
							</button>
							<button
								className="hidden md:block p-2.5 hover:bg-gray-100 rounded-full transition-colors"
								title="গ্রুপ তথ্য"
							>
								<Users className="h-5 w-5 text-gray-600" />
							</button>
							<button
								className="p-2.5 hover:bg-gray-100 rounded-full transition-colors"
								title="আরো অপশন"
							>
								<MoreVertical className="h-5 w-5 text-gray-600" />
							</button>
						</div>
					</div>

					{/* Messages Container - Messenger Style */}
				<div className="flex-1 overflow-y-auto p-4 md:p-6 bg-gradient-to-b from-white to-gray-50">
					{/* Date Separator */}
					<div className="text-center my-6">
						<span className="bg-gradient-to-r from-gray-100 to-gray-50 text-gray-600 text-xs px-4 py-2 rounded-full shadow-sm font-bold border border-gray-200">
							📅 আজ, ১৫ জানুয়ারি ২০২৪
							</span>
						</div>

						{/* Messages */}
						<div className="space-y-1.5 messenger-scrollbar">
							{filteredMessages.map((msg, index) => (
								<ChatMessage
									key={msg.id}
									messageId={msg.id}
									message={msg.content || msg.message}
									isOwn={msg.senderName === currentUserName}
									timestamp={msg.createdAt || msg.timestamp}
									status={msg.status || (msg.read ? "read" : "sent")}
									senderName={msg.senderName}
									senderRole={msg.senderRole}
									showAvatar={
										index === 0 ||
										filteredMessages[index - 1]?.senderId !== msg.senderId
									}
									onDelete={() => deleteMessage(msg.id)}
								/>
							))}

							{/* Typing Indicator - Enhanced */}
							{false && (
								<div className="flex items-end gap-2 animate-fade-in pl-2">
									<div className="h-8 w-8 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-md">
										{chatUser.name.charAt(0)}
									</div>
									<div className="bg-gray-100 rounded-2xl px-4 py-3 shadow-md">
										<div className="flex gap-1.5">
											<div
												className="h-2.5 w-2.5 bg-gray-400 rounded-full animate-bounce"
												style={{ animationDelay: "0ms" }}
											></div>
											<div
												className="h-2.5 w-2.5 bg-gray-400 rounded-full animate-bounce"
												style={{ animationDelay: "150ms" }}
											></div>
											<div
												className="h-2.5 w-2.5 bg-gray-400 rounded-full animate-bounce"
												style={{ animationDelay: "300ms" }}
											></div>
										</div>
									</div>
								</div>
							)}

							<div ref={messagesEndRef} />
						</div>
					</div>

					{/* Attachment Menu - Messenger Style */}
					{showAttachMenu && (
						<div className="absolute bottom-20 left-4 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 w-72 animate-slide-up">
							<div className="grid grid-cols-2 gap-3">
								<button
									onClick={() => fileInputRef.current?.click()}
									className="flex flex-col items-center p-4 hover:bg-blue-50 rounded-xl transition-all hover:scale-105 group"
								>
									<div className="h-14 w-14 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-2 shadow-lg group-hover:shadow-xl transition-shadow">
										<ImageIcon className="h-7 w-7 text-white" />
									</div>
									<span className="text-sm font-medium text-gray-700">ছবি</span>
								</button>
								<button className="flex flex-col items-center p-4 hover:bg-purple-50 rounded-xl transition-all hover:scale-105 group">
									<div className="h-14 w-14 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mb-2 shadow-lg group-hover:shadow-xl transition-shadow">
										<File className="h-7 w-7 text-white" />
									</div>
									<span className="text-sm font-medium text-gray-700">
										ফাইল
									</span>
								</button>
								<button className="flex flex-col items-center p-4 hover:bg-pink-50 rounded-xl transition-all hover:scale-105 group">
									<div className="h-14 w-14 bg-gradient-to-br from-pink-500 to-pink-600 rounded-full flex items-center justify-center mb-2 shadow-lg group-hover:shadow-xl transition-shadow">
										<Mic className="h-7 w-7 text-white" />
									</div>
									<span className="text-sm font-medium text-gray-700">
										অডিও
									</span>
								</button>
								<button className="flex flex-col items-center p-4 hover:bg-green-50 rounded-xl transition-all hover:scale-105 group">
									<div className="h-14 w-14 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mb-2 shadow-lg group-hover:shadow-xl transition-shadow">
										<Download className="h-7 w-7 text-white" />
									</div>
									<span className="text-sm font-medium text-gray-700">
										ডকুমেন্ট
									</span>
								</button>
							</div>
						</div>
					)}

					{/* Emoji Picker - Messenger Style */}
					{showEmojiPicker && (
						<div className="absolute bottom-20 right-4 bg-white rounded-2xl shadow-2xl border border-gray-100 p-4 animate-slide-up">
							<div className="grid grid-cols-8 gap-2">
								{[
									"😀",
									"😊",
									"🥰",
									"😂",
									"😎",
									"🤔",
									"👍",
									"👏",
									"🙏",
									"🌾",
									"🌱",
									"💧",
									"💰",
									"📈",
									"🏆",
									"❤️",
								].map((emoji) => (
									<button
										key={emoji}
										className="text-2xl hover:bg-gray-100 rounded-lg p-2 transition-all hover:scale-125"
										onClick={() => {
											// Handle emoji insert
											setShowEmojiPicker(false);
										}}
									>
										{emoji}
									</button>
								))}
							</div>
						</div>
					)}

					{/* User Info Sidebar - Enhanced Design */}
					{showUserInfo && (
						<div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex justify-end animate-fade-in">
							<div className="bg-white w-full md:w-[420px] h-full overflow-y-auto shadow-2xl animate-slide-in-right">
								{/* Header with Gradient */}
								<div className="bg-gradient-to-r from-blue-600 to-purple-600 p-4 text-white">
									<div className="flex justify-between items-center">
										<h3 className="font-bold text-xl">প্রোফাইল তথ্য</h3>
										<button
											onClick={() => setShowUserInfo(false)}
											className="p-2 hover:bg-white/20 rounded-full transition-colors"
										>
											<X className="h-5 w-5" />
										</button>
									</div>
								</div>

								{/* Profile Section */}
								<div className="p-6 bg-gradient-to-b from-blue-50 to-white">
									<div className="text-center">
										<div className="relative inline-block">
											<div className="h-28 w-28 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center text-white text-5xl font-bold mx-auto mb-4 shadow-xl ring-4 ring-white">
												{chatUser.name.charAt(0)}
											</div>
											{chatUser.online && (
												<div className="absolute bottom-4 right-0 h-7 w-7 bg-green-500 rounded-full border-4 border-white shadow-lg"></div>
											)}
										</div>
										<h2 className="text-2xl font-bold text-gray-900 mb-1">
											{chatUser.name}
										</h2>
										<p className="text-blue-600 font-semibold text-base mb-3">
											{chatUser.role}
										</p>
										<div className="inline-flex items-center bg-white px-4 py-2 rounded-full shadow-md">
											<div
												className={`h-2.5 w-2.5 rounded-full mr-2 ${
													chatUser.online
														? "bg-green-500 animate-pulse"
														: "bg-gray-400"
												}`}
											/>
											<span className="text-sm font-medium text-gray-700">
												{chatUser.online
													? "এখন অনলাইন আছেন"
													: `শেষ দেখা: ${chatUser.lastSeen}`}
											</span>
										</div>
									</div>

									{/* Quick Action Buttons */}
									<div className="grid grid-cols-3 gap-3 mt-6">
										<button className="flex flex-col items-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all">
											<div className="h-12 w-12 bg-gradient-to-br from-blue-500 to-blue-600 rounded-full flex items-center justify-center mb-2">
												<Phone className="h-5 w-5 text-white" />
											</div>
											<span className="text-xs font-medium text-gray-700">
												কল
											</span>
										</button>
										<button className="flex flex-col items-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all">
											<div className="h-12 w-12 bg-gradient-to-br from-purple-500 to-purple-600 rounded-full flex items-center justify-center mb-2">
												<Video className="h-5 w-5 text-white" />
											</div>
											<span className="text-xs font-medium text-gray-700">
												ভিডিও
											</span>
										</button>
										<button className="flex flex-col items-center p-4 bg-white rounded-xl shadow-md hover:shadow-lg hover:scale-105 transition-all">
											<div className="h-12 w-12 bg-gradient-to-br from-green-500 to-green-600 rounded-full flex items-center justify-center mb-2">
												<Mail className="h-5 w-5 text-white" />
											</div>
											<span className="text-xs font-medium text-gray-700">
												ইমেইল
											</span>
										</button>
									</div>
								</div>

								{/* Information Cards */}
								<div className="px-6 pb-6 space-y-4">
									{/* Contact Info */}
									<div className="bg-white rounded-xl shadow-md p-5 border border-gray-100">
										<h4 className="font-bold text-gray-900 mb-4 flex items-center">
											<Phone className="h-5 w-5 text-blue-600 mr-2" />
											যোগাযোগের তথ্য
										</h4>
										<div className="space-y-3">
											<div className="flex items-center p-3 bg-blue-50 rounded-lg">
												<Phone className="h-5 w-5 text-blue-600 mr-3 flex-shrink-0" />
												<span className="text-gray-800 font-medium">
													{chatUser.phone}
												</span>
											</div>
											<div className="flex items-center p-3 bg-green-50 rounded-lg">
												<Mail className="h-5 w-5 text-green-600 mr-3 flex-shrink-0" />
												<span className="text-gray-800 font-medium text-sm">
													{chatUser.email}
												</span>
											</div>
										</div>
									</div>

									{/* Expertise */}
									<div className="bg-white rounded-xl shadow-md p-5 border border-gray-100">
										<h4 className="font-bold text-gray-900 mb-4 flex items-center">
											<Star className="h-5 w-5 text-yellow-500 mr-2" />
											বিশেষ দক্ষতা
										</h4>
										<div className="flex flex-wrap gap-2">
											{chatUser?.expertise?.map((skill, index) => (
												<span
													key={index}
													className="bg-gradient-to-r from-blue-100 to-purple-100 text-blue-800 px-4 py-2 rounded-full text-sm font-medium shadow-sm"
												>
													{skill}
												</span>
											))}
										</div>
									</div>

									{/* Stats */}
									<div className="grid grid-cols-2 gap-3">
										<div className="bg-gradient-to-br from-yellow-50 to-orange-50 p-5 rounded-xl shadow-md text-center border border-yellow-100">
											<div className="flex justify-center mb-2">
												<Star className="h-5 w-5 text-yellow-500 fill-yellow-500" />
											</div>
											<div className="text-3xl font-bold text-gray-900 mb-1">
												{chatUser.rating}
											</div>
											<div className="text-sm text-gray-600 font-medium">
												রেটিং
											</div>
										</div>
										<div className="bg-gradient-to-br from-blue-50 to-purple-50 p-5 rounded-xl shadow-md text-center border border-blue-100">
											<div className="flex justify-center mb-2">
												<MessageCircle className="h-5 w-5 text-blue-600" />
											</div>
											<div className="text-3xl font-bold text-gray-900 mb-1">
												{chatUser.totalChats}
											</div>
											<div className="text-sm text-gray-600 font-medium">
												কথোপকথন
											</div>
										</div>
									</div>
								</div>
							</div>
						</div>
					)}

					{/* Hidden file input */}
					<input
						type="file"
						ref={fileInputRef}
						className="hidden"
						multiple
						accept="image/*, .pdf, .doc, .docx"
						onChange={handleFileUpload}
					/>

					{/* Chat Input */}
					<ChatInput
						onSendMessage={handleSendMessage}
						onAttachClick={() => setShowAttachMenu(!showAttachMenu)}
						onEmojiClick={() => setShowEmojiPicker(!showEmojiPicker)}
						showAttachMenu={showAttachMenu}
						showEmojiPicker={showEmojiPicker}
					/>
				</>
			)}
			{!loadingChatUser && !chatUser && (
				<div className="flex items-center justify-center h-full">
					<div className="text-center">
						<p className="text-gray-600 text-lg">
							ব্যবহারকারী খুঁজে পাওয়া যায়নি
						</p>
						<button
							onClick={handleBack}
							className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
						>
							ফিরে যান
						</button>
					</div>
				</div>
			)}
		</div>
	);
};

export default ChatBox;
