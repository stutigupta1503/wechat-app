# 💬 WeChat - Mini Chat Application

A lightweight, full-stack messaging web application built with **Node.js**, **Express**, **MongoDB**, **Mongoose**, and **EJS**. It supports full CRUD (Create, Read, Update, Delete) functionality with real-time message timestamps and an edit history indicator.

---

## ✨ Features

* **View All Chats:** Displays a feed of all sent and received messages with sender and receiver details.
* **Create New Chat:** Send new messages with automatic creation timestamps (`created_at`).
* **Edit Messages:** Update existing messages with a WhatsApp-style **`edited`** tag and an updated timestamp (`updated_at`).
* **Delete Confirmation:** Safely delete messages with a browser confirmation prompt (`window.confirm`).
* **Data Validation:** Enforces required fields (`from`, `to`, `created_at`) and message length limits (max 50 characters) via Mongoose schema validation.

---

## 🛠️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB, Mongoose ODM
* **Templating Engine:** EJS (Embedded JavaScript)
* **Middleware:** `method-override` (for `PUT` and `DELETE` requests from HTML forms)
* **Frontend:** HTML5, CSS3

---

## 📂 Project Structure

```text
├── models/
│   └── chat.js          # Mongoose schema and Chat model
├── public/
│   └── style.css        # Custom stylesheet for chat cards and UI
├── views/
│   ├── index.ejs        # Main chat feed page
│   ├── new.ejs          # Form to create a new message
│   └── edit.ejs         # Form to edit an existing message
├── index.js             # Express server, DB connection, and CRUD routes
├── package.json         # Project dependencies and scripts
├── README.md            # Project documentation
└── .gitignore           # Ignored files (node_modules, init.js)
```

---

## 🚀 Getting Started

### Prerequisites

Make sure you have the following installed on your machine:
* [Node.js](https://nodejs.org)
* [MongoDB Community Server](https://mongodb.com) (running locally on `mongodb://127.0.0.1:27017`)

### Installation & Setup

1. **Clone the repository:**
   ```bash
   git clone https://github.com/stutigupta1503/wechat-app
   cd wechat-app
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start MongoDB:**
   Ensure your local MongoDB service is running on port `27017`.

4. **Run the application:**
   ```bash
   node index.js
   ```
   *(Or use `nodemon index.js` if you have nodemon installed)*

5. **Open in your browser:**
   Navigate to `http://localhost:8080/chats`

---

## 🛣️ API & Routes Overview

| Method | Route | Description |
| :--- | :--- | :--- |
| `GET` | `/chats` | Fetch and display all chats |
| `GET` | `/chats/new` | Render form to create a new chat |
| `POST` | `/chats` | Save a new chat to MongoDB |
| `GET` | `/chats/:id/edit` | Render form to edit a specific chat |
| `PUT` | `/chats/:id` | Update message content and `updated_at` timestamp |
| `DELETE` | `/chats/:id/delete` | Delete a specific chat from MongoDB |
