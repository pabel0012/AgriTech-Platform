# Chat System - WebSocket + Thread Files (Farmers 🧑‍🌾 & Experts 👨‍🏫)

## Chat System Architecture
**Location:** `Backend/src/main/java/com/example/assignment/chat/`

---

## 📁 **11 Total Files**

### **1. WEBSOCKET CONFIGURATION FILES** 🔧

#### **WebSocketConfig.java**
- **Path:** `chat/config/WebSocketConfig.java`
- **Purpose:** STOMP + SockJS configuration
- **Key Stuff:**
  - `@EnableWebSocketMessageBroker` - Enables WebSocket messaging
  - Endpoint: `/ws` - Main WebSocket connection point
  - Message broker: `/topic` (broadcast), `/queue` (point-to-point)
  - SockJS fallback for older browsers
  - Message size limits (128KB), Send time limits (20s)

#### **WebSocketEventListener.java**
- **Path:** `chat/config/WebSocketEventListener.java`
- **Purpose:** Handles WebSocket connect/disconnect events
- **Key Features:**
  - `@EventListener` - Listens to connection events
  - Tracks user sessions
  - Handles disconnection cleanup

---

### **2. CONTROLLER FILES** 🎮

#### **WebSocketChatController.java** ⭐⭐⭐
- **Path:** `chat/controller/WebSocketChatController.java`
- **Purpose:** Handles real-time WebSocket messages
- **Endpoints:**
  - `@MessageMapping("/chat")` - Receive messages from WebSocket
  - `@SendTo("/topic/messages")` - Broadcast to all users
  - Uses **WebSocket** for real-time communication

#### **ChatController.java** ⭐⭐
- **Path:** `chat/controller/ChatController.java`
- **Purpose:** REST API for chat operations
- **Endpoints:**
  - GET/POST messages
  - Fetch conversation history
  - Uses **HTTP REST** (not WebSocket)

---

### **3. SERVICE FILES** 🔄

#### **ChatService.java** ⭐⭐⭐ (MOST IMPORTANT)
- **Path:** `chat/service/ChatService.java`
- **Purpose:** Main chat business logic with **ASYNC THREADING**
- **Thread Pool Used:** `chatThreadPoolExecutor`
- **@Async Methods (Thread-based):**
  1. `saveMessage()` - Saves message to DB (async)
  2. `sendMessageToExpert()` - Routes message to expert (async + thread)
  3. `sendMessageToFarmer()` - Routes message to farmer (async + thread)
  4. `fetchConversation()` - Retrieves chat history (async)
  5. `fetchConversationsByUser()` - Lists all conversations (async)
  6. `markMessagesAsRead()` - Updates read status (async)
  7. `getAllExpertsSessions()` - Gets active experts (async)
  8. `notifyExpertOnline()` - Notification on expert online (notificationThreadPoolExecutor)
  9. `notifyExpertOffline()` - Notification on expert offline (notificationThreadPoolExecutor)

**Key Features:**
- Uses `@Async("chatThreadPoolExecutor")` for concurrent message handling
- Thread pool processes multiple messages in parallel
- Non-blocking operations

#### **ChatSessionManager.java**
- **Path:** `chat/service/ChatSessionManager.java`
- **Purpose:** Manages active chat sessions
- **Features:**
  - Tracks connected users
  - Session lifecycle management
  - Handles user presence (online/offline)

#### **ThreadPoolMonitoringService.java** 📊
- **Path:** `chat/service/ThreadPoolMonitoringService.java`
- **Purpose:** Monitors thread pool performance
- **Metrics:**
  - Active threads count
  - Queue size
  - Task completion stats
  - Throughput monitoring

---

### **4. ENTITY & DTO FILES** 📦

#### **ChatMessage.java**
- **Path:** `chat/entity/ChatMessage.java`
- **Purpose:** Database entity for chat messages
- **Fields:** message ID, sender, receiver, content, timestamp, read status

#### **ChatMessageDto.java**
- **Path:** `chat/dto/ChatMessageDto.java`
- **Purpose:** DTO for message transfer
- **Usage:** Between frontend and backend

#### **ChatNotificationDto.java**
- **Path:** `chat/dto/ChatNotificationDto.java`
- **Purpose:** DTO for real-time notifications

---

### **5. REPOSITORY FILES** 💾

#### **ChatMessageRepository.java**
- **Path:** `chat/repository/ChatMessageRepository.java`
- **Purpose:** Database operations for chat messages
- **Methods:** Save, find, query messages from DB

---

## 🔌 **THREAD + SOCKET SUMMARY**

| File | WebSocket | Thread | Purpose |
|------|-----------|--------|---------|
| **WebSocketConfig.java** | ✅ STOMP/SockJS | ❌ | Configuration |
| **WebSocketChatController.java** | ✅ @MessageMapping | ❌ | Real-time messages |
| **ChatService.java** | ❌ | ✅ @Async | Async processing |
| **ThreadPoolMonitoringService.java** | ❌ | ✅ | Monitor threads |
| **ChatSessionManager.java** | ✅ | ✅ | Session + threads |
| **WebSocketEventListener.java** | ✅ | ❌ | Listen to events |
| **ChatController.java** | ❌ | ❌ | REST API only |

---

## ⚡ **HOW IT WORKS**

### **Message Flow (Farmers → Experts)**

```
Frontend (Farmers)
       ↓
   WebSocket Connection (port 8080/ws)
       ↓
WebSocketChatController receives message
       ↓
ChatService.sendMessageToExpert() [ASYNC - Thread Pool]
       ↓
Message saved to DB (ChatMessageRepository)
       ↓
Notification sent to Expert [ASYNC - Notification Thread Pool]
       ↓
Expert receives via WebSocket
       ↓
Frontend (Experts)
```

### **Thread Pools**

1. **chatThreadPoolExecutor** (Main Chat Pool)
   - Core threads: 10
   - Max threads: 50
   - Queue size: 100
   - Handles message sending, saving, fetching

2. **notificationThreadPoolExecutor** (Notification Pool)
   - Handles online/offline notifications
   - Expert alerts
   - Separate from chat processing

3. **websocketThreadPoolExecutor** (WebSocket Pool)
   - Handles WebSocket transport
   - Connection/disconnection events

---

## 📊 **TEST CONFIGURATION**

**TestAsyncConfig.java** - Test thread pool setup (for testing)

---

## 🎯 **QUICK ANSWER TO YOUR QUESTION**

**Files using Thread + Socket:**

1. **WebSocketConfig.java** - Socket config
2. **WebSocketChatController.java** - Real-time socket
3. **ChatService.java** - Async threads (@Async)
4. **ChatSessionManager.java** - Session + threads
5. **ThreadPoolMonitoringService.java** - Thread monitoring
6. **WebSocketEventListener.java** - Event handling

**Main Orchestrator:** `ChatService.java` ⭐

---

**Date:** January 18, 2026
**Total Active Connections:** STOMP + 3 Thread Pools
