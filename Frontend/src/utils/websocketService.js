// class WebSocketService {
// 	constructor() {
// 		this.socket = null;
// 		this.messageHandlers = [];
// 		this.userHandlers = [];
// 		this.typingHandlers = [];
// 		this.reconnectAttempts = 0;
// 		this.maxReconnectAttempts = 5;
// 		this.reconnectDelay = 1000;
// 		this.isConnecting = false;
// 		this.connectionPromise = null;
// 		this.reconnectTimeoutId = null;
// 		this.connectionTimeoutId = null;
// 	}

// 	connect = (onMessage, onUsersUpdate, onTypingUpdate) => {
// 		return new Promise((resolve, reject) => {
// 			if (this.socket?.readyState === WebSocket.OPEN) {
// 				resolve(this.socket);
// 				return;
// 			}

// 			if (this.isConnecting && this.connectionPromise) {
// 				// If already connecting, return the existing promise
// 				this.connectionPromise.then(resolve).catch(reject);
// 				return;
// 			}

// 			this.isConnecting = true;
// 			this.connectionPromise = new Promise((innerResolve, innerReject) => {
// 				// Fixed: Remove process.env and use direct URL
// 				const wsUrl = "ws://localhost:8080/ws";
// 				const token = localStorage.getItem("token") || "demo-token";
// 				const url = `${wsUrl}?token=${token}&userId=1`; // Add userId for demo

// 				console.log("Connecting to WebSocket:", url);
// 				this.socket = new WebSocket(url);

// 				this.socket.onopen = () => {
// 					console.log("✅ WebSocket connected successfully");
// 					this.isConnecting = false;
// 					this.reconnectAttempts = 0;

// 					// Clear connection timeout
// 					if (this.connectionTimeoutId) {
// 						clearTimeout(this.connectionTimeoutId);
// 						this.connectionTimeoutId = null;
// 					}

// 					// Register handlers
// 					if (onMessage) this.addMessageHandler(onMessage);
// 					if (onUsersUpdate) this.addUserHandler(onUsersUpdate);
// 					if (onTypingUpdate) this.addTypingHandler(onTypingUpdate);

// 					innerResolve(this.socket);
// 					resolve(this.socket);
// 				};

// 				this.socket.onmessage = (event) => {
// 					try {
// 						const data = JSON.parse(event.data);
// 						this.handleIncomingMessage(data);
// 					} catch (error) {
// 						console.error("Error parsing WebSocket message:", error);
// 					}
// 				};

// 				this.socket.onclose = (event) => {
// 					console.log("WebSocket disconnected:", event.code, event.reason);
// 					this.isConnecting = false;
// 					this.socket = null;
// 					this.connectionPromise = null;

// 					// Clear connection timeout
// 					if (this.connectionTimeoutId) {
// 						clearTimeout(this.connectionTimeoutId);
// 						this.connectionTimeoutId = null;
// 					}

// 					if (event.code !== 1000) {
// 						this.attemptReconnect(onMessage, onUsersUpdate, onTypingUpdate);
// 					}
// 				};

// 				this.socket.onerror = (error) => {
// 					console.error("WebSocket error:", error);
// 					this.isConnecting = false;
// 					this.connectionPromise = null;
// 					innerReject(error);
// 					reject(error);
// 				};

// 				// Set connection timeout
// 				this.connectionTimeoutId = setTimeout(() => {
// 					if (this.socket?.readyState !== WebSocket.OPEN) {
// 						this.socket?.close();
// 						const error = new Error("Connection timeout");
// 						innerReject(error);
// 						reject(error);
// 					}
// 				}, 10000);
// 			});
// 		});
// 	};

// 	// Add message handler
// 	addMessageHandler = (handler) => {
// 		if (!this.messageHandlers.includes(handler)) {
// 			this.messageHandlers.push(handler);
// 		}
// 	};

// 	// Add user update handler
// 	addUserHandler = (handler) => {
// 		if (!this.userHandlers.includes(handler)) {
// 			this.userHandlers.push(handler);
// 		}
// 	};

// 	// Add typing update handler
// 	addTypingHandler = (handler) => {
// 		if (!this.typingHandlers.includes(handler)) {
// 			this.typingHandlers.push(handler);
// 		}
// 	};

// 	// Handle incoming message
// 	handleIncomingMessage = (data) => {
// 		// Notify all message handlers
// 		this.messageHandlers.forEach((handler) => {
// 			try {
// 				handler(data);
// 			} catch (error) {
// 				console.error("Error in message handler:", error);
// 			}
// 		});
// 	};

// 	// Send message
// 	sendMessage = (text, receiverId) => {
// 		if (!this.socket || this.socket.readyState !== WebSocket.OPEN) {
// 			console.error("WebSocket is not connected");
// 			return Promise.reject(new Error("WebSocket is not connected"));
// 		}

// 		const message = {
// 			type: "MESSAGE",
// 			payload: {
// 				content: text,
// 				receiverId: receiverId,
// 				senderName: "User",
// 				timestamp: new Date().toISOString(),
// 			},
// 		};

// 		return new Promise((resolve, reject) => {
// 			try {
// 				this.socket.send(JSON.stringify(message));
// 				resolve();
// 			} catch (error) {
// 				reject(error);
// 			}
// 		});
// 	};

// 	// Send typing indicator
// 	sendTyping = (receiverId, isTyping) => {
// 		if (!this.socket || this.socket.readyState !== WebSocket.OPEN) {
// 			console.error("WebSocket is not connected");
// 			return;
// 		}

// 		const message = {
// 			type: "TYPING",
// 			payload: {
// 				receiverId: receiverId,
// 				isTyping: isTyping,
// 				senderName: "User",
// 			},
// 		};

// 		try {
// 			this.socket.send(JSON.stringify(message));
// 		} catch (error) {
// 			console.error("Error sending typing indicator:", error);
// 		}
// 	};

// 	// Attempt reconnect
// 	attemptReconnect = (onMessage, onUsersUpdate, onTypingUpdate) => {
// 		if (this.reconnectAttempts >= this.maxReconnectAttempts) {
// 			console.error("Max reconnection attempts reached");
// 			return;
// 		}

// 		this.reconnectAttempts++;
// 		const delay = this.reconnectDelay * Math.pow(2, this.reconnectAttempts - 1);

// 		console.log(
// 			`Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`
// 		);

// 		// Clear any existing reconnect timeout
// 		if (this.reconnectTimeoutId) {
// 			clearTimeout(this.reconnectTimeoutId);
// 		}

// 		this.reconnectTimeoutId = setTimeout(() => {
// 			this.connect(onMessage, onUsersUpdate, onTypingUpdate).catch(
// 				console.error
// 			);
// 		}, delay);
// 	};

// 	// NEW: Disconnect method
// 	disconnect = () => {
// 		console.log("Disconnecting WebSocket...");

// 		// Clear all timeouts
// 		if (this.connectionTimeoutId) {
// 			clearTimeout(this.connectionTimeoutId);
// 			this.connectionTimeoutId = null;
// 		}

// 		if (this.reconnectTimeoutId) {
// 			clearTimeout(this.reconnectTimeoutId);
// 			this.reconnectTimeoutId = null;
// 		}

// 		// Close WebSocket connection
// 		if (this.socket) {
// 			this.socket.close(1000, "Client disconnected");
// 			this.socket = null;
// 		}

// 		// Reset state
// 		this.isConnecting = false;
// 		this.connectionPromise = null;
// 		this.reconnectAttempts = 0;

// 		// Clear handlers
// 		this.messageHandlers = [];
// 		this.userHandlers = [];
// 		this.typingHandlers = [];

// 		console.log("WebSocket disconnected successfully");
// 	};

// 	// Get connection status
// 	isConnected = () => {
// 		return this.socket && this.socket.readyState === WebSocket.OPEN;
// 	};

// 	// Get current socket
// 	getSocket = () => {
// 		return this.socket;
// 	};
// }

// export const websocketService = new WebSocketService();

// import { Client } from "@stomp/stompjs";
// import SockJS from "sockjs-client";

// class WebSocketService {
// 	constructor() {
// 		this.client = null;
// 		this.connected = false;
// 		this.reconnectAttempts = 0;
// 		this.maxReconnectAttempts = 5;
// 		this.reconnectDelay = 1000;
// 		this.subscriptions = new Map();
// 		this.messageHandlers = new Map();
// 		this.connectionPromise = null;
// 	}

// 	connect(userId) {
// 		// Prevent multiple simultaneous connection attempts
// 		if (this.connectionPromise) {
// 			console.log("Connection already in progress");
// 			return this.connectionPromise;
// 		}

// 		// If already connected, return resolved promise
// 		if (this.connected && this.client?.connected) {
// 			console.log("Already connected");
// 			return Promise.resolve();
// 		}

// 		this.connectionPromise = new Promise((resolve, reject) => {
// 			try {
// 				const wsUrl =
// 					process.env.REACT_APP_WS_URL || "http://localhost:8080/ws";
// 				console.log("Connecting to WebSocket:", wsUrl);

// 				// Create STOMP client with SockJS
// 				this.client = new Client({
// 					// Use SockJS for better compatibility
// 					webSocketFactory: () => new SockJS(wsUrl),

// 					// Connection timeout
// 					connectionTimeout: 10000,

// 					// Heartbeat
// 					heartbeatIncoming: 4000,
// 					heartbeatOutgoing: 4000,

// 					// Reconnect
// 					reconnectDelay: this.reconnectDelay,

// 					// Debug logging
// 					debug: (str) => {
// 						if (process.env.NODE_ENV === "development") {
// 							console.log("STOMP Debug:", str);
// 						}
// 					},

// 					onConnect: (frame) => {
// 						console.log("WebSocket connected successfully!", frame);
// 						this.connected = true;
// 						this.reconnectAttempts = 0;

// 						// Resubscribe to all previous subscriptions
// 						this.resubscribeAll();

// 						this.connectionPromise = null;
// 						resolve();
// 					},

// 					onStompError: (frame) => {
// 						console.error("STOMP error:", frame);
// 						this.connected = false;

// 						// Attempt to reconnect
// 						if (this.reconnectAttempts < this.maxReconnectAttempts) {
// 							this.scheduleReconnect();
// 						}

// 						this.connectionPromise = null;
// 						reject(
// 							new Error(
// 								"STOMP error: " + frame.headers?.message || "Unknown error"
// 							)
// 						);
// 					},

// 					onWebSocketError: (event) => {
// 						console.error("WebSocket error:", event);
// 						this.connected = false;
// 						this.connectionPromise = null;
// 						reject(new Error("WebSocket connection error"));
// 					},

// 					onWebSocketClose: (event) => {
// 						console.log("WebSocket closed:", event.code, event.reason);
// 						this.connected = false;

// 						// Only auto-reconnect for abnormal closures
// 						if (
// 							event.code !== 1000 &&
// 							this.reconnectAttempts < this.maxReconnectAttempts
// 						) {
// 							this.scheduleReconnect();
// 						}

// 						this.connectionPromise = null;
// 					},

// 					onDisconnect: () => {
// 						console.log("WebSocket disconnected");
// 						this.connected = false;
// 						this.connectionPromise = null;
// 					},
// 				});

// 				// Activate the client
// 				this.client.activate();
// 			} catch (error) {
// 				console.error("Error creating WebSocket connection:", error);
// 				this.connected = false;
// 				this.connectionPromise = null;
// 				reject(error);
// 			}
// 		});

// 		return this.connectionPromise;
// 	}

// 	scheduleReconnect() {
// 		this.reconnectAttempts++;
// 		const delay = this.reconnectDelay * this.reconnectAttempts;

// 		console.log(
// 			`Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`
// 		);

// 		setTimeout(() => {
// 			if (!this.connected) {
// 				console.log("Attempting to reconnect...");
// 				this.connect().catch((err) => {
// 					console.error("Reconnection failed:", err);
// 				});
// 			}
// 		}, delay);
// 	}

// 	resubscribeAll() {
// 		console.log("Resubscribing to all channels...");
// 		this.subscriptions.forEach((subscription, destination) => {
// 			const handler = this.messageHandlers.get(destination);
// 			if (handler) {
// 				this.subscribe(destination, handler);
// 			}
// 		});
// 	}

// 	subscribe(destination, callback) {
// 		if (!this.client || !this.connected) {
// 			console.warn(
// 				"Cannot subscribe - not connected. Destination:",
// 				destination
// 			);
// 			return null;
// 		}

// 		try {
// 			// Unsubscribe from previous subscription if exists
// 			const existingSubscription = this.subscriptions.get(destination);
// 			if (existingSubscription) {
// 				existingSubscription.unsubscribe();
// 			}

// 			// Subscribe to destination
// 			const subscription = this.client.subscribe(destination, (message) => {
// 				try {
// 					const body = JSON.parse(message.body);
// 					console.log("Received message on", destination, ":", body);
// 					callback(body);
// 				} catch (error) {
// 					console.error("Error parsing message:", error);
// 					callback(message.body);
// 				}
// 			});

// 			this.subscriptions.set(destination, subscription);
// 			this.messageHandlers.set(destination, callback);

// 			console.log("Subscribed to:", destination);
// 			return subscription;
// 		} catch (error) {
// 			console.error("Error subscribing to", destination, ":", error);
// 			return null;
// 		}
// 	}

// 	unsubscribe(destination) {
// 		const subscription = this.subscriptions.get(destination);
// 		if (subscription) {
// 			subscription.unsubscribe();
// 			this.subscriptions.delete(destination);
// 			this.messageHandlers.delete(destination);
// 			console.log("Unsubscribed from:", destination);
// 		}
// 	}

// 	sendMessage(destination, body) {
// 		if (!this.client || !this.connected) {
// 			console.error("Cannot send message - not connected");
// 			throw new Error("WebSocket not connected");
// 		}

// 		try {
// 			this.client.publish({
// 				destination: destination,
// 				body: JSON.stringify(body),
// 			});
// 			console.log("Message sent to", destination, ":", body);
// 		} catch (error) {
// 			console.error("Error sending message:", error);
// 			throw error;
// 		}
// 	}

// 	disconnect() {
// 		console.log("Disconnecting WebSocket...");

// 		// Clear all subscriptions
// 		this.subscriptions.forEach((subscription) => {
// 			subscription.unsubscribe();
// 		});
// 		this.subscriptions.clear();
// 		this.messageHandlers.clear();

// 		// Deactivate client
// 		if (this.client) {
// 			this.client.deactivate();
// 		}

// 		this.connected = false;
// 		this.reconnectAttempts = 0;
// 		this.connectionPromise = null;
// 	}

// 	isConnected() {
// 		return this.connected && this.client?.connected;
// 	}
// }

// // Export singleton instance
// const websocketService = new WebSocketService();
// export default websocketService;

import { Client } from "@stomp/stompjs";
import SockJS from "sockjs-client";

class WebSocketService {
	constructor() {
		this.client = null;
		this.connected = false;
		this.reconnectAttempts = 0;
		this.maxReconnectAttempts = 5;
		this.reconnectDelay = 1000;
		this.subscriptions = new Map();
		this.messageHandlers = new Map();
		this.connectionPromise = null;
	}

	connect(userId) {
		// Prevent multiple simultaneous connection attempts
		if (this.connectionPromise) {
			console.log("Connection already in progress");
			return this.connectionPromise;
		}

		// If already connected, return resolved promise
		if (this.connected && this.client?.connected) {
			console.log("Already connected");
			return Promise.resolve();
		}

		this.connectionPromise = new Promise((resolve, reject) => {
			try {
				const wsUrl = import.meta.env.VITE_WS_URL || "http://localhost:8080/ws";
				console.log("Connecting to WebSocket:", wsUrl);

				// Create STOMP client with SockJS
				this.client = new Client({
					// Use SockJS for better compatibility
					webSocketFactory: () => new SockJS(wsUrl),

					// Connection timeout
					connectionTimeout: 10000,

					// Heartbeat
					heartbeatIncoming: 4000,
					heartbeatOutgoing: 4000,

					// Reconnect
					reconnectDelay: this.reconnectDelay,

					// Debug logging
					debug: (str) => {
						if (import.meta.env.DEV) {
							console.log("STOMP Debug:", str);
						}
					},

					onConnect: (frame) => {
						console.log("✅ WebSocket connected successfully!", frame);
						this.connected = true;
						this.reconnectAttempts = 0;

						// Resubscribe to all previous subscriptions
						this.resubscribeAll();

						this.connectionPromise = null;
						resolve();
					},

					onStompError: (frame) => {
						console.error("❌ STOMP error:", frame);
						this.connected = false;

						// Attempt to reconnect
						if (this.reconnectAttempts < this.maxReconnectAttempts) {
							this.scheduleReconnect();
						}

						this.connectionPromise = null;
						reject(
							new Error(
								"STOMP error: " + (frame.headers?.message || "Unknown error")
							)
						);
					},

					onWebSocketError: (event) => {
						console.error("❌ WebSocket error:", event);
						this.connected = false;
						this.connectionPromise = null;
						reject(new Error("WebSocket connection error"));
					},

					onWebSocketClose: (event) => {
						console.log("🔌 WebSocket closed:", event.code, event.reason);
						this.connected = false;

						// Only auto-reconnect for abnormal closures
						if (
							event.code !== 1000 &&
							this.reconnectAttempts < this.maxReconnectAttempts
						) {
							this.scheduleReconnect();
						}

						this.connectionPromise = null;
					},

					onDisconnect: () => {
						console.log("🔌 WebSocket disconnected");
						this.connected = false;
						this.connectionPromise = null;
					},
				});

				// Activate the client
				this.client.activate();
			} catch (error) {
				console.error("❌ Error creating WebSocket connection:", error);
				this.connected = false;
				this.connectionPromise = null;
				reject(error);
			}
		});

		return this.connectionPromise;
	}

	scheduleReconnect() {
		this.reconnectAttempts++;
		const delay = this.reconnectDelay * this.reconnectAttempts;

		console.log(
			`🔄 Reconnecting in ${delay}ms (attempt ${this.reconnectAttempts}/${this.maxReconnectAttempts})`
		);

		setTimeout(() => {
			if (!this.connected) {
				console.log("🔄 Attempting to reconnect...");
				this.connect().catch((err) => {
					console.error("❌ Reconnection failed:", err);
				});
			}
		}, delay);
	}

	resubscribeAll() {
		console.log("🔄 Resubscribing to all channels...");
		this.subscriptions.forEach((subscription, destination) => {
			const handler = this.messageHandlers.get(destination);
			if (handler) {
				this.subscribe(destination, handler);
			}
		});
	}

	subscribe(destination, callback) {
		if (!this.client || !this.connected) {
			console.warn(
				"⚠️ Cannot subscribe - not connected. Destination:",
				destination
			);
			return null;
		}

		try {
			// Unsubscribe from previous subscription if exists
			const existingSubscription = this.subscriptions.get(destination);
			if (existingSubscription) {
				existingSubscription.unsubscribe();
			}

			// Subscribe to destination
			const subscription = this.client.subscribe(destination, (message) => {
				try {
					const body = JSON.parse(message.body);
					console.log("📨 Received message on", destination, ":", body);
					callback(body);
				} catch (error) {
					console.error("❌ Error parsing message:", error);
					callback(message.body);
				}
			});

			this.subscriptions.set(destination, subscription);
			this.messageHandlers.set(destination, callback);

			console.log("✅ Subscribed to:", destination);
			return subscription;
		} catch (error) {
			console.error("❌ Error subscribing to", destination, ":", error);
			return null;
		}
	}

	unsubscribe(destination) {
		const subscription = this.subscriptions.get(destination);
		if (subscription) {
			subscription.unsubscribe();
			this.subscriptions.delete(destination);
			this.messageHandlers.delete(destination);
			console.log("✅ Unsubscribed from:", destination);
		}
	}

	sendMessage(destination, body) {
		if (!this.client || !this.connected) {
			console.error("❌ Cannot send message - not connected");
			throw new Error("WebSocket not connected");
		}

		try {
			this.client.publish({
				destination: destination,
				body: JSON.stringify(body),
			});
			console.log("✅ Message sent to", destination, ":", body);
		} catch (error) {
			console.error("❌ Error sending message:", error);
			throw error;
		}
	}

	disconnect() {
		console.log("🔌 Disconnecting WebSocket...");

		// Clear all subscriptions
		this.subscriptions.forEach((subscription) => {
			subscription.unsubscribe();
		});
		this.subscriptions.clear();
		this.messageHandlers.clear();

		// Deactivate client
		if (this.client) {
			this.client.deactivate();
		}

		this.connected = false;
		this.reconnectAttempts = 0;
		this.connectionPromise = null;
	}

	isConnected() {
		return this.connected && this.client?.connected;
	}
}

// Export singleton instance
const websocketService = new WebSocketService();
export default websocketService;
