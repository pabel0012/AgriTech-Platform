import React, { useState, useContext } from "react";
import { MessageCircle, X, ChevronUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { ChatContext } from "../../context/ChatContext";

const ChatIcon = () => {
	const [isOpen, setIsOpen] = useState(false);
	const [isExpanded, setIsExpanded] = useState(false);
	const navigate = useNavigate();
	const { unreadCount, onlineUsers } = useContext(ChatContext);

	const quickContacts = [
		{ id: 1, name: "ডা. আলী", role: "কৃষি বিশেষজ্ঞ", online: true, unread: 2 },
		{
			id: 2,
			name: "সুমন সরকার",
			role: "বাজার বিশেষজ্ঞ",
			online: true,
			unread: 0,
		},
		{ id: 3, name: "ডা. রহিমা", role: "ফসল রোগ", online: false, unread: 1 },
	];

	const handleQuickChat = (userId) => {
		navigate(`/chat/${userId}`);
		setIsOpen(false);
	};

	return (
		<>
			{/* Floating Chat Button */}
			<div className="fixed bottom-40 right-6 z-50">
				<button
					onClick={() => setIsOpen(!isOpen)}
					className="bg-gradient-to-r from-green-600 to-emerald-600 text-white p-4 rounded-full shadow-2xl hover:shadow-emerald-500/30 transition-all duration-300 hover:scale-110 relative"
				>
					<MessageCircle className="h-6 w-6" />
					{unreadCount > 0 && (
						<span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-6 w-6 flex items-center justify-center animate-pulse">
							{unreadCount > 9 ? "9+" : unreadCount}
						</span>
					)}
				</button>
			</div>

			{/* Chat Popup */}
			{isOpen && (
				<div className="fixed bottom-56 right-6 w-80 md:w-96 z-50">
					<div className="bg-white rounded-2xl shadow-2xl overflow-hidden border border-green-100">
						{/* Header */}
						<div className="bg-gradient-to-r from-green-600 to-emerald-600 p-4 text-white flex justify-between items-center">
							<div>
								<h3 className="font-bold text-lg">কথোপকথন</h3>
								<p className="text-sm text-green-100">
									{onlineUsers} জন অনলাইন
								</p>
							</div>
							<div className="flex space-x-2">
								<button
									onClick={() => setIsExpanded(!isExpanded)}
									className="p-1 hover:bg-green-700 rounded"
								>
									<ChevronUp
										className={`h-5 w-5 transition-transform ${
											isExpanded ? "rotate-180" : ""
										}`}
									/>
								</button>
								<button
									onClick={() => setIsOpen(false)}
									className="p-1 hover:bg-green-700 rounded"
								>
									<X className="h-5 w-5" />
								</button>
							</div>
						</div>

						{/* Body */}
						<div
							className={`transition-all duration-300 ${
								isExpanded ? "max-h-96" : "max-h-64"
							} overflow-y-auto`}
						>
							<div className="p-4">
								<button
									onClick={() => {
										navigate("/chat");
										setIsOpen(false);
									}}
									className="w-full bg-green-50 hover:bg-green-100 text-green-700 py-3 rounded-lg font-semibold mb-4 transition"
								>
									সব কথোপকথন দেখুন
								</button>

								<h4 className="font-semibold text-gray-700 mb-3">
									দ্রুত কথা বলুন
								</h4>
								<div className="space-y-3">
									{quickContacts.map((contact) => (
										<div
											key={contact.id}
											onClick={() => handleQuickChat(contact.id)}
											className="flex items-center p-3 hover:bg-green-50 rounded-lg cursor-pointer transition group"
										>
											<div className="relative">
												<div className="h-10 w-10 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold">
													{contact.name.charAt(0)}
												</div>
												<div
													className={`absolute bottom-0 right-0 h-3 w-3 rounded-full border-2 border-white ${
														contact.online ? "bg-green-500" : "bg-gray-400"
													}`}
												/>
											</div>
											<div className="ml-3 flex-1">
												<div className="flex justify-between">
													<h5 className="font-semibold text-gray-800">
														{contact.name}
													</h5>
													{contact.unread > 0 && (
														<span className="bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
															{contact.unread}
														</span>
													)}
												</div>
												<p className="text-sm text-gray-600">{contact.role}</p>
											</div>
											<MessageCircle className="h-5 w-5 text-green-600 opacity-0 group-hover:opacity-100 transition" />
										</div>
									))}
								</div>
							</div>
						</div>

						{/* Footer */}
						<div className="border-t p-3 bg-gray-50">
							<div className="flex space-x-2">
								<input
									type="text"
									placeholder="দ্রুত বার্তা লিখুন..."
									className="flex-1 border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-green-500"
								/>
								<button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition">
									পাঠান
								</button>
							</div>
						</div>
					</div>
				</div>
			)}
		</>
	);
};

export default ChatIcon;
