import React, { useState } from "react";
import {
	Check,
	CheckCheck,
	Clock,
	MoreVertical,
	ThumbsUp,
	Share2,
	Copy,
	Trash2,
} from "lucide-react";

const ChatMessage = ({
	messageId,
	message,
	isOwn,
	timestamp,
	status,
	senderName,
	senderRole,
	showAvatar = true,
	onDelete,
}) => {
	const [showOptions, setShowOptions] = useState(false);
	const [liked, setLiked] = useState(false);

	const handleDelete = () => {
		if (window.confirm("আপনি কি এই বার্তাটি মুছে ফেলতে চান?")) {
			if (onDelete) {
				onDelete(messageId);
			}
			setShowOptions(false);
		}
	};

	const formatTime = (date) => {
		return new Date(date).toLocaleTimeString("bn-BD", {
			hour: "2-digit",
			minute: "2-digit",
			hour12: true,
		});
	};

	const getStatusIcon = () => {
		switch (status) {
			case "sent":
				return <Check className="h-3 w-3" />;
			case "delivered":
				return <CheckCheck className="h-3 w-3" />;
			case "read":
				return <CheckCheck className="h-3 w-3 text-blue-500" />;
			case "sending":
				return <Clock className="h-3 w-3 animate-pulse" />;
			default:
				return null;
		}
	};

	const handleCopy = () => {
		navigator.clipboard.writeText(message);
		setShowOptions(false);
	};

	const handleLike = () => {
		setLiked(!liked);
		setShowOptions(false);
	};

	return (
		<div
			className={`flex ${isOwn ? "justify-end" : "justify-start"} ${
				showAvatar ? "mt-3" : "mt-0.5"
			} group px-3 animate-slide-up`}
		>
			{!isOwn && (
				<div className="flex-shrink-0 mr-2 self-end">
					{showAvatar ? (
						<div className="h-8 w-8 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-md hover:shadow-lg transition-shadow cursor-pointer">
							{senderName?.charAt(0) || "U"}
						</div>
					) : (
						<div className="h-8 w-8"></div>
					)}
				</div>
			)}

			<div
				className={`max-w-[65%] ${
					isOwn ? "items-end" : "items-start"
				} flex flex-col`}
			>
				{showAvatar && (
					<div
						className={`mb-1 text-xs font-medium px-2 ${
							isOwn ? "text-right" : "text-left"
						}`}
					>
						<span
							className={
								isOwn
									? "text-blue-600 font-semibold"
									: "text-gray-700 font-semibold"
							}
						>
							{senderName}
						</span>
						{senderRole && (
							<span
								className={`ml-2 text-[10px] ${
									isOwn ? "text-blue-500" : "text-gray-500"
								}`}
							>
								({senderRole})
							</span>
						)}
					</div>
				)}

				<div className="relative group">
					<div
						className={`rounded-2xl px-4 py-2.5 shadow-md hover:shadow-lg transition-all duration-200 ${
							isOwn
								? "bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-br-none"
								: "bg-gray-100 text-gray-900 rounded-bl-none"
						} hover:scale-105 origin-center`}
					>
						<p className="text-[15px] leading-relaxed whitespace-pre-wrap break-words font-medium">
							{message}
						</p>
					</div>

					{/* Timestamp and Status */}
					<div
						className={`flex items-center mt-1.5 px-2 text-[12px] gap-1 ${
							isOwn ? "justify-end" : "justify-start"
						} text-gray-500`}
					>
						<span className="font-medium">{formatTime(timestamp)}</span>
						{isOwn && (
							<span className="ml-1 flex items-center text-blue-500">{getStatusIcon()}</span>
						)}
					</div>

					{/* Quick Reaction Button */}
					<div
						className={`absolute top-0 ${
							isOwn ? "left-0 -translate-x-full" : "right-0 translate-x-full"
						} opacity-0 group-hover:opacity-100 transition-opacity px-2`}
					>
						{!isOwn && (
							<button
								onClick={handleLike}
								className={`p-1.5 rounded-full shadow-md transition-all hover:scale-110 ${
									liked
										? "bg-gradient-to-br from-red-500 to-pink-500 text-white"
										: "bg-white text-gray-600 hover:bg-gray-50"
								}`}
							>
								<ThumbsUp
									className={`h-3.5 w-3.5 ${liked ? "fill-white" : ""}`}
								/>
							</button>
						)}
						{isOwn && (
							<button
								onClick={() => setShowOptions(!showOptions)}
								className="p-1.5 bg-white rounded-full shadow-md hover:bg-gray-50 transition-all hover:scale-110"
							>
								<MoreVertical className="h-3.5 w-3.5 text-gray-600" />
							</button>
						)}
					</div>
				</div>

				{/* Options dropdown - Messenger Style */}
				{showOptions && isOwn && (
					<div className="absolute right-0 mt-2 bg-white rounded-xl shadow-2xl border border-gray-100 z-10 w-48 overflow-hidden animate-slide-up">
						<button
							onClick={handleCopy}
							className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center text-sm transition-colors"
						>
							<Copy className="h-4 w-4 mr-3 text-gray-600" />
							<span className="font-medium">কপি করুন</span>
						</button>
						<button
							onClick={() => setShowOptions(false)}
							className="w-full text-left px-4 py-3 hover:bg-gray-50 flex items-center text-sm transition-colors"
						>
							<Share2 className="h-4 w-4 mr-3 text-gray-600" />
							<span className="font-medium">শেয়ার করুন</span>
						</button>
						<div className="border-t border-gray-100"></div>
						<button
							onClick={handleDelete}
							className="w-full text-left px-4 py-3 hover:bg-red-50 text-red-600 flex items-center text-sm transition-colors"
						>
							<Trash2 className="h-4 w-4 mr-3" />
							<span className="font-medium">মুছে ফেলুন</span>
						</button>
					</div>
				)}
			</div>
		</div>
	);
};

export default ChatMessage;
