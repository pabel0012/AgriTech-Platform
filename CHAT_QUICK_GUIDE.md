# Quick Reference: Messenger-Style Chat

## সিস্টেম এখন কীভাবে কাজ করে

### 📍 মেসেজ পজিশনিং

```
Your Message (Right Side - Blue)          Other Person's Message (Left Side - White)
┌──────────────────────┐                 ┌──────────────────────┐
│ আপনার নাম (আপনার)  │                 │ অন্যের নাম (তার ভূমিকা) │
│ আপনার মেসেজ টেক্সট │                 │ অন্যের মেসেজ টেক্সট │
│    10:30 AM ✓✓       │                 │ 10:31 AM       ✓    │
└──────────────────────┘                 └──────────────────────┘
```

### 🔐 User Registration & Authentication

**Step 1: Register**

```
Name: কাসিয়া হাসান
Email: kasiah@example.com
Password: ****
Role: কৃষি বিশেষজ্ঞ (Expert) / কৃষক (Farmer)
↓
✅ Stored in Database
```

**Step 2: Login**

```
Email & Password
↓
✅ Stored in AuthContext
✅ Available in whole app as: useAuth().user.name
```

**Step 3: Chat**

```
When sending message:
currentUserName = useAuth().user.name  // "কাসিয়া হাসান"
↓
Message sent with name
↓
Receiver sees "কাসিয়া হাসান" as sender
```

## 📝 Modified Files

### Frontend Changes

```
Frontend/src/components/chat/ChatMessage.jsx
├─ Display sender name above message
├─ Display sender role below name
├─ Right alignment for own messages
└─ Left alignment for others' messages

Frontend/src/components/chat/ChatBox.jsx
├─ Import useAuth hook
├─ Get current user from AuthContext
└─ Pass correct names to sendMessage

Frontend/src/context/ChatContext.jsx
└─ Update sendMessage to accept role parameters
```

### Backend (Already Supports)

```
Backend/src/main/java/.../chat/
├─ ChatMessage.java (has senderRole, receiverRole fields)
├─ ChatMessageDto.java (has role fields)
├─ ChatService.java (handles roles)
└─ ChatController.java (REST endpoints)
```

## 🎨 Visual Design

### Message Bubble Colors

- **Own Message**: Blue background (#3b82f6) + White text
- **Other Message**: White background + Gray text (#1f2937)

### Name Display

- **Own Message**: Blue text, bold
- **Other Message**: Gray text, bold
- **Role**: Smaller text in parentheses

## 💾 Data Flow

```
User Types Message
    ↓
ChatBox.handleSendMessage()
    ↓
sendMessage(
  receiverId,
  text,
  "TEXT",
  currentUserName,      // From AuthContext
  receiverName,
  currentUserRole,      // From AuthContext
  receiverRole
)
    ↓
ChatContext sends to API
    ↓
Backend saves to database with all details
    ↓
Message received back in ChatBox
    ↓
Rendered in ChatMessage component
    ├─ isOwn = (msg.senderName === currentUserName)
    └─ Color & position adjusted accordingly
```

## 🧪 Testing Example

### Scenario 1: Expert to Farmer

```
Expert "কাসিয়া হাসান" Login
    ↓
Open chat with Farmer "রহিম মিয়া"
    ↓
Send: "নতুন সার ব্যবহার করুন"
    ↓
In Farmer's view:
┌───────────────────────────────┐
│ কাসিয়া হাসান (কৃষি বিশেষজ্ঞ) │ ← Left, White bg
│ নতুন সার ব্যবহার করুন       │
│ 10:30 AM              ✓      │
└───────────────────────────────┘
```

### Scenario 2: Farmer to Expert

```
Farmer "রহিম মিয়া" Login
    ↓
Open chat with Expert "কাসিয়া হাসান"
    ↓
Send: "সার কোথায় পাব?"
    ↓
In Expert's view:
              ┌────────────────────────┐
              │ রহিম মিয়া (কৃষক)     │ ← Right, Blue bg
              │ সার কোথায় পাব?    │
              │      10:31 AM ✓✓     │
              └────────────────────────┘
```

## 🔄 Real-time Updates

**When message is sent:**

1. Message stored in database with all details
2. ChatContext receives it
3. If you are the sender: appears on RIGHT (Blue)
4. If you are the receiver: appears on LEFT (White)
5. Your name displayed either way

## ⚙️ Key Technical Details

### AuthContext Usage

```javascript
import { useAuth } from "../../context/AuthContext";

const { user } = useAuth();
const currentUserName = user?.name; // "কাসিয়া হাসান"
const currentUserRole = user?.role; // "কৃষি বিশেষজ্ঞ"
```

### Message Comparison

```javascript
// Determine if message is yours
const isOwn = msg.senderName === currentUserName;

// Apply styling based on isOwn
className={isOwn ? "bg-blue-500 text-white justify-end" : "bg-white text-gray-800 justify-start"}
```

### API Request Format

```json
POST /api/chat/messages
{
  "senderId": 1,
  "senderName": "কাসিয়া হাসান",
  "senderRole": "কৃষি বিশেষজ্ঞ",
  "receiverId": 2,
  "receiverName": "রহিম মিয়া",
  "receiverRole": "কৃষক",
  "content": "নতুন সার ব্যবহার করুন",
  "messageType": "TEXT"
}
```

## ✅ Everything Implemented

- [x] Name display in messages
- [x] Role display in messages
- [x] Right side for own messages
- [x] Left side for others' messages
- [x] Color differentiation
- [x] AuthContext integration
- [x] Backend support
- [x] Database support

## 🚀 Ready to Use!

Just ensure:

1. Users register with their name
2. Users login with their credentials
3. Chat will automatically show names correctly
4. Messages will position left/right accordingly
