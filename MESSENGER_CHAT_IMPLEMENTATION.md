# Messenger-Style Chat Implementation Guide

## Overview

একটি সম্পূর্ণ Messenger-স্টাইল চ্যাট সিস্টেম বাস্তবায়ন করা হয়েছে যেখানে:

1. **মেসেজ পজিশনিং**: নিজের মেসেজ ডান দিকে (right), অন্যের মেসেজ বাম দিকে (left)
2. **প্রেরক পরিচয়**: প্রতিটি মেসেজে প্রেরকের নাম এবং রোল প্রদর্শিত হয়

## System Architecture

### Frontend Components Updated

#### 1. **ChatMessage.jsx**

File: `Frontend/src/components/chat/ChatMessage.jsx`

**পরিবর্তন:**

- মেসেজ লেআউট: `isOwn` property অনুযায়ী ডান বা বাম পজিশন
- প্রেরক নাম প্রদর্শন: উভয় সেন্ড এবং রিসিভ মেসেজের সাথে
- প্রেরক রোল প্রদর্শন: মেসেজের উপরে ছোট টেক্সটে

```jsx
// মেসেজ পজিশনিং
<div className={`flex ${isOwn ? "justify-end" : "justify-start"}`}>

// প্রেরক নাম প্রদর্শন
{showAvatar && (
  <div className={`text-xs font-medium ${isOwn ? "text-right" : "text-left"}`}>
    <span className={isOwn ? "text-blue-600 font-semibold" : "text-gray-700 font-semibold"}>
      {senderName}
    </span>
    {senderRole && (
      <span className={`ml-2 text-[10px]`}>
        ({senderRole})
      </span>
    )}
  </div>
)}

// মেসেজ বাবল স্টাইল
<div className={`rounded-2xl ${isOwn ? "bg-blue-500 text-white" : "bg-white text-gray-800"}`}>
```

**Color Coding:**

- নিজের মেসেজ: Blue background with white text
- অন্যের মেসেজ: White background with gray text

#### 2. **ChatBox.jsx**

File: `Frontend/src/components/chat/ChatBox.jsx`

**পরিবর্তন:**

- `useAuth` hook যুক্ত করা: লগইন করা ব্যবহারকারীর তথ্য পেতে
- `currentUserName` এবং `currentUserRole` সেট করা
- `sendMessage` ফাংশনে সঠিক নাম এবং রোল পাস করা
- মেসেজ রেন্ডারিং: `senderName === currentUserName` দিয়ে `isOwn` নির্ধারণ

```jsx
// Auth context থেকে তথ্য নেওয়া
const { user: currentUser } = useAuth();
const currentUserName = currentUser?.name || "আপনি";
const currentUserRole = currentUser?.role || "কৃষক";

// মেসেজ পাঠানো
await sendMessage(
	parseInt(userId),
	text,
	"TEXT",
	currentUserName, // senderName
	chatUser.name, // receiverName
	currentUserRole, // senderRole
	chatUser.role // receiverRole
);

// মেসেজ রেন্ডারিং
<ChatMessage
	isOwn={msg.senderName === currentUserName}
	senderName={msg.senderName}
	senderRole={msg.senderRole}
	// ... other props
/>;
```

#### 3. **ChatContext.jsx**

File: `Frontend/src/context/ChatContext.jsx`

**পরিবর্তন:**

- `sendMessage` function signature আপডেট করা
- `senderRole` এবং `receiverRole` parameters যুক্ত করা
- Message DTO তে রোল তথ্য অন্তর্ভুক্ত করা

```jsx
const sendMessage = useCallback(
	async (
		receiverId,
		content,
		type = "TEXT",
		senderName = "Current User",
		receiverName = "User",
		senderRole = "User", // ✅ নতুন
		receiverRole = "User" // ✅ নতুন
	) => {
		const messageDto = {
			senderId: currentUserId,
			senderName: senderName,
			senderRole: senderRole, // ✅ নতুন
			receiverId: receiverId,
			receiverName: receiverName,
			receiverRole: receiverRole, // ✅ নতুন
			content: content,
			messageType: type,
		};
		// ... rest of the function
	}
);
```

### Backend Support

#### Database/Entity Structure

File: `Backend/src/main/java/com/example/assignment/chat/entity/ChatMessage.java`

**Fields:**

```java
private Long senderId;
private String senderName;        // ✅ প্রেরকের নাম
private String senderRole;        // ✅ প্রেরকের রোল
private Long receiverId;
private String receiverName;      // ✅ প্রাপকের নাম
private String receiverRole;      // ✅ প্রাপকের রোল
private String content;
// ... other fields
```

#### REST API

File: `Backend/src/main/java/com/example/assignment/chat/controller/ChatController.java`

**POST /api/chat/messages**

```json
{
	"senderId": 1,
	"senderName": "কাসিয়া হাসান",
	"senderRole": "কৃষি বিশেষজ্ঞ",
	"receiverId": 2,
	"receiverName": "রহিম মিয়া",
	"receiverRole": "কৃষক",
	"content": "আপনার ধানের জন্য নতুন সার ব্যবহার করুন",
	"messageType": "TEXT"
}
```

## User Registration & Authentication

### How It Works

1. **Registration Phase:**

   ```
   Expert/Farmer fills registration form with:
   - Email/Phone
   - Password
   - Name ✅ (এটি সংরক্ষিত হয়)
   - Role (Expert/Farmer)
   ```

2. **Authentication Phase:**

   ```
   Login after registration stores user info in:
   - localStorage (browser)
   - AuthContext (React state)
   ```

3. **Chat Phase:**
   ```
   When sending message:
   - Get current user name from AuthContext
   - Send with message
   - Receiver sees that name in chat
   ```

### Example Flow

**Scenario 1: Expert Registration**

```
1. Expert "কাসিয়া হাসান" registers with role "Expert"
2. Login করলে AuthContext এ { name: "কাসিয়া হাসান", role: "Expert" }
3. যখন Farmer দের সাথে কথা বলে, তারা দেখে:
   ├─ Farmer দের কাছে: "কাসিয়া হাসান (কৃষি বিশেষজ্ঞ)" নামে মেসেজ
   └─ Right side এ (কারণ এটি তার মেসেজ)
```

**Scenario 2: Farmer Registration**

```
1. Farmer "রহিম মিয়া" registers with role "Farmer"
2. Login করলে AuthContext এ { name: "রহিম মিয়া", role: "Farmer" }
3. যখন Expert দের সাথে কথা বলে, তারা দেখে:
   ├─ Expert এর কাছে: "রহিম মিয়া (কৃষক)" নামে মেসেজ
   └─ Right side এ (কারণ এটি তার মেসেজ)
```

## UI Layout Examples

### Chat Interface

```
┌─────────────────────────────────────────┐
│  Expert Chat View                       │
│─────────────────────────────────────────┤
│                                         │
│  বাম দিক (Left Side - Farmer's message)│
│  ┌───────────────────────┐              │
│  │ রহিম মিয়া (কৃষক)     │              │
│  │ আপনার ধানে রোগ দেখা │              │
│  │ যাচ্ছে                │              │
│  │ 10:30 AM      ✓      │              │
│  └───────────────────────┘              │
│                                         │
│              ডান দিক (Right Side)      │
│              - Expert's message        │
│                    ┌───────────────────┐│
│                    │ কাসিয়া হাসান     ││
│                    │ (কৃষি বিশেষজ্ঞ)  ││
│                    │ নতুন ওষুধ ব্যবহার││
│                    │ করুন            ││
│                    │   10:31 AM ✓✓    ││
│                    └───────────────────┘│
│                                         │
└─────────────────────────────────────────┘
```

## Technical Specifications

### Message Data Structure

```javascript
{
  id: UUID,
  senderId: number,
  senderName: string,        // ✅ প্রেরকের নাম
  senderRole: string,        // ✅ প্রেরকের রোল
  receiverId: number,
  receiverName: string,      // ✅ প্রাপকের নাম
  receiverRole: string,      // ✅ প্রাপকের রোল
  content: string,           // মেসেজ কন্টেন্ট
  messageType: "TEXT|FILE|IMAGE",
  status: "sending|sent|delivered|read",
  createdAt: ISO8601,
  updatedAt: ISO8601,
  isRead: boolean
}
```

## Current User Identification

```javascript
// চ্যাটবক্স এ
const currentUser = useAuth(); // লগইন করা ব্যবহারকারী
const currentUserName = currentUser?.name; // "কাসিয়া হাসান"

// মেসেজ পাঠানোর সময়
await sendMessage(
	receiverId,
	text,
	"TEXT",
	currentUserName, // ✅ এটি পাঠানো হয়
	receiverName,
	currentUserRole,
	receiverRole
);

// মেসেজ রেন্ডার করার সময়
isOwn = msg.senderName === currentUserName; // ✅ তুলনা করা হয়
```

## Implementation Checklist

- [x] ChatMessage component - right/left layout
- [x] ChatMessage component - sender name display
- [x] ChatMessage component - sender role display
- [x] ChatBox component - use AuthContext
- [x] ChatBox component - pass correct names
- [x] ChatContext - accept role parameters
- [x] ChatContext - send role to backend
- [x] Backend - handle role in DTO
- [x] Color coding - blue for own messages, white for others

## Testing Steps

1. **Register two users:**

   - Expert: "কাসিয়া হাসান" (Expert role)
   - Farmer: "রহিম মিয়া" (Farmer role)

2. **Login as Expert and send message:**

   - Should appear on RIGHT side in blue
   - "কাসিয়া হাসান (কৃষি বিশেষজ্ঞ)" name should show

3. **Login as Farmer and reply:**

   - Should appear on LEFT side in white
   - "রহিম মিয়া (কৃষক)" name should show

4. **Login as Expert again:**
   - Should see Farmer's message on LEFT
   - Should see Expert's message on RIGHT

## Future Enhancements

- [ ] Group chat support
- [ ] Read receipts with timestamps
- [ ] Typing indicators
- [ ] User online/offline status
- [ ] Message reactions (thumbs up, etc)
- [ ] Media sharing
- [ ] Message search
- [ ] Chat archiving
