import React, { useState, useRef, useEffect } from "react";
import {
	Paperclip,
	Smile,
	Send,
	Mic,
	Image as ImageIcon,
	File,
	X,
} from "lucide-react";

const ChatInput = ({
	onSendMessage,
	onAttachClick,
	onEmojiClick,
	showAttachMenu,
	showEmojiPicker,
}) => {
	const [message, setMessage] = useState("");
	const [isRecording, setIsRecording] = useState(false);
	const [recordingTime, setRecordingTime] = useState(0);
	const inputRef = useRef(null);
	const recordingInterval = useRef(null);

	const handleSend = () => {
		if (message.trim()) {
			onSendMessage(message.trim());
			setMessage("");
			inputRef.current?.focus();
		}
	};

	const handleKeyPress = (e) => {
		if (e.key === "Enter" && !e.shiftKey) {
			e.preventDefault();
			handleSend();
		}
	};

	const startRecording = () => {
		setIsRecording(true);
		setRecordingTime(0);
		recordingInterval.current = setInterval(() => {
			setRecordingTime((prev) => prev + 1);
		}, 1000);
		// Start actual recording logic here
	};

	const stopRecording = () => {
		setIsRecording(false);
		clearInterval(recordingInterval.current);
		// Stop recording and send audio
		if (recordingTime > 1) {
			console.log("Audio recorded:", recordingTime, "seconds");
		}
	};

	const formatTime = (seconds) => {
		const mins = Math.floor(seconds / 60);
		const secs = seconds % 60;
		return `${mins.toString().padStart(2, "0")}:${secs
			.toString()
			.padStart(2, "0")}`;
	};

	useEffect(() => {
		return () => {
			if (recordingInterval.current) {
				clearInterval(recordingInterval.current);
			}
		};
	}, []);

	return (
		<div className="bg-white border-t border-gray-200 p-3 md:p-4">
			{/* Recording Indicator */}
			{isRecording && (
				<div className="mb-3 bg-gradient-to-r from-red-50 to-pink-50 border-2 border-red-300 rounded-2xl p-4 flex items-center justify-between animate-slide-up shadow-md">
					<div className="flex items-center gap-3">
						<div className="h-3 w-3 bg-red-500 rounded-full animate-pulse"></div>
						<span className="text-red-700 font-bold text-sm">
							🎤 রেকর্ডিং... {formatTime(recordingTime)}
						</span>
					</div>
					<button
						onClick={stopRecording}
						className="bg-gradient-to-r from-red-500 to-red-600 text-white px-5 py-2 rounded-full hover:shadow-lg transition-all hover:scale-105 font-bold text-sm"
					>
						পাঠান
					</button>
				</div>
			)}

			{/* Input Area */}
			<div className="flex items-end space-x-2">
				{/* Attach Button */}
				<div className="relative">
					<button
						onClick={onAttachClick}
						className={`p-2.5 rounded-full transition-all hover:bg-blue-50 text-blue-600 hover:scale-110 ${
							showAttachMenu
								? "bg-blue-100 text-blue-600"
								: "hover:bg-gray-100 text-gray-600"
						}`}
					>
						<Paperclip className="h-5 w-5" />
					</button>
				</div>

				{/* Message Input */}
				<div className="flex-1 bg-gray-100 rounded-3xl focus-within:bg-white border border-transparent focus-within:border-blue-500 transition-all">
					<textarea
						ref={inputRef}
						value={message}
						onChange={(e) => setMessage(e.target.value)}
						onKeyDown={handleKeyPress}
						placeholder="মেসেজ লিখুন..."
						className="w-full bg-transparent border-none focus:outline-none px-4 py-3 text-gray-800 resize-none max-h-32 placeholder-gray-500"
						rows="1"
					/>

					{/* Quick Actions */}
					<div className="flex items-center justify-between px-3 pb-2">
						<div className="flex space-x-1">
							<button
								onClick={onEmojiClick}
								className={`p-1.5 rounded-full transition-all ${
									showEmojiPicker
										? "bg-yellow-100 text-yellow-600"
										: "hover:bg-gray-200 text-gray-600"
								}`}
							>
								<Smile className="h-5 w-5" />
							</button>
							<button className="p-1.5 hover:bg-gray-200 rounded-full text-gray-600 transition-all">
								<ImageIcon className="h-5 w-5" />
							</button>
							<button className="p-1.5 hover:bg-gray-200 rounded-full text-gray-600 transition-all">
								<File className="h-5 w-5" />
							</button>
						</div>

						{message.length > 0 && (
							<div className="text-xs text-gray-400 font-medium">
								{message.length}/500
							</div>
						)}
					</div>
				</div>

				{/* Send/Record Buttons */}
				<div className="flex items-center space-x-2">
					{message.trim() ? (
						<button
							onClick={handleSend}
							className="bg-gradient-to-r from-blue-500 to-blue-600 text-white p-3 rounded-full hover:shadow-xl transition-all duration-300 hover:scale-110 active:scale-95"
						>
							<Send className="h-5 w-5" />
						</button>
					) : (
						<button
							onClick={isRecording ? stopRecording : startRecording}
							onMouseDown={startRecording}
							onMouseUp={stopRecording}
							onTouchStart={startRecording}
							onTouchEnd={stopRecording}
							className={`p-3 rounded-full transition-all duration-300 ${
								isRecording
									? "bg-red-100 text-red-600 animate-pulse"
									: "bg-blue-100 text-blue-600 hover:bg-blue-200 hover:scale-110 active:scale-95"
							}`}
						>
							<Mic className="h-5 w-5" />
						</button>
					)}
				</div>
			</div>

			{/* Quick Messages */}
			<div className="flex flex-wrap gap-2 mt-3">
				{[
					"আসসালামু আলাইকুম",
					"ধন্যবাদ",
					"ছবি দিলাম",
					"কল করুন",
					"কখন ফ্রি?",
				].map((quickMsg) => (
					<button
						key={quickMsg}
						onClick={() => setMessage(quickMsg)}
						className="text-sm bg-gray-100 hover:bg-gray-200 text-gray-700 px-3 py-1 rounded-full transition"
					>
						{quickMsg}
					</button>
				))}
			</div>
		</div>
	);
};

export default ChatInput;
