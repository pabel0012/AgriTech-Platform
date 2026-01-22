import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import {
	ArrowLeft,
	Users,
	Phone,
	Video,
	MoreVertical,
	Search,
	Filter,
	Plus,
} from "lucide-react";
import ChatBox from "../components/chat/ChatBox";
import ChatUserList from "../components/chat/ChatUserList";
import { useChat } from "../hooks/useChat";
import { useAuth } from "../context/AuthContext";

const ChatPage = () => {
	const { userId } = useParams();
	const navigate = useNavigate();
	const { user: currentUser } = useAuth();
	const { loadConversation, activeUser, onlineUsers, unreadCount } = useChat();
	const [showUserList, setShowUserList] = useState(true);
	const [searchTerm, setSearchTerm] = useState("");
	const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

	useEffect(() => {
		if (userId) {
			const parsedUserId = parseInt(userId);
			if (!isNaN(parsedUserId)) {
				loadConversation(currentUser?.id, parsedUserId);
				if (isMobile) {
					setShowUserList(false);
				}
			}
		} else {
			// When there's no userId (back to list), show user list
			setShowUserList(true);
		}
	}, [userId, currentUser?.id, loadConversation, isMobile]);

	useEffect(() => {
		const handleResize = () => {
			setIsMobile(window.innerWidth < 768);
			if (window.innerWidth >= 768) {
				setShowUserList(true);
			}
		};

		window.addEventListener("resize", handleResize);
		return () => window.removeEventListener("resize", handleResize);
	}, []);

	const handleUserSelect = (selectedUserId) => {
		navigate(`/chat/${selectedUserId}`);
		if (isMobile) {
			setShowUserList(false);
		}
	};

	const handleBackToList = () => {
		navigate("/chat");
		setShowUserList(true);
	};

	const handleNewChat = () => {
		navigate("/chat/new");
	};

	// If on mobile and user selected, show only chat
	if (isMobile && userId && !showUserList) {
		return (
			<div className="h-screen flex flex-col bg-white">
				{/* Mobile Header */}
				<div className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-4">
					<div className="flex items-center justify-between">
						<button
							onClick={handleBackToList}
							className="p-2 hover:bg-green-700 rounded-full"
						>
							<ArrowLeft className="h-5 w-5" />
						</button>

						<div className="flex-1 ml-3">
							<h1 className="font-bold text-lg">
								{activeUser?.name || "কথোপকথন"}
							</h1>
							<p className="text-sm text-green-200">{onlineUsers} জন অনলাইন</p>
						</div>

						<div className="flex items-center space-x-2">
							<button className="p-2 hover:bg-green-700 rounded-full">
								<Phone className="h-5 w-5" />
							</button>
							<button className="p-2 hover:bg-green-700 rounded-full">
								<Video className="h-5 w-5" />
							</button>
						</div>
					</div>
				</div>

				{/* Chat Box */}
				<div className="flex-1 overflow-hidden">
					<ChatBox />
				</div>
			</div>
		);
	}

	// Desktop or user list view
	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50">
			{/* Header */}
			<div className="bg-gradient-to-r from-green-600 to-emerald-700 text-white shadow-lg">
				<div className="container mx-auto px-4 py-6">
					<div className="flex items-center justify-between">
						<div>
							<h1 className="text-2xl md:text-3xl font-bold">কথোপকথন</h1>
							<p className="text-green-200 mt-1">
								আপনার সব কথোপকথন একস্থানে • {onlineUsers} জন এখন অনলাইন
							</p>
						</div>

						<div className="hidden md:flex items-center space-x-4">
							<button
								onClick={handleNewChat}
								className="bg-white text-green-700 px-4 py-2 rounded-lg font-semibold hover:bg-green-50 transition flex items-center"
							>
								<Plus className="h-5 w-5 mr-2" />
								নতুন কথা
							</button>

							<div className="relative">
								<Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-5 w-5" />
								<input
									type="text"
									placeholder="বার্তা খুঁজুন..."
									value={searchTerm}
									onChange={(e) => setSearchTerm(e.target.value)}
									className="pl-10 pr-4 py-2 rounded-lg text-gray-800 focus:outline-none focus:ring-2 focus:ring-green-500"
								/>
							</div>

							<button className="p-2 hover:bg-green-800 rounded-full">
								<Filter className="h-5 w-5" />
							</button>
						</div>
					</div>
				</div>
			</div>

			{/* Main Content */}
			<div className="container mx-auto px-4 py-6 h-[calc(100vh-140px)]">
				<div className="bg-white rounded-2xl shadow-lg overflow-hidden h-full">
					<div className="flex h-full">
						{/* User List Sidebar */}
						{showUserList && (
							<div
								className={`${
									userId ? "hidden md:block" : "block"
								} w-full md:w-80 lg:w-96`}
							>
								<ChatUserList
									onSelectUser={handleUserSelect}
									activeUserId={parseInt(userId)}
								/>
							</div>
						)}

						{/* Chat Area */}
						<div className={`flex-1 h-full ${!showUserList ? "w-full" : ""}`}>
							{userId ? (
								<ChatBox onBack={handleBackToList} />
							) : (
								<div className="h-full flex flex-col items-center justify-center p-6 text-center">
									<div className="h-24 w-24 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full flex items-center justify-center mb-6">
										<Users className="h-12 w-12 text-green-600" />
									</div>
									<h2 className="text-2xl font-bold text-gray-800 mb-3">
										কথোপকথন শুরু করুন
									</h2>
									<p className="text-gray-600 mb-8 max-w-md">
										বাম পাশ থেকে একজন ব্যবহারকারী নির্বাচন করুন অথবা নতুন
										কথোপকথন শুরু করুন
									</p>
									<div className="flex space-x-4">
										<button
											onClick={() => handleUserSelect(1)}
											className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition"
										>
											দ্রুত শুরু করুন
										</button>
										<button
											onClick={handleNewChat}
											className="border border-green-500 text-green-600 px-6 py-3 rounded-lg font-semibold hover:bg-green-50 transition"
										>
											নতুন যোগাযোগ
										</button>
									</div>

									{/* Stats */}
									<div className="mt-12 grid grid-cols-3 gap-6">
										<div className="text-center">
											<div className="text-3xl font-bold text-green-600">
												{onlineUsers}
											</div>
											<div className="text-gray-600">অনলাইন</div>
										</div>
										<div className="text-center">
											<div className="text-3xl font-bold text-green-600">
												{unreadCount}
											</div>
											<div className="text-gray-600">অপঠিত</div>
										</div>
										<div className="text-center">
											<div className="text-3xl font-bold text-green-600">
												২৪/৭
											</div>
											<div className="text-gray-600">সাপোর্ট</div>
										</div>
									</div>
								</div>
							)}
						</div>
					</div>
				</div>

				{/* Mobile Bottom Navigation */}
				{isMobile && !userId && (
					<div className="fixed bottom-0 left-0 right-0 bg-white border-t flex justify-around py-3 md:hidden">
						<button className="flex flex-col items-center text-green-600">
							<Users className="h-6 w-6" />
							<span className="text-xs mt-1">কথোপকথন</span>
						</button>
						<button className="flex flex-col items-center text-gray-500">
							<Phone className="h-6 w-6" />
							<span className="text-xs mt-1">কল</span>
						</button>
						<button
							onClick={handleNewChat}
							className="bg-green-600 text-white p-3 rounded-full -mt-4 shadow-lg"
						>
							<Plus className="h-6 w-6" />
						</button>
						<button className="flex flex-col items-center text-gray-500">
							<Video className="h-6 w-6" />
							<span className="text-xs mt-1">ভিডিও</span>
						</button>
						<button className="flex flex-col items-center text-gray-500">
							<MoreVertical className="h-6 w-6" />
							<span className="text-xs mt-1">আরো</span>
						</button>
					</div>
				)}
			</div>
		</div>
	);
};

export default ChatPage;
