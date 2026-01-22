# 🌾 SmartAgri - Smart Farming Helper Platform

---

## 📖 Project Summary

**SmartAgri** is a complete digital farming support platform that brings together modern technology and expert advice for farmers in Bangladesh. The platform helps with crop disease detection, soil testing, weather forecasts, seasonal crop planning, and instant expert advice.

**Main Goal:** Help Bangladeshi farmers grow more crops, reduce losses, and earn more money using digital technology.

---

## 🎯 Problem & Solution

### 🔴 Problems Farmers Face

1. **Late Disease Detection** - Farmers cannot find crop diseases on time
2. **No Experts Nearby** - Hard to find farming experts in villages
3. **Weather Damage** - Crops get damaged because farmers don't know about weather changes
4. **Wrong Crop Choice** - Choosing wrong crops for the season
5. **No Information** - Don't know about market prices and government help programs

### ✅ Our Solution

SmartAgri is an **all-in-one digital helper** that gives:
- 📸 **Quick Disease Finding** - Take a photo and AI tells you what's wrong with your crop
- 💬 **Talk to Experts Instantly** - Chat with farming experts anytime through the app
- 🌤️ **Weather Warnings** - Get alerts about rain, storms, and temperature
- 🌾 **Smart Crop Planning** - The app tells you which crops to grow in each season
- 🔔 **Price Updates** - Get alerts when market prices change
- 🤖 **AI Helper Bot** - Get answers to your questions 24/7 (powered by Google AI)

---

## ⚙️ প্রযুক্তিগত আর্কিটেকচার | Technical Architecture

### 🏗️ System Overview

```
┌─────────────────────────────────────────────────┐
│         Frontend (React + Vite)                 │
│  - React 18 with Context API                    │
│  - WebSocket Client (STOMP)                     │
│  - Tailwind CSS (Responsive)                    │
│  - Port: 5173                                   │
└─────────────────┬───────────────────────────────┘
                  │
                  ↓ REST API + WebSocket
┌─────────────────────────────────────────────────┐
│      Backend (Spring Boot 3.2.0 + Java 17)      │
│  - WebSocket Server (STOMP + SockJS)            │
│  - JWT Authentication                           │
│  - AHow The System Works
│  - Port: 8080                                   │
└─────────────────┬───────────────────────────────┘
                  │
    ┌─────────────┴─────────────┐
    ↓                           ↓
┌─────────────┐         ┌──────────────────┐
│ PostgreSQL  │         │  External APIs   │
│  Database   │         │  - Open-Meteo    │
│  Port: 5432 │         │  - Google Gemini │
└─────────────┘         └──────────────────┘
```

---

## 🚀 Main Features

### 1️⃣ Disease Detection System
- Upload crop photos to find diseases
- AI checks the photo automatically
- Shows disease name, signs, and how to fix it
- Works for: Rice, Potato, Tomato, Pepper

### 2️⃣ Soil Testing
- Check soil pH, Nitrogen, Phosphorus, Potassium
- Get fertilizer suggestions for your soil type
- Learn about watering your crops

### 3️⃣ Smart Crop Planning by Season ⭐⭐⭐
- **LIVE UPDATES** - Information updates every 60 seconds
- Covers all 6 seasons: Summer, Monsoon, Autumn, Late Autumn, Winter, Spring
- Shows which crops to grow in each season
- Tells you how long crops take to grow
- Counts down days until harvest time

### 4️⃣ Instant Chat System
- Talk with farming experts right away
- Fast messaging using WebSocket technology
- See who is online or offline
- All your chats are saved for later

### 5️⃣ Live Notifications
- 🌦️ **Weather Alerts** - Rain, storms, temperature warnings
- 💰 **Price Updates** - Know when market prices change
- ⚠️ **Danger Warnings** - Alerts about natural disasters
- 📅 **Appointment Reminders** - Remember when to meet experts
- 📢 **General News** - Government help programs and new projects

### 6️⃣ AI Helper Bot
- Get answers anytime, day or night (24/7)
- Powered by Google Gemini AI
- Ask any farming question
- Works in Bengali and English

### 7️⃣ Weather Forecast
- See weather for the next 5 days
- Shows temperature, humidity, rain
- Uses Open-Meteo weather service
- Based on your location

### 8️⃣ Online Shop
- Buy farming products (fertilizers, seeds, pesticides)
- Place orders online
- Ready for payment systems
- Track your orders

### 9️⃣ Admin Control Panel
- Manage users (block/unblock)
- Handle orders
- Manage products
- View reports and stats
- See charts and graphs

---

## 👥 লক্ষ্য ব্যবহারকারী | Target Users

### 🇧🇩 বাংলা
1. **কৃষক (Farmers)** - প্রাথমিক ব্যবহারকারী, রোগ সনাক্তকরণ এবং পরামর্শ চাইবে
2. **কৃষি বিশেষজ্ঞ (Agricultural Experts)** - পরামর্শ প্রদান এবং সমাধান দেবে
3. **অ্যাডমিন (Admin)** - প্ল্যাটফর্ম ম্যানেজমেন্ট এবং মনিটরিং

### 🇬🇧 English
1. **Farmers** - Primary users seeking disease detection and consultation
2. **Agricultural Experts** - Provide consultation and solutions
3. **Admin** - Platform management and monitoring

---

## 🛠️ প্রযুক্তি স্ট্যাক | Technology Stack

### Frontend (ফ্রন্টএন্ড)
```
- React 18 (UI Library)
- Vite (Build Tool)
- Tailwind CSS (Styling)
- Context API (State Management)
- WebSocket (STOMP Client)
- Axios (HTTP Requests)
```

### Backend (ব্যাকএন্ড)
```
- Spring Boot 3.2.0 (Framework)
- Java 17 (Programming Language)
- WebSocket (STOMP + SockJS)
- JWT (Authentication)
- Spring Security (Authorization)
- Spring Data JPA (ORM)
- Async/Thread Pools (Concurrency)
```

### Database (ডাটাবেস)
```
- PostgreSQL 14 (Relational Database)
- Tables: User, ChatMessage, Notification, Product, Order
```

### External APIs (বাহ্যিক API)
```
- Open-Meteo API (Weather Data)
- Google Gemini AI (Chatbot)
```

### DevOps/Tools
```
- Maven (Build Tool)
- Git (Version Control)
- VS Code (IDE)
```

---

## 📊 সিস্টেম পারফরম্যান্স | System Performance

### 🇧🇩 বাংলা
- **রিয়েল-টাইম আপডেট:** প্রতি 60 সেকেন্ডে ফসল তথ্য রিফ্রেশ
- **WebSocket হার্টবিট:** প্রতি 4 সেকেন্ড
- **চ্যাট থ্রেড পুল:** CPU×2 থেকে CPU×4 (500 কিউ সাইজ)
- **মেসেজ সাইজ লিমিট:** 128KB
- **টাইমআউট:** 20 সেকেন্ড
- **ডিসকানেক্ট ডিলে:** 5 সেকেন্ড
Who Uses This App

1. **Farmers** - Main users who need help with diseases and advice
2. **Farming Experts** - Give advice and help solve problems
3. **Admin** - Manage the platform and watch how it's work
## 🌍 ভাষা সমর্থন | Language Support

### দ্বিভাষিক সমর্থন | Bilingual Support
- 🇧🇩 **বাংলা (Bengali)** - প্রাথমিক ভাষা
- 🇬🇧 **ইংরেজি (English)** - দ্বিতীয় ভাষা
- **LanguageContext** - localStorage এ ভাষা পছন্দ সংরক্ষণ
- **রিLanguage Support

### Two Languages Available
- 🇧🇩 **Bengali** - Main language
- 🇬🇧 **English** - Second language
- **Saved Choice** - App remembers your language choice
- **Easy Switch** - Change language without reloading page
- React 18 (for building the user interface)
- Vite (for fast loading)
- Tailwind CSS (for styling/design)
- ContWhat Makes Us Special

1. **Live Season System** - Automatically knows the season and suggests right crops
2. **Fast Chat** - Can handle many chats at the same time
3. **Smart Alerts** - Sends warnings before problems happen
4. **AI Helper** - Get answers anytime, 24/7
5. **Works on Any Device** - Phone, tablet, or computer

### Database (Where Data is Stored)
```
- PostgreSQL 14
- Stores: Users, Chat Messages, Notifications, Products, Orders
```Benefits for Farmers

- ✅ **Less Crop Loss:** Find diseases early and save 30-40% of crops
- ✅ **Save Time:** No need to travel to meet experts
- ✅ **Save Money:** Use the right amount of fertilizers and medicines
- ✅ **Grow More:** Grow 20-30% more crops with smart planning
- ✅ **Easy Access:** All information in one app
- ✅ **Learn Technology:** Helps farmers use digital toolsntrol
- 🔒 *How Fast It Works

- **Live Updates:** Crop info updates every 60 seconds
- **Connection Check:** Every 4 seconds
- **Chat Speed:** Can handle many users at once (CPU×2 to CPU×4 threads)
- **Message Size:** Up to 128KB
- **Wait Time:** 20 seconds max
- **Disconnect Wait- Android/iOS নেটিভ অ্যাপ
2. **ভয়েস সমর্থন** - ভয়েস কমান্ড এবং বাংলা ভয়েস সার্চ
3. **ড্রোন ইন্টিগ্রেশন** - ড্রোন থেকে ফসল মনিটরিং
4. **ব্লকচেইন** - সার্টিফিকেট যাচাইকরণ
5. **IoT সেন্সর** - মাটির রিয়েল-টাইম ডেটা
6. **পSecurity & Safety

- 🔒 **Safe Login** - Uses secure tokens (JWT)
- 🔒 **User Permissions** - Different access for farmers, experts, and admins
- 🔒 **Password Protection** - Passwords are encrypted (BCrypt)
- 🔒 **Secure Connection** - Ready for HTTPS/SSL
- 🔒 **Access Control** - Protects against unauthorized access

### Project Information
- **Name:** SmartAgri - স্মার্ট কৃষি সহায়ক প্ল্যাটফর্ম
- **Version:** 1.0.0
- **Development Year:** 2024-2026
- **Target Country:** Bangladesh 🇧🇩

---

## 📚 ডকুমেন্টেশন রেফারেন্স | Documentation References

- 📄 Future Plans

1. **Mobile Apps** - Build Android and iOS apps
2. **Voice Commands** - Talk to the app instead of typing
3. **Drone Support** - Watch crops from flying drones
4. **Blockchain** - Verify certificates digitally
5. **Smart Sensors** - Automatic soil monitoring
6. **Mobile Money** - Add bKash/Nagad payments
7. **Direct Selling** - Farmers sell directly to buyers
✨ PostgreSQL database with JPA/Hibernate
✨ Maven build system with Spring Boot 3.2.0
```

### 🇬🇧 English
```
✨ Real-time seasonal crop system with 60-second auto-refresh
✨ WebSocket-based instant messaging (STOMP + SockJS)
✨ Asynchronous thread pools (CPU×2-4 concurrent processing)
✨ JWT authentication with Spring Security
✨ Bilingual support (Bengali/English) with localStorage
✨ Mobile-first responsive design (Tailwind CSS)
✨ AI-powered chatbot (Google Gemini)
✨ ExteProject Info

- **Name:** SmartAgri - Smart Farming Helper
- **Version:** 1.0.0
- **Made For:** Bangladesh 🇧🇩
- **Year:** 2024-2026

---

## 📚 More Documentation

- 📄 [Backend Files List](BACKEND_FILES_COMPLETE_LIST.md) - 65 Java files
- 📄 [Frontend Files List](FRONTEND_FILES_COMPLETE_LIST.md) - 33 JSX/JS files
- 📄 [Chat System Guide](CHAT_QUICK_GUIDE.md) - How chat works
- 📄 [Implementation Guide](IMPLEMENTATION_DETAILED_GUIDE.md) - Setup guide

---

## 🎓 Key Technical Features

```
✨ Live crop updates every 60 seconds
✨ Instant messaging using WebSocket
✨ Can handle many users at once (multi-threading)
✨ Secure login with JWT tokens
✨ Works in Bengali and English
✨ Works on phones, tablets, and computers
✨ AI chatbot powered by Google
✨ Weather data from Open-Meteo
✨ PostgreSQL database
✨ Built with Spring Boot 3.2.0
```

---

## 🏆 Why Choose SmartAgri

1. **Two Languages** - Bengali and English
2. **Everything is Live** - Chat, alerts, crop info
3. **AI Helper** - Google Gemini chatbot
4. **Works Everywhere** - Phone, tablet, computer
5. **Can Grow** - Handles many users easily
6. **Made for Bangladesh** - Local seasons and crops
7. **Works Offline** - Saves data on your device

---

**🌾 SmartAgri - Your Digital Farming Friend 🌾**

---

*Made with ❤️ for Bangladeshi Farmers