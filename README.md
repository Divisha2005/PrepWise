# 🚀 PREP-WISE

A Node.js backend application that leverages AI to generate interview-related insights and process user data. Built with Express, MongoDB, and Google GenAI APIs.

---

## 📌 Features

* 🔐 Authentication (JWT-based login/signup)
* 🧠 AI-powered interview analysis (via Google GenAI)
* 📄 PDF parsing & file upload support
* 🗂️ Interview report generation & storage
* 🚫 Token blacklisting (logout security)
* 📦 RESTful API architecture

---

## 🏗️ Tech Stack

* **Backend:** Node.js, Express.js
* **Database:** MongoDB (Mongoose)
* **AI Integration:** @google/genai
* **Auth:** JWT + bcrypt
* **File Handling:** Multer, pdf-parse
* **Validation:** Zod

---

## 📁 Project Structure

```
Backend/
│── src/
│   ├── config/         # Database connection
│   ├── controllers/    # Route logic
│   ├── middlewares/    # Auth & file handling
│   ├── models/         # Mongoose schemas
│   ├── routes/         # API routes
│   ├── services/       # AI services
│   └── app.js          # Express app setup
│
│── server.js           # Entry point
│── package.json
│── .env
```

---

## ⚙️ Setup Instructions

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/yt-genai.git
cd yt-genai/Backend
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Environment Variables

Create a `.env` file in the root:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
GOOGLE_API_KEY=your_google_genai_key
```

---

## ▶️ Running the Project

### Development Mode

```bash
npm run dev
```

### Production Mode

```bash
node server.js
```

---

## 🔗 API Endpoints (Overview)

### Auth Routes

* `POST /api/auth/register`
* `POST /api/auth/login`
* `POST /api/auth/logout`

### Interview Routes

* `POST /api/interview/upload`
* `POST /api/interview/generate`
* `GET /api/interview/report`

---

## 🔐 Authentication Flow

* JWT token issued on login
* Stored on client side
* Middleware verifies protected routes
* Blacklist used for logout invalidation

---

## 🧠 AI Integration

* Uses Google GenAI API
* Processes uploaded files (PDF/text)
* Generates structured interview insights


## 📦 Dependencies

Main packages used:

* express
* mongoose
* jsonwebtoken
* bcryptjs
* multer
* pdf-parse
* puppeteer
* zod

---

## 🧪 Future Improvements

* Add unit & integration tests
* API documentation (Swagger)
* Rate limiting & security hardening
* Frontend integration
* Docker support

---

## 👨‍💻 Author

Divisha Gupta

---

## 📄 License

ISC License
