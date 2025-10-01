# ecom-ai-chatbot
# 📦 E-commerce Backend (Node.js + Express + MongoDB)

## 📌 Overview
This is the **backend API** for an **E-commerce application** with an integrated **AI Chatbot** for customer support.  
The backend handles authentication, product management, cart, orders, and chatbot responses.  

---

## 🚀 Tech Stack
- **Node.js** + **Express.js**
- **MongoDB Atlas** + **Mongoose**
- **JWT Authentication**
- **AI Integration** (Hugging Face API)
- **Middleware** for error handling, authentication, and role-based access

---

## 📂 Project Structure
/config # Database connection
/controllers # Route controllers (business logic)
userController.js
productController.js
orderController.js
cartController.js
/models # Mongoose models
userModel.js
productModel.js
orderModel.js
cartModel.js
/routes # API route definitions
userRoutes.js
productRoutes.js
orderRoutes.js
cartRoutes.js
/middleware # Auth & error handling middleware
server.js # Main entry point


---

## ⚙️ Installation & Setup

1. Clone the repo:
   ```bash
   git clone https://github.com/yourusername/ecommerce-backend.git
   cd ecommerce-backend

2. Install dependencies
   npm install

3. Create a .env file in root
   PORT=5000
   MONGO_URI=your_mongodb_atlas_uri
   JWT_SECRET=your_secret_key
   Gemini_API_KEY=your_api_key

4. Run the server
   npm run dev

🔐 Authentication

Register user: POST /api/users/register

Login user: POST /api/users/login

Get profile: GET /api/users/profile (protected)

Update profile: PUT /api/users/profile (protected)

Admin-only endpoints are protected with protect + admin middleware.
