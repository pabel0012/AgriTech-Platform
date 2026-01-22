# Backend Files - সম্পূর্ণ লিস্ট (পাথ সহ)

## 📁 **1. AUTH FOLDER** - লগইন/রেজিস্টার

### Service Layer
- `auth/service/AuthService.java` - লজিক: রেজিস্টার, লগইন, টোকেন জেনারেশন

### Controller Layer
- `auth/controller/AuthController.java` - API: POST /login, POST /register

### Entity Layer
- `auth/entity/User.java` - ডাটাবেস টেবিল: ইউজার তথ্য
- `auth/entity/Role.java` - ডাটাবেস টেবিল: ব্যবহারকারীর ভূমিকা

### Repository Layer
- `auth/repository/UserRepository.java` - ডাটাবেস ক্যোয়ারি: সেভ, সার্চ ইউজার

### DTO Layer (ডেটা ট্রান্সফার)
- `auth/dto/LoginRequest.java` - ইনপুট: ইমেইল, পাসওয়ার্ড
- `auth/dto/RegisterRequest.java` - ইনপুট: নাম, ইমেইল, পাসওয়ার্ড
- `auth/dto/AuthResponse.java` - আউটপুট: টোকেন, ইমেইল, নাম, ভূমিকা

### Config Layer
- `auth/config/SecurityConfig.java` - সিকিউরিটি সেটআপ
- `auth/config/JwtAuthenticationFilter.java` - JWT ভেরিফিকেশন
- `auth/config/CustomUserDetailsService.java` - ইউজার ডেটা লোড করা

### Utility
- `auth/util/JwtUtil.java` - JWT টোকেন তৈরি/পার্স করা

---

## 📁 **2. CHAT FOLDER** - রিয়েল-টাইম চ্যাট (কৃষক-এক্সপার্ট)

### Service Layer
- `chat/service/ChatService.java` - মেসেজ সেভ, পাঠানো (Async - থ্রেড পুল)
- `chat/service/ChatSessionManager.java` - সক্রিয় ব্যবহারকারী ম্যানেজ করা
- `chat/service/ThreadPoolMonitoringService.java` - থ্রেড মনিটরিং

### Controller Layer
- `chat/controller/WebSocketChatController.java` - WebSocket মেসেজ রিসিভ (Real-time)
- `chat/controller/ChatController.java` - REST API মেসেজ ফেচ করা

### Entity Layer
- `chat/entity/ChatMessage.java` - ডাটাবেস টেবিল: মেসেজ

### Repository Layer
- `chat/repository/ChatMessageRepository.java` - ডাটাবেস ক্যোয়ারি: সেভ/ফেচ মেসেজ

### DTO Layer
- `chat/dto/ChatMessageDto.java` - মেসেজ ডেটা ফরম্যাট
- `chat/dto/ChatNotificationDto.java` - নোটিফিকেশন ডেটা ফরম্যাট

### Config Layer
- `chat/config/WebSocketConfig.java` - WebSocket সেটআপ (ডুপ্লিকেট - ব্যবহার করবেন না)
- `chat/config/WebSocketEventListener.java` - কানেক্ট/ডিসকানেক্ট ইভেন্ট

---

## 📁 **3. NOTIFICATION FOLDER** - রিয়েল-টাইম নোটিফিকেশন

### Service Layer
- `notification/service/NotificationService.java` - মূল নোটিফিকেশন লজিক
- `notification/service/WeatherNotificationService.java` - আবহাওয়া নোটিফিকেশন (API: Open-Meteo)
- `notification/service/PriceNotificationService.java` - দাম নোটিফিকেশন

### Controller Layer
- `notification/controller/NotificationController.java` - API: নোটিফিকেশন ফেচ/পাঠানো

### Entity Layer
- `notification/entity/Notification.java` - ডাটাবেস টেবিল: নোটিফিকেশন
- `notification/entity/NotificationType.java` - নোটিফিকেশন টাইপ (WEATHER, PRICE, HAZARD, APPOINTMENT)

### Repository Layer
- `notification/repository/NotificationRepository.java` - ডাটাবেস ক্যোয়ারি

### DTO Layer
- `notification/dto/NotificationDto.java` - নোটিফিকেশন ডেটা

### Config Layer
- `notification/config/AsyncConfiguration.java` - Async থ্রেড পুল কনফিগ

---

## 📁 **4. ADMIN FOLDER** - অ্যাডমিন প্যানেল

### Service Layer
- `admin/service/AdminService.java` - ব্যবহারকারী/পণ্য ম্যানেজ করা

### Controller Layer
- `admin/controller/AdminController.java` - API: ইউজার/অর্ডার ম্যানেজ

### DTO Layer
- `admin/dto/UserCreateRequestDto.java` - নতুন ইউজার তৈরি
- `admin/dto/UserUpdateRequestDto.java` - ইউজার আপডেট

---

## 📁 **5. CHATBOT FOLDER** - AI চ্যাটবট

### Service Layer
- `chatbot/service/GeminiAIService.java` - Google Gemini API ইন্টিগ্রেশন

### Controller Layer
- `chatbot/controller/ChatbotController.java` - API: চ্যাট সেন্ড/রিসিভ

### Model Layer
- `chatbot/model/ChatRequest.java` - চ্যাট রিকোয়েস্ট ডেটা
- `chatbot/model/ChatResponse.java` - চ্যাট রেসপন্স ডেটা

### Config Layer
- `chatbot/config/CorsConfig.java` - CORS কনফিগ

---

## 📁 **6. MAIN CONFIG FOLDER** - সিস্টেম কনফিগারেশন

- `config/WebSocketConfig.java` - WebSocket সেটআপ ✅ (মূল কনফিগ)
- `config/AsyncConfig.java` - Async থ্রেড পুল সেটআপ
- `config/DatabaseInitializer.java` - ডাটাবেস ইনিশিয়ালাইজ করা
- `config/RestTemplateConfig.java` - HTTP ক্লায়েন্ট কনফিগ
- `config/DataInitializer.java` - ডেমো ডেটা লোড করা

---

## 📁 **7. MAIN SERVICE FOLDER** - সাধারণ সার্ভিসেস

- `service/DiseaseDetectionService.java` - রোগ সনাক্তকরণ (ML)
- `service/DiseaseTranslationService.java` - রোগের নাম অনুবাদ
- `service/SoilAnalysisService.java` - মাটি বিশ্লেষণ
- `service/ProductService.java` - পণ্য ম্যানেজ করা
- `service/OrderService.java` - অর্ডার ম্যানেজ করা

---

## 📁 **8. MAIN CONTROLLER FOLDER** - সাধারণ API এন্ডপয়েন্ট

- `controller/DiseaseDetectionController.java` - API: রোগ সনাক্তকরণ
- `controller/SoilAnalysisController.java` - API: মাটি বিশ্লেষণ
- `controller/ProductController.java` - API: পণ্য লিস্ট/বিক্রয়
- `controller/OrderController.java` - API: অর্ডার ম্যানেজ

---

## 📁 **9. MAIN REPOSITORY FOLDER** - সাধারণ ডাটাবেস

- `repository/ProductRepository.java` - পণ্য ডাটাবেস ক্যোয়ারি
- `repository/OrderRepository.java` - অর্ডার ডাটাবেস ক্যোয়ারি

---

## 📁 **10. MAIN MODEL FOLDER** - সাধারণ মডেল

- `model/Product.java` - পণ্য টেবিল
- `model/Order.java` - অর্ডার টেবিল

---

## 📁 **11. EXCEPTION FOLDER** - এরর হ্যান্ডলিং

- `exception/GlobalExceptionHandler.java` - সব এরর হ্যান্ডেল করা

---

## 📁 **12. মূল এন্ট্রি পয়েন্ট**

- `AssignmentApplication.java` - Spring Boot মেইন ক্লাস
- `HelloController.java` - সাধারণ টেস্ট API
- `WebConfig.java` - CORS কনফিগ

---

## 📁 **13. সাপোর্টিং ফাইলস**

- `DiseaseDetectionResponse.java` - রোগ সনাক্তকরণ রেসপন্স
- `DiseaseInfo.java` - রোগ তথ্য মডেল

---

## 🎯 **সবচেয়ে গুরুত্বপূর্ণ 5টি:**

1. **`auth/service/AuthService.java`** - লগইন/রেজিস্টার
2. **`chat/service/ChatService.java`** - মেসেজ পাঠানো (Async)
3. **`config/WebSocketConfig.java`** - WebSocket সেটআপ ✅
4. **`notification/service/NotificationService.java`** - রিয়েল-টাইম নোটিফিকেশন
5. **`auth/repository/UserRepository.java`** - ইউজার ডাটাবেস

---

**মোট ফাইল: ~65টি**
