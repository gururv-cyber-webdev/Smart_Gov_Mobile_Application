# 📱 SmartGov – Scheme Finder (Mobile App)

SmartGov – Scheme Finder is a **React Native mobile application** built using **Expo** that allows citizens to easily discover government welfare schemes based on eligibility criteria.
The app follows a **multi-role system** (User, Maker, Checker, Admin) and works seamlessly with an existing **Node.js + Express backend**.

This mobile app is an extension of the SmartGov web platform, designed to bring accessibility and convenience to users through smartphones.

---

## 🚀 Features

### 👤 User

* Register and login securely
* View personal profile
* Search and view **eligible government schemes**
* Access official scheme links directly

### 📝 Maker

* Submit new government schemes
* Provide scheme details and references
* Await admin approval before publishing

### ✅ Checker

* Verify schemes submitted by makers
* Define eligibility criteria (age, income, caste, etc.)
* Approve verified schemes for public access

### 🛡️ Admin

* Approve or reject Maker and Checker registrations
* Maintain system integrity and role control

---

## 🧠 Technologies Used

* **React Native (Expo)**
* **Axios** for API communication
* **JWT Authentication**
* **Role-Based Access Control**
* **Node.js + Express Backend**
* **MongoDB Database**

---

## 📲 How to Run the App Using Expo

### 🔹 Step 1: Install Node.js

Make sure Node.js is installed:

```bash
node -v
npm -v
```

👉 Download from: [https://nodejs.org](https://nodejs.org)

---

### 🔹 Step 2: Install Expo CLI

```bash
npm install -g expo-cli
```

Verify installation:

```bash
expo --version
```

---

### 🔹 Step 3: Install Dependencies

Inside the project folder:

```bash
npm install
```

---

### 🔹 Step 4: Configure Backend API URL

Update your API base URL to your **local IP address** (not `localhost`):

```js
http://YOUR_LOCAL_IP:5000/api
```

Example:

```js
http://192.168.68.127:5000/api
```

⚠️ This is required because mobile devices cannot access `localhost`.

---

### 🔹 Step 5: Start the Expo Server

```bash
npm start
```

or

```bash
expo start
```

This will open the **Expo Developer Tools** in your browser.

---

### 🔹 Step 6: Run on Mobile Using Expo Go

1. Install **Expo Go** app from:

   * Google Play Store (Android)
   * App Store (iOS)

2. Scan the QR code shown in the Expo terminal/browser

3. App will load instantly on your mobile device 🚀

📌 Make sure:

* Mobile and PC are on the **same Wi-Fi network**
* Backend server is running

---

## 🔐 Authentication & Roles

* Login uses **JWT tokens**
* Token is securely stored and attached to API requests
* Access is controlled based on role:

  * User
  * Maker
  * Checker
  * Admin

---

## 🌍 Real-World Use Case

SmartGov solves the real problem of:

* Citizens being unaware of eligible government schemes
* Lack of transparency in scheme publishing
* Manual verification delays

By introducing **Maker–Checker workflow**, the platform ensures:

* Trust
* Verification
* Authentic information delivery

---
