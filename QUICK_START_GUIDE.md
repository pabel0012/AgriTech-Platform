# Quick Start Guide - Chat System with User Names

## ✅ System Status

| Component | Status       | URL/Port                  |
| --------- | ------------ | ------------------------- |
| Backend   | ✅ Running   | http://localhost:8080     |
| Frontend  | ✅ Running   | http://localhost:5174     |
| Database  | ✅ Connected | PostgreSQL (smartagri_db) |
| API Auth  | ✅ Working   | GET /api/auth/user/{id}   |
| Chat API  | ✅ Working   | POST /api/chat/messages   |

---

## 🚀 How to Test the Chat System

### Step 1: Open Frontend

```
URL: http://localhost:5174
```

### Step 2: Login with Test Users

#### User 1: Kaisa (Expert)

```
Email: kaisa@gmail.com
Password: password
Role: EXPERT (কৃষি বিশেষজ্ঞ)
```

#### User 2: Rohim mia (Farmer)

```
Email: rohim@gmail.com (if available)
Password: password
Role: FARMER (কৃษক)
```

#### User 3: Admin User

```
Email: admin@admin.com
Password: password
Role: ADMIN (অ্যাডমিন)
```

### Step 3: Test Chat Messaging

#### As Kaisa:

1. Login with kaisa@gmail.com
2. Header shows: **"Kaisa ● সক্রিয় আছেন"** ✅
3. Click on "Rohim mia" chat
4. Type message: "নমস্কার"
5. Message appears **RIGHT-aligned, BLUE** with label **"Kaisa (কৃষি বিশেষজ্ঞ)"** ✅

#### Open Same Chat as Rohim (Different Browser):

1. Open new browser tab
2. Login as rohim@gmail.com
3. Header shows: **"Rohim mia ● সক্রিয় আছেন"** ✅
4. See Kaisa's message **LEFT-aligned, WHITE** with label **"Kaisa (কৃষি বিশেষজ্ঞ)"** ✅
5. Type reply: "আপনি ভালো আছেন?"
6. Your message appears **RIGHT-aligned, BLUE** with label **"Rohim mia (কৃষক)"** ✅

---

## 📋 What Should Happen

### Chat Header Display

```
┌────────────────────────────────────┐
│ [←] [K] Kaisa                      │  ← YOUR NAME (logged-in)
│      ● সক্রিয় আছেন               │  ← Always active (it's you)
└────────────────────────────────────┘
```

### Message Display - Left (Received from Others)

```
[R] Rohim mia (কৃষক)
┌──────────────────────┐
│ আমার ধান রোগ হয়েছে │ ← WHITE, LEFT-aligned
└──────────────────────┘
```

### Message Display - Right (You Sent)

```
              ┌──────────────────────┐
              │ কী রকম সমস্যা?     │ ← BLUE, RIGHT-aligned
              └──────────────────────┘
              Kaisa (কৃষি বিশেষজ্ঞ)  ← YOUR NAME & ROLE
```

---

## 🔍 Verify System Working

### Check 1: Backend API

```bash
curl http://localhost:8080/api/auth/user/2
```

Expected response:

```json
{ "role": "EXPERT", "fullName": "Kaisa", "id": 2, "email": "kaisa@gmail.com" }
```

### Check 2: Frontend Page Loads

Open: http://localhost:5174

Expected: Login page with email/password fields

### Check 3: Login Works

- Enter valid credentials
- Should redirect to chat/inbox page
- Header shows your name

### Check 4: Chat Loads

- Click on a conversation
- Header shows your name
- Messages display with sender names
- No errors in browser console

---

## 🐛 Troubleshooting

### Issue: Header shows wrong name

**Solution:** Clear browser cache and refresh

```
Ctrl + Shift + Delete → Clear browsing data → Reload page
```

### Issue: Backend API not responding

**Solution:** Restart backend

```bash
# In Backend terminal:
1. Press Ctrl+C
2. mvn spring-boot:run
# Wait for "Agriculture Chat System Started Successfully!"
```

### Issue: Messages show "U" avatar

**Solution:** User data not loaded. Check browser console:

```javascript
// In browser DevTools (F12)
// Check for errors in Console tab
// Messages should have senderName property
```

### Issue: Frontend port 5174 in use

**Solution:** Kill process and restart

```bash
# In Frontend terminal:
1. Press Ctrl+C
2. npm run dev
```

---

## 📁 Files Modified

| File                                           | Change                          | Status |
| ---------------------------------------------- | ------------------------------- | ------ |
| `Frontend/src/components/chat/ChatBox.jsx`     | Header now shows logged-in user | ✅     |
| `Backend/.../AuthController.java`              | Has GET /api/auth/user/{id}     | ✅     |
| `Frontend/src/utils/authApi.js`                | Has getUserById() function      | ✅     |
| `Frontend/src/context/ChatContext.jsx`         | Sends complete message data     | ✅     |
| `Frontend/src/components/chat/ChatMessage.jsx` | Displays senderName & role      | ✅     |

---

## 📚 Documentation Files Created

1. **CHAT_USER_NAME_IMPLEMENTATION.md** - Features & architecture
2. **CHAT_SYSTEM_FLOW_DIAGRAM.md** - Visual diagrams & flows
3. **IMPLEMENTATION_DETAILED_GUIDE.md** - Step-by-step code walkthrough
4. **CODE_CHANGES_SUMMARY.md** - Exact code changes made

---

## ✨ Key Features

✅ **Login User in Header** - Shows who is currently logged in
✅ **Message Sender Names** - Every message shows who sent it
✅ **Proper Alignment** - Own messages right (blue), others left (white)
✅ **Role Display** - Shows sender's role with their messages
✅ **Dynamic Names** - All names from database, no hardcoding
✅ **All Roles Supported** - Works for Farmer, Expert, Admin

---

## 🎯 Expected User Experience

### Kaisa's Perspective

```
Header: "Kaisa ● সক্রিয় আছেন"

Messages with Rohim:
- Kaisa sends "নমস্কার" → RIGHT-aligned, BLUE
- Rohim replies "আপনি কেমন আছেন?" → LEFT-aligned, WHITE
```

### Rohim's Perspective (Same Conversation)

```
Header: "Rohim mia ● সক্রিয় আছেন"

Messages with Kaisa:
- Kaisa's "নমস্কার" → LEFT-aligned, WHITE
- Rohim's "আপনি কেমন আছেন?" → RIGHT-aligned, BLUE
```

---

## 🔧 Development Notes

### If you register a new user:

1. New user registers with fullName: "Abul Hosen"
2. Login with their email
3. Header will show: "Abul Hosen ● সক্রিয় আছেন"
4. Their messages will show: "Abul Hosen (তাদের role)"

### If Backend is restarted:

- Frontend stays on port 5174
- Backend might change its port (check terminal)
- Update Backend URL if needed

### If you see "ব্যবহারকারী খুঁজে পাওয়া যায়নি":

- Chat partner user was deleted
- Or user ID is invalid
- Click "ফিরে যান" to return to inbox

---

## 📞 Support

If messages don't show sender names:

1. Check browser console (F12 → Console)
2. Check Backend logs for errors
3. Verify /api/auth/user/{id} returns data
4. Clear cache and reload

---

**Ready to test!** 🚀

Open http://localhost:5174 and login to see the chat system with proper user names.
