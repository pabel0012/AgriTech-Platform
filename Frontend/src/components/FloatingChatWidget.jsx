import React, { useState, useRef, useEffect } from "react";
import { MessageCircle, MessageSquare, Bot } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function FloatingChatWidget() {
	const [isOpen, setIsOpen] = useState(false);
	const navigate = useNavigate();
	const timerRef = useRef(null);

	const handleChatSystemClick = () => {
		navigate("/chat");
		setIsOpen(false);
	};

	const handleAIChatbotClick = () => {
		navigate("/chatbot");
		setIsOpen(false);
	};

	const handleMouseEnter = () => {
		setIsOpen(true);
		
		// Clear existing timer
		if (timerRef.current) {
			clearTimeout(timerRef.current);
		}
		
		// Set new timer for 5 seconds
		timerRef.current = setTimeout(() => {
			setIsOpen(false);
		}, 5000); // 5000 ms = 5 seconds
	};

	const handleMouseLeave = () => {
		// Don't close immediately - let the timer handle it
		// Timer already set in handleMouseEnter
	};

	// Cleanup timer on unmount
	useEffect(() => {
		return () => {
			if (timerRef.current) {
				clearTimeout(timerRef.current);
			}
		};
	}, []);

	return (
		<div 
			className="fixed bottom-32 right-8 z-50"
			onMouseEnter={handleMouseEnter}
			onMouseLeave={handleMouseLeave}
		>
			{/* Popup Menu */}
			{isOpen && (
				<div className="absolute bottom-20 right-0 bg-white rounded-lg shadow-2xl p-4 w-56 animate-in fade-in zoom-in-95">
					<div className="flex justify-between items-center mb-4">
						<h3 className="font-semibold text-gray-800">Chat Options</h3>
					</div>

					{/* Chat System Option */}
					<button
						onClick={handleChatSystemClick}
						className="w-full flex items-center gap-3 p-3 mb-2 rounded-lg hover:bg-green-50 transition-colors group"
					>
						<div className="bg-green-100 p-2 rounded-lg group-hover:bg-green-200 transition-colors">
							<MessageSquare size={20} className="text-green-600" />
						</div>
						<div className="text-left">
							<p className="font-semibold text-gray-800 text-sm">Chat System</p>
							<p className="text-xs text-gray-500">Talk with other farmers</p>
						</div>
					</button>

					{/* AI Chatbot Option */}
					<button
						onClick={handleAIChatbotClick}
						className="w-full flex items-center gap-3 p-3 rounded-lg hover:bg-blue-50 transition-colors group"
					>
						<div className="bg-blue-100 p-2 rounded-lg group-hover:bg-blue-200 transition-colors">
							<Bot size={20} className="text-blue-600" />
						</div>
						<div className="text-left">
							<p className="font-semibold text-gray-800 text-sm">AI Chatbot</p>
							<p className="text-xs text-gray-500">Chat with AI assistant</p>
						</div>
					</button>
				</div>
			)}

			{/* Main Chat Button */}
			<button
				className={`flex items-center justify-center w-16 h-16 rounded-full shadow-lg transition-all transform hover:scale-110 ${
					isOpen
						? "bg-red-500 hover:bg-red-600"
						: "bg-gradient-to-r from-green-500 to-green-600 hover:from-green-600 hover:to-green-700"
				}`}
			>
				<MessageCircle size={28} className="text-white" />
			</button>

			{/* Floating Label (shows on hover) */}
			{!isOpen && (
				<div className="absolute bottom-20 right-4 bg-gray-800 text-white px-3 py-2 rounded-lg text-sm whitespace-nowrap opacity-0 hover:opacity-100 transition-opacity pointer-events-none">
					চ্যাট খুলুন
				</div>
			)}
		</div>
	);
}
