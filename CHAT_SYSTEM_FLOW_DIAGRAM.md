# Chat System Flow Diagram

## How Names Are Displayed

```
┌─────────────────────────────────────────────────────────────┐
│                    CHAT INTERFACE                           │
├─────────────────────────────────────────────────────────────┤
│                                                              │
│  HEADER (Shows LOGGED-IN USER)                             │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  [Arrow] [Avatar:K]  Kaisa (কৃষি বিশেষজ্ঞ)        │   │
│  │                      ● সক্রিয় আছেন               │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
│  MESSAGES (Shows WHO SENT EACH MESSAGE)                    │
│  ┌─────────────────────────────────────────────────────┐   │
│  │  [Avatar:R] Rohim mia (কৃষক)                       │   │
│  │  ┌───────────────────────┐                          │   │
│  │  │ আমার ধান রোগ হয়েছে   │ ← LEFT (RECEIVED)       │   │
│  │  └───────────────────────┘                          │   │
│  │                                                      │   │
│  │                  ┌───────────────────────┐           │   │
│  │                  │ কী রকম সমস্যা?       │           │   │
│  │                  └───────────────────────┘           │   │
│  │                  Kaisa (কৃষি বিশেষজ্ঞ) ← RIGHT      │   │
│  │                  (SENT)                              │   │
│  │                                                      │   │
│  │  [Avatar:R] Rohim mia (কৃষক)                       │   │
│  │  ┌───────────────────────┐                          │   │
│  │  │ পাতায় দাগ পড়েছে      │ ← LEFT (RECEIVED)       │   │
│  │  └───────────────────────┘                          │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
│  INPUT BOX                                                  │
│  ┌─────────────────────────────────────────────────────┐   │
│  │ [+] টাইপ করুন... [😊] [📎] [🎤] [>]              │   │
│  └─────────────────────────────────────────────────────┘   │
│                                                              │
└─────────────────────────────────────────────────────────────┘
```

## Data Flow

### 1. Login Flow

```
User Logs In (Kaisa)
    ↓
Backend validates credentials
    ↓
Returns JWT + User Object: { id: 2, fullName: "Kaisa", role: "EXPERT" }
    ↓
AuthContext stores: { user: { fullName: "Kaisa", role: "EXPERT" } }
    ↓
currentUserName = "Kaisa"
currentUserRole = "EXPERT" → "কৃষি বিশেষজ্ঞ"
```

### 2. Open Chat Flow

```
Click on Rohim mia's conversation
    ↓
userId = 3
    ↓
useEffect triggers:
  - loadConversation(1, 3)
  - getUserById(3)
    ↓
API Returns: { id: 3, fullName: "Rohim mia", role: "FARMER" }
    ↓
setChatUser({
  id: 3,
  name: "Rohim mia",
  role: "কৃষক",
  ...otherData
})
    ↓
Header shows: "Kaisa" (logged-in user)
Messages loaded from DB with senderName field
```

### 3. Send Message Flow

```
User types: "আমার ধান রোগ হয়েছে"
    ↓
Click Send
    ↓
handleSendMessage() called with text content
    ↓
Call sendMessage with:
  - receiverId: 3 (Rohim mia)
  - content: "আমার ধান রোগ হয়েছে"
  - senderName: "Kaisa" (currentUserName)
  - receiverName: "Rohim mia" (chatUser.name)
  - senderRole: "কৃষি বিশেষজ্ঞ" (currentUserRole)
  - receiverRole: "কৃষক" (chatUser.role)
    ↓
Backend saves to DB:
  {
    senderId: 2,
    senderName: "Kaisa",
    senderRole: "EXPERT",
    receiverId: 3,
    receiverName: "Rohim mia",
    receiverRole: "FARMER",
    content: "আমার ধান রোগ হয়েছে",
    ...timestamp
  }
    ↓
Message displayed RIGHT-aligned (because isOwn = true)
Show "Kaisa (কৃষি বিশেষজ্ঞ)" above message
```

### 4. Receive Reply Flow

```
Rohim mia (in separate browser) sends:
"পাতায় দাগ পড়েছে"
    ↓
Backend saves with:
  - senderName: "Rohim mia"
  - senderRole: "FARMER"
    ↓
Kaisa's chat loads new message:
  msg.senderName = "Rohim mia"
  msg.senderRole = "FARMER"
    ↓
isOwn = ("Rohim mia" === "Kaisa") = FALSE
    ↓
Message displayed LEFT-aligned
Show "Rohim mia (কৃষক)" above message
Avatar shows "R"
```

## State Management

### AuthContext

```javascript
{
  user: {
    id: 2,
    fullName: "Kaisa",
    email: "kaisa@gmail.com",
    role: "EXPERT"
  }
}
```

### ChatContext

```javascript
{
	messages: [
		{
			id: 1,
			senderId: 2,
			senderName: "Kaisa", // ← From database
			senderRole: "EXPERT",
			receiverId: 3,
			receiverName: "Rohim mia",
			receiverRole: "FARMER",
			content: "কী রকম সমস্যা?",
			createdAt: "2026-01-15T10:30:00",
			read: true,
			status: "read",
		},
		{
			id: 2,
			senderId: 3,
			senderName: "Rohim mia", // ← From database
			senderRole: "FARMER",
			receiverId: 2,
			receiverName: "Kaisa",
			receiverRole: "EXPERT",
			content: "পাতায় দাগ পড়েছে",
			createdAt: "2026-01-15T10:31:00",
			read: true,
			status: "read",
		},
	];
}
```

## Component Hierarchy

```
ChatPage
  ├── ChatBox
  │   ├── Header
  │   │   └── Shows: currentUserName ("Kaisa")
  │   │
  │   ├── Messages Container
  │   │   ├── ChatMessage (msg 1)
  │   │   │   ├── Shows: "Kaisa" (right-aligned, blue)
  │   │   │
  │   │   └── ChatMessage (msg 2)
  │   │       └── Shows: "Rohim mia" (left-aligned, white)
  │   │
  │   └── ChatInput
  │       └── Sends with currentUserName
  │
  └── UserInfoPanel (optional - shows chat partner details)
      └── Shows: chatUser.name ("Rohim mia")
```

## Key Variables

| Variable          | Value                  | Source                      | Usage                   |
| ----------------- | ---------------------- | --------------------------- | ----------------------- |
| `currentUserName` | "Kaisa"                | AuthContext (user.fullName) | Header, msg isOwn check |
| `currentUserRole` | "EXPERT"               | AuthContext (user.role)     | Send with message       |
| `chatUser.name`   | "Rohim mia"            | API getUserById(3)          | Display in messages     |
| `chatUser.role`   | "FARMER"               | API getUserById(3)          | Send with message       |
| `msg.senderName`  | "Kaisa" or "Rohim mia" | Database (ChatMessage)      | Display in ChatMessage  |
| `msg.senderRole`  | "EXPERT" or "FARMER"   | Database (ChatMessage)      | Display in ChatMessage  |

## Test Scenarios

### Scenario 1: Kaisa (Expert) chats with Rohim (Farmer)

**Initial State:**

- Logged-in: Kaisa
- Header shows: "Kaisa ● সক্রিয় আছেন"

**Kaisa sends:** "আমার সাথে পরামর্শ করুন"

- Right-aligned, blue background
- Label: "Kaisa (কৃষি বিশেষজ্ঞ)"

**Rohim replies:** "ঠিক আছে, আমার সমস্যা কী?"

- Left-aligned, white background
- Label: "Rohim mia (কৃষক)"

### Scenario 2: Rohim (Farmer) logs in separately

**Initial State:**

- Logged-in: Rohim mia
- Header shows: "Rohim mia ● সক্রিয় আছেন"

**In same conversation:**

- "Kaisa (কৃষি বিশেষজ্ঞ)" message appears LEFT (because Rohim is looking at Kaisa's message)
- "Rohim mia (কৃষক)" message appears RIGHT (because it's his own message)

### Scenario 3: New farmer registers as "Abul Hosen"

**Login:**

- AuthContext gets: { fullName: "Abul Hosen", role: "FARMER" }

**First message to expert:**

- Sends with senderName: "Abul Hosen"
- Expert sees: "Abul Hosen (কৃষক)" left-aligned

**Expert replies:**

- Sends with senderName: "Expert Name"
- Abul sees: "Expert Name (কৃষি বিশেষজ্ঞ)" left-aligned

---

**Status:** ✅ Implementation ensures every message shows the correct sender name regardless of who's logged in or their role.
