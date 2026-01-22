import React, { useState, useRef, useEffect } from "react";
import { Send, Leaf, User, Bot, Mic, MicOff, Volume2 } from "lucide-react";
import { sendMessage } from "../utils/chatbotApi"; // Keep the original import
import { useNavigate } from "react-router-dom"; // Import useNavigate

export default function ChatbotPage() {
	const navigate = useNavigate(); // Initialize useNavigate
	const [messages, setMessages] = useState([
		{
			role: "assistant",
			content:
				"আসসালামু আলাইকুম! আমি আপনার কৃষি সহায়ক AI। ফসল, মাটি, সার, রোগবালাই, কীটপতঙ্গ নিয়ন্ত্রণ এবং চাষাবাদ সম্পর্কিত যেকোনো প্রশ্ন করুন।",
		},
	]);
	const [input, setInput] = useState("");
	const [loading, setLoading] = useState(false);
	const [isListening, setIsListening] = useState(false);
	const [isSpeaking, setIsSpeaking] = useState(false);
	const [speakingIndex, setSpeakingIndex] = useState(-1);
	const [voiceSupported, setVoiceSupported] = useState(true);
	const messagesEndRef = useRef(null);
	const recognitionRef = useRef(null);
	const synthRef = useRef(window.speechSynthesis);
	const isProcessingVoiceRef = useRef(false);

	// Initialize speech recognition on first use (lazy loading)
	const initializeVoiceRecognition = () => {
		if (recognitionRef.current) return; // Already initialized

		const SpeechRecognition =
			window.SpeechRecognition || window.webkitSpeechRecognition;
		if (!SpeechRecognition) {
			setVoiceSupported(false);
			alert(
				"আপনার ব্রাউজার ভয়েস ইনপুট সাপোর্ট করে না। দয়া করে Chrome বা Edge ব্যবহার করুন।"
			);
			return;
		}

		try {
			recognitionRef.current = new SpeechRecognition();
			recognitionRef.current.lang = "bn-BD";
			recognitionRef.current.continuous = false;
			recognitionRef.current.interimResults = false;
			recognitionRef.current.maxAlternatives = 1;

			recognitionRef.current.onstart = () => {
				console.log("Speech recognition started");
				setIsListening(true);
			};
			recognitionRef.current.onend = () => {
				console.log("Speech recognition ended");
				setIsListening(false);
				isProcessingVoiceRef.current = false;
			};

			recognitionRef.current.onresult = (event) => {
				let transcript = "";
				for (let i = event.resultIndex; i < event.results.length; i++) {
					transcript += event.results[i][0].transcript;
				}
				if (transcript.trim()) {
					setInput(transcript.trim());
				}
			};

			recognitionRef.current.onerror = (event) => {
				console.warn("Speech recognition error:", event.error);
				setIsListening(false);
				isProcessingVoiceRef.current = false;

				// Handle different error types gracefully
				switch (event.error) {
					case "network":
						console.warn(
							"Network error in speech recognition - will retry on next attempt"
						);
						break;
					case "no-speech":
						console.log("কোনো বক্তৃতা পাওয়া যায়নি। আবার চেষ্টা করুন।");
						break;
					case "not-allowed":
						setVoiceSupported(false);
						alert(
							"মাইক্রোফোন অনুমতি অস্বীকার করা হয়েছে। ব্রাউজার সেটিংস থেকে মাইক অনুমতি দিন।"
						);
						break;
					default:
						console.warn("Speech recognition error:", event.error);
				}
			};
		} catch (error) {
			console.error("Failed to initialize voice recognition:", error);
			setVoiceSupported(false);
		}
	};

	// Initialize on component mount - but don't start listening yet
	useEffect(() => {
		// Test if speech recognition is available
		const SpeechRecognition =
			window.SpeechRecognition || window.webkitSpeechRecognition;
		if (!SpeechRecognition) {
			setVoiceSupported(false);
		}
	}, []);

	const scrollToBottom = () => {
		messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
	};

	useEffect(() => {
		scrollToBottom();
	}, [messages]);

	const handleVoiceInput = () => {
		// Prevent rapid clicks and double-triggering
		if (isProcessingVoiceRef.current) {
			console.warn("Voice input already processing");
			return;
		}

		if (!voiceSupported) {
			alert(
				"আপনার ব্রাউজার ভয়েস ইনপুট সাপোর্ট করে না। দয়া করে Chrome বা Edge ব্যবহার করুন।"
			);
			return;
		}

		// Initialize on first use
		if (!recognitionRef.current) {
			initializeVoiceRecognition();
			if (!recognitionRef.current) {
				return;
			}
		}

		try {
			isProcessingVoiceRef.current = true;

			if (isListening) {
				// Stop listening
				recognitionRef.current.stop();
				setIsListening(false);
				isProcessingVoiceRef.current = false;
			} else {
				// Start listening
				setInput("");

				// Ensure recognition is completely stopped before restarting
				try {
					recognitionRef.current.abort();
				} catch (e) {
					// Ignore abort errors
				}

				setTimeout(() => {
					try {
						recognitionRef.current.start();
					} catch (error) {
						console.warn("Failed to start recognition:", error);
						setIsListening(false);
					} finally {
						isProcessingVoiceRef.current = false;
					}
				}, 200);

				// Safety timeout - reset flag if start takes too long
				setTimeout(() => {
					isProcessingVoiceRef.current = false;
				}, 5000);
			}
		} catch (error) {
			console.warn("Voice input error:", error);
			setIsListening(false);
			isProcessingVoiceRef.current = false;
			if (error.message && error.message.includes("network")) {
				alert("নেটওয়ার্ক সংযোগ সমস্যা। অনুগ্রহ করে ইন্টারনেট চেক করুন।");
			}
		}
	};

	const handleVoiceOutput = (text, messageIndex = -1) => {
		if (!text) return;

		try {
			// Stop any existing speech
			if (synthRef.current) {
				synthRef.current.cancel();
			}
			setSpeakingIndex(messageIndex);

			const utterance = new SpeechSynthesisUtterance(text);
			utterance.lang = "bn-BD";
			utterance.rate = 0.9;
			utterance.pitch = 1;
			utterance.volume = 1;

			utterance.onstart = () => {
				setIsSpeaking(true);
				setSpeakingIndex(messageIndex);
			};
			utterance.onend = () => {
				setIsSpeaking(false);
				setSpeakingIndex(-1);
			};
			utterance.onerror = (event) => {
				console.warn("Speech synthesis error:", event.error);
				setIsSpeaking(false);
				setSpeakingIndex(-1);
			};

			if (synthRef.current) {
				synthRef.current.speak(utterance);
			}
		} catch (error) {
			console.warn("Voice output error:", error);
			setIsSpeaking(false);
			setSpeakingIndex(-1);
		}
	};

	const stopVoiceOutput = () => {
		try {
			if (synthRef.current) {
				synthRef.current.cancel();
			}
		} catch (error) {
			console.warn("Error stopping voice:", error);
		}
		setIsSpeaking(false);
		setSpeakingIndex(-1);
	};

	const handleSubmit = async () => {
		if (!input.trim() || loading) return;

		const token = localStorage.getItem("token");
		if (!token) {
			alert("Please login first!");
			navigate("/login");
			return;
		}

		const userMessage = { role: "user", content: input };
		const userInput = input;

		setMessages((prev) => [...prev, userMessage]);
		setInput("");
		setLoading(true);

		const result = await sendMessage(userInput, token); // Pass token to sendMessage

		const botMessage = {
			role: "assistant",
			content: result.success ? result.data : result.error,
		};

		setMessages((prev) => {
			const newMessages = [...prev, botMessage];
			// Auto-play voice output for AI response (get the index of the newly added bot message)
			if (result.success) {
				setTimeout(() => {
					handleVoiceOutput(result.data, newMessages.length - 1);
				}, 300);
			}
			return newMessages;
		});
		setLoading(false);
	};

	const handleKeyPress = (e) => {
		if (e.key === "Enter" && !e.shiftKey) {
			e.preventDefault();
			handleSubmit();
		}
	};

	const sampleQuestions = [
		"ধান চাষের জন্য কোন মাটি ভালো?",
		"টমেটোর রোগবালাই কীভাবে দূর করব?",
		"বর্ষাকালে কোন ফসল চাষ করব?",
		"জৈব সার কীভাবে তৈরি করব?",
		"আলুর মড়ক রোগ প্রতিরোধ",
		"ভুট্টার পোকা দমন",
	];

	return (
		<div className="min-h-screen bg-gradient-to-br from-green-50 via-emerald-50 to-teal-50">
			{/* Header */}
			<header className="bg-white shadow-md border-b-4 border-green-600">
				<div className="max-w-4xl mx-auto px-4 py-4">
					<div className="flex items-center gap-3">
						<div className="bg-green-600 p-2 rounded-lg">
							<Leaf className="w-8 h-8 text-white" />
						</div>
						<div>
							<h1 className="text-2xl font-bold text-gray-800">
								কৃষি সহায়ক AI
							</h1>
							<p className="text-sm text-gray-600">
								আপনার ডিজিটাল কৃষি পরামর্শদাতা - ভয়েস ও টেক্সট উভয় সাপোর্ট
							</p>
						</div>
					</div>
				</div>
			</header>

			{/* Chat Container */}
			<main className="max-w-4xl mx-auto px-4 py-6">
				<div
					className="bg-white rounded-2xl shadow-xl overflow-hidden"
					style={{ height: "calc(100vh - 280px)" }}
				>
					{/* Messages */}
					<div className="h-full overflow-y-auto p-6 space-y-4">
						{messages.map((msg, idx) => (
							<div
								key={idx}
								className={`flex gap-3 ${
									msg.role === "user" ? "flex-row-reverse" : "flex-row"
								}`}
							>
								<div
									className={`flex-shrink-0 w-10 h-10 rounded-full flex items-center justify-center ${
										msg.role === "user" ? "bg-blue-600" : "bg-green-600"
									}`}
								>
									{msg.role === "user" ? (
										<User className="w-6 h-6 text-white" />
									) : (
										<Bot className="w-6 h-6 text-white" />
									)}
								</div>
								<div className="flex flex-col gap-2">
									<div
										className={`max-w-2xl px-4 py-3 rounded-2xl ${
											msg.role === "user"
												? "bg-blue-600 text-white"
												: "bg-gray-100 text-gray-800"
										}`}
									>
										<p className="whitespace-pre-wrap leading-relaxed">
											{msg.content}
										</p>
									</div>
									{msg.role === "assistant" && (
										<div className="flex items-center gap-2">
											{speakingIndex === idx ? (
												// Currently speaking
												<button
													onClick={() => stopVoiceOutput()}
													className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700 px-3 py-1 hover:bg-gray-50 rounded-full transition-all animate-pulse"
												>
													<Volume2 className="w-4 h-4" />
													<span>⏹️ বন্ধ করুন</span>
												</button>
											) : (
												// Not speaking - show listen button
												<button
													onClick={() => handleVoiceOutput(msg.content, idx)}
													disabled={isSpeaking}
													className="flex items-center gap-2 text-sm text-green-600 hover:text-green-700 disabled:text-gray-400 disabled:cursor-not-allowed px-3 py-1 hover:bg-gray-50 rounded-full transition-all"
												>
													<Volume2 className="w-4 h-4" />
													<span>🔊 শুনুন</span>
												</button>
											)}
										</div>
									)}
								</div>
							</div>
						))}

						{loading && (
							<div className="flex gap-3">
								<div className="flex-shrink-0 w-10 h-10 rounded-full bg-green-600 flex items-center justify-center">
									<Bot className="w-6 h-6 text-white" />
								</div>
								<div className="bg-gray-100 px-4 py-3 rounded-2xl">
									<div className="flex gap-1">
										<div
											className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
											style={{ animationDelay: "0ms" }}
										></div>
										<div
											className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
											style={{ animationDelay: "150ms" }}
										></div>
										<div
											className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"
											style={{ animationDelay: "300ms" }}
										></div>
									</div>
								</div>
							</div>
						)}
						<div ref={messagesEndRef} />
					</div>
				</div>

				{/* Input Section */}
				<div className="mt-4">
					<div className="flex gap-2">
						<input
							type="text"
							value={input}
							onChange={(e) => setInput(e.target.value)}
							onKeyPress={handleKeyPress}
							placeholder={
								isListening
									? "শুনছি... বলুন আপনার প্রশ্ন"
									: "আপনার প্রশ্ন লিখুন বা মাইক বাটন ক্লিক করুন..."
							}
							className="flex-1 px-6 py-4 rounded-full border-2 border-gray-200 focus:border-green-600 focus:outline-none text-gray-800 shadow-lg"
							disabled={loading}
						/>
						<button
							onClick={handleVoiceInput}
							disabled={loading || !voiceSupported}
							className={`px-6 py-4 rounded-full transition-all shadow-lg hover:shadow-xl ${
								isListening
									? "bg-red-600 hover:bg-red-700 text-white"
									: voiceSupported
									? "bg-purple-600 hover:bg-purple-700 text-white"
									: "bg-gray-400 cursor-not-allowed text-white"
							}`}
							aria-label="Voice input"
							title={
								isListening
									? "মাইক বন্ধ করুন"
									: voiceSupported
									? "মাইক খুলুন"
									: "ভয়েস সাপোর্ট করা হয় না"
							}
						>
							{isListening ? (
								<MicOff className="w-6 h-6" />
							) : (
								<Mic className="w-6 h-6" />
							)}
						</button>
						<button
							onClick={handleSubmit}
							disabled={loading || !input.trim()}
							className="bg-green-600 text-white px-6 py-4 rounded-full hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-all shadow-lg hover:shadow-xl"
							aria-label="Send message"
						>
							<Send className="w-6 h-6" />
						</button>
					</div>
				</div>

				{/* Sample Questions */}
				<div className="mt-4 flex flex-wrap gap-2 justify-center">
					{sampleQuestions.map((q, idx) => (
						<button
							key={idx}
							onClick={() => setInput(q)}
							disabled={loading}
							className="px-4 py-2 bg-white border-2 border-green-200 rounded-full text-sm text-gray-700 hover:border-green-600 hover:bg-green-50 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
						>
							{q}
						</button>
					))}
				</div>
			</main>
		</div>
	);
}
