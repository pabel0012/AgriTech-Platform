# Frontend Files - সম্পূর্ণ লিস্ট (পাথ সহ)

## 📁 **FRONTEND FOLDER STRUCTURE**

---

## 🎨 **1. COMPONENTS FOLDER** - UI কম্পোনেন্টস

### 🔐 **Authentication**
- `components/LoginPage.jsx` - লগইন পেজ (ইমেইল + পাসওয়ার্ড ফর্ম)
- `components/ProtectedRoute.jsx` - শুধুমাত্র লগড-ইন ইউজারদের অনুমতি

### 🏠 **Home Page Components**
- `components/Hero.jsx` - মেইন ব্যানার (শিরোনাম, বাটন)
- `components/Features.jsx` - বৈশিষ্ট্য কার্ড (6টি মূল ফিচার)
- `components/Footer.jsx` - ফুটার (লিংক, যোগাযোগ)
- `components/Navbar.jsx` - নেভিগেশন বার (মেনু, লগইন বাটন, 🌍 ভাষা সুইচার)

### 📄 **Page Components**
- `components/FeaturesPage.jsx` ⭐⭐⭐ - **সবচেয়ে বড়**: মাটি বিশ্লেষণ, রোগ সনাক্তকরণ, ঋতু-ভিত্তিক ফসল (REAL-TIME)
- `components/AboutPage.jsx` - আমাদের সম্পর্কে
- `components/ServicesPage.jsx` - সেবা তালিকা
- `components/TestimonialsPage.jsx` - সফলতার গল্প + রিভিউ
- `components/ShopPage.jsx` - পণ্য বিক্রয় (সার/সার্টিফিকেট)
- `components/News.jsx` - সর্বশেষ খবর

### 💬 **Chat System Components**
- `components/ChatPage.jsx` - মূল চ্যাট পেজ (কৃষক-এক্সপার্ট)
- `components/ChatbotPage.jsx` - AI চ্যাটবট পেজ
- `components/chat/ChatBox.jsx` - চ্যাট উইন্ডো (মেসেজ ডিসপ্লে)
- `components/chat/ChatInput.jsx` - মেসেজ ইনপুট বক্স
- `components/chat/ChatMessage.jsx` - একটি মেসেজ কম্পোনেন্ট
- `components/chat/ChatUserList.jsx` - সক্রিয় ইউজারদের লিস্ট
- `components/chat/ChatIcon.jsx` - চ্যাট আইকন (নোটিফিকেশন বাজ)

### 🔔 **Notification & Monitoring**
- `components/NotificationBell.jsx` - রিয়েল-টাইম নোটিফিকেশন বেল (আবহাওয়া, দাম, সতর্কতা)
- `components/WeatherForecast.jsx` - আবহাওয়া পূর্বাভাস (5 দিনের তাপমাত্রা)

### 👨‍💼 **Admin Panel Components**
- `components/AdminPanel.jsx` - অ্যাডমিন হোম ড্যাশবোর্ড
- `components/AdminDashboard.jsx` - অ্যানালিটিক্স ড্যাশবোর্ড
- `components/AdminAnalytics.jsx` - গ্রাফ ও চার্ট
- `components/AdminLayout.jsx` - অ্যাডমিন লেআউট টেমপ্লেট
- `components/AdminOrders.jsx` - অর্ডার ম্যানেজমেন্ট
- `components/AdminAccessories.jsx` - পণ্য ম্যানেজমেন্ট
- `components/UserManagementPage.jsx` - ইউজার ম্যানেজমেন্ট (ব্লক/আনব্লক)

### 🛠️ **Utility Components**
- `components/Modal.jsx` - পপ-আপ ডায়ালগ
- `components/ImageWithLoader.jsx` - ইমেজ লোডিং স্পিনার
- `components/UserFormModal.jsx` - ইউজার এডিট ফর্ম (অ্যাডমিন)
- `components/Testimonials.jsx` - টেস্টিমোনিয়াল কার্ড (পুনর্ব্যবহারযোগ্য)

### 📐 **Layout**
- `components/layout/Navbar.jsx` - লেআউট নেভিগেশন বার

---

## 🌍 **2. CONTEXT FOLDER** - গ্লোবাল স্টেট ম্যানেজমেন্ট

### State Providers (React Context API)
- `context/AuthContext.jsx` - লগইন স্টেট (ইউজার, টোকেন, লগআউট)
- `context/ChatContext.jsx` - চ্যাট স্টেট (মেসেজ, সক্রিয় চ্যাট)
- `context/JobApplicationsContext.jsx` - চাকরি আবেদন স্টেট (সংরক্ষিত)
- `context/LanguageContext.jsx` ⭐ - **ভাষা স্টেট** (বাংলা/ইংরেজি - localStorage সহ)

**ব্যবহার:** সব পেজ থেকে এই Context ব্যবহার করে গ্লোবাল ডেটা অ্যাক্সেস করে

---

## 🎣 **3. HOOKS FOLDER** - রিকার্জন লজিক

- `hooks/useChat.jsx` - চ্যাট হুক (মেসেজ পাঠানো, ফেচ করা)

---

## 📡 **4. UTILS FOLDER** - API সার্ভিসেস

### API সংযোগ ফাংশনস
- `utils/authApi.js` - লগইন/রেজিস্টার API কল
  - `loginUser(email, password)` 
  - `registerUser(name, email, password)`

- `utils/chatApi.js` - চ্যাট API কল
  - `sendMessage(text, recipientId)`
  - `fetchMessages(conversationId)`
  - `getConversations()`

- `utils/chatbotApi.js` - চ্যাটবট API কল
  - `sendChatbotMessage(question)`

- `utils/shopApi.js` - শপ/পণ্য API
  - `fetchProducts()`
  - `createOrder(items)`
  - `getOrders()`

- `utils/adminApi.js` - অ্যাডমিন API
  - `getUsers()`
  - `blockUser(userId)`
  - `getAnalytics()`

- `utils/websocketService.js` ⭐⭐⭐ - **WebSocket সংযোগ**
  - `connectWebSocket()`
  - `sendMessage(message)`
  - `subscribeToChats(callback)`
  - Real-time চ্যাট এবং নোটিফিকেশনের জন্য

---

## 📋 **5. CONSTANTS FOLDER** - ধ্রুবক ডেটা

- `constants/users.js` - ডেমো ইউজার লিস্ট (এক্সপার্টস)
  - নাম, এক্সপার্টাইজ, প্রোফাইল পিক

---

## 🎯 **6. মূল ফাইলস**

- `main.jsx` - React অ্যাপ এন্ট্রি পয়েন্ট
- `App.jsx` - মূল অ্যাপ কম্পোনেন্ট (রাউটিং সেটআপ)
- `index.css` - গ্লোবাল স্টাইলিং

---

## 🎨 **7. কনফিগারেশন ফাইলস** (রুটে)

- `package.json` - নির্ভরতা (React, Tailwind, Socket.io, etc.)
- `vite.config.js` - Vite বিল্ড কনফিগ
- `tailwind.config.js` - Tailwind CSS কনফিগ
- `postcss.config.js` - PostCSS কনফিগ

---

## 📊 **ডেটা ফ্লো ডায়াগ্রাম:**

```
User Interface (Components)
    ↓
Context API (Global State)
    ↓
Hooks + Utils (API Calls)
    ↓
WebSocket Service (Real-time)
    ↓
Backend (8080 & WebSocket)
    ↓
Database (PostgreSQL)
```

---

## 🔄 **চ্যাট ডেটা ফ্লো:**

```
Farmer Types Message in ChatBox
    ↓
ChatInput.jsx ক্যাপচার করে
    ↓
utils/websocketService.js পাঠায় (Real-time)
    ↓
Backend WebSocketChatController রিসিভ করে
    ↓
ChatService.java সেভ করে (Async)
    ↓
Database স্টোর করে
    ↓
Expert ChatBox প্রাপ্ত করে (Real-time)
```

---

## 🌐 **লগইন ফ্লো:**

```
LoginPage.jsx ফর্ম
    ↓
authApi.js POST /api/auth/login
    ↓
Backend AuthController ভেরিফাই করে
    ↓
JWT Token রিটার্ন করে
    ↓
AuthContext.jsx সংরক্ষণ করে
    ↓
localStorage টোকেন সেভ করে
    ↓
ড্যাশবোর্ডে রিডিরেক্ট
```

---

## ⭐ **সবচেয়ে গুরুত্বপূর্ণ ফাইলস:**

| ফাইল | উদ্দেশ্য |
|------|---------|
| `components/FeaturesPage.jsx` | রোগ/মাটি/ফসল বিশ্লেষণ (REAL-TIME) |
| `components/ChatPage.jsx` | কৃষক-এক্সপার্ট চ্যাট |
| `components/AdminPanel.jsx` | অ্যাডমিন ড্যাশবোর্ড |
| `context/AuthContext.jsx` | লগইন স্টেট |
| `context/LanguageContext.jsx` | ভাষা সুইচার (BN/EN) |
| `utils/websocketService.js` | Real-time WebSocket সংযোগ |
| `utils/chatApi.js` | চ্যাট API কল |
| `components/NotificationBell.jsx` | Real-time নোটিফিকেশন |

---

## 🏗️ **কম্পোনেন্ট আর্কিটেকচার:**

```
App.jsx (মূল)
├── Navbar.jsx (নেভিগেশন + ভাষা সুইচার)
├── Hero.jsx (হোম ব্যানার)
├── Features.jsx (বৈশিষ্ট্য)
├── FeaturesPage.jsx (বিস্তারিত - REAL-TIME)
│   ├── ChatPage.jsx (কৃষক-এক্সপার্ট চ্যাট)
│   ├── ChatBox.jsx + ChatInput.jsx (চ্যাট UI)
│   └── WeatherForecast.jsx (আবহাওয়া)
├── AdminPanel.jsx (অ্যাডমিন)
│   ├── AdminOrders.jsx
│   ├── AdminAccessories.jsx
│   └── UserManagementPage.jsx
├── TestimonialsPage.jsx (সফলতার গল্প)
├── ShopPage.jsx (পণ্য বিক্রয়)
├── NotificationBell.jsx (রিয়েল-টাইম নোটিফিকেশন)
└── Footer.jsx (ফুটার)
```

---

## 📱 **Responsive Design:**

সব পেজ **Tailwind CSS** দিয়ে মোবাইল-ফার্স্ট ডিজাইন

---

**মোট Frontend ফাইলস: ~33টি JavaScript/JSX ফাইল**
