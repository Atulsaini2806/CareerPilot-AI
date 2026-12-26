# 🚀 CareerPilot AI – AI-Powered Career & Interview Preparation Platform

CareerPilot AI is an AI-powered career assistance platform designed to help job seekers prepare for their dream jobs. It analyzes resumes against job descriptions, evaluates candidate suitability, identifies skill gaps, generates personalized interview questions, and creates structured interview preparation plans.

Built using the **MERN Stack and Google Gemini AI**, CareerPilot AI makes career preparation smarter, faster, and more personalized.

---

## ✨ Key Features

### 🔐 User Authentication
- Secure user registration and login.
- JWT-based authentication.
- Password hashing using bcrypt.
- Protected routes for authenticated users.

### 📄 Resume Analysis
- Upload resumes in PDF format.
- Extract and process resume content.
- Analyze candidate profiles against job descriptions.
- Generate an AI-powered resume match score.

### 🎯 Job Description Matching
- Compare resume skills with job requirements.
- Identify missing and relevant technical skills.
- Evaluate candidate suitability for specific roles.

### 🤖 AI-Powered Interview Preparation
- Generate personalized technical interview questions.
- Generate behavioral interview questions.
- Identify skill gaps with severity levels.
- Create customized interview preparation plans.

### 📊 Interview Reports
- Display resume match scores.
- Present technical and behavioral questions.
- Highlight areas requiring improvement.
- Provide structured preparation recommendations.

### 📥 Resume Download
- Generate and download an updated resume.
- Get a professionally formatted PDF resume.

---

## 📸 Application Screenshots

### 🏠 Home Page



## 📸 Application Screenshots

### 🏠 Home Page

**Home Page – Top Section**

![Home Page Top](./Screenshots/home-top.png)

**Home Page – Bottom Section**

![Home Page Bottom](./Screenshots/home-bottom.png)

---

### 🔐 Authentication

**Login Page**

![Login Page](./Screenshots/login.png)

**Register Page**

![Register Page](./Screenshots/register.png)

---

### 📊 AI Interview Report

![Interview Report](./Screenshots/interview-report.png)

---

### 📄 Downloaded Resume

![Downloaded Resume](./Screenshots/downloaded-resume.png)

---

## 🛠️ Tech Stack

### Frontend
- React.js
- JavaScript
- React Router
- Axios
- SCSS
- Vite

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT Authentication
- Multer (File Upload)
- bcryptjs

### AI & Other Tools
- Google Gemini AI
- Google GenAI SDK
- Zod (Schema Validation)
- Puppeteer
- PDF Processing

---

## 📂 Project Structure

```text
CareerPilot-AI/
│
├── Backend/
│   ├── src/
│   │   ├── config/
│   │   ├── controllers/
│   │   ├── middlewares/
│   │   ├── models/
│   │   ├── routes/
│   │   ├── services/
│   │   └── app.js
│   │
│   ├── .env
│   ├── package.json
│   ├── package-lock.json
│   └── server.js
│
├── Frontend/
│   ├── public/
│   │
│   ├── src/
│   │   ├── features/
│   │   │   ├── auth/
│   │   │   │   ├── components/
│   │   │   │   ├── hooks/
│   │   │   │   ├── pages/
│   │   │   │   ├── services/
│   │   │   │   ├── auth.context.jsx
│   │   │   │   └── auth.form.scss
│   │   │   │
│   │   │   └── interview/
│   │   │       ├── hooks/
│   │   │       ├── pages/
│   │   │       ├── services/
│   │   │       ├── style/
│   │   │       └── interview.context.jsx
│   │   │
│   │   ├── style/
│   │   ├── App.jsx
│   │   ├── app.routes.jsx
│   │   ├── main.jsx
│   │   └── style.scss
│   │
│   ├── .gitignore
│   ├── eslint.config.js
│   ├── index.html
│   ├── package.json
│   ├── package-lock.json
│   └── vite.config.js
│
├── Screenshots/
│   ├── home-top.png
│   ├── home-bottom.png
│   ├── login.png
│   ├── register.png
│   ├── interview-report.png
│   └── downloaded-resume.png
│
├── .gitignore
│
└── README.md
```

---

## ⚙️ Installation & Setup

Follow these steps to run CareerPilot AI locally.

### 1. Clone the Repository

```bash
git clone https://github.com/YOUR_USERNAME/CareerPilot-AI.git

cd CareerPilot-AI
```

### 2. Backend Setup

Navigate to the Backend directory:

```bash
cd Backend
npm install
```

Create a `.env` file inside the Backend directory and add the following environment variables:

```env
PORT=3000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
GOOGLE_GENAI_API_KEY=your_gemini_api_key
```

Start the backend server:

```bash
npm run dev
```

Backend runs at:

`http://localhost:3000`

### 3. Frontend Setup

Open another terminal and navigate to the Frontend directory:

```bash
cd Frontend
npm install
npm run dev
```

Frontend runs at:

`http://localhost:5173`

---

## 🔑 Environment Variables

The following environment variables are required to run the application:

| Variable | Description |
|---|---|
| PORT | Backend server port |
| MONGO_URI | MongoDB connection string |
| JWT_SECRET | Secret key for JWT authentication |
| GOOGLE_GENAI_API_KEY | Google Gemini API key |

**Note:** Never commit your `.env` file or expose your API keys publicly. Add `.env` to your `.gitignore` file.

---

## 🔄 Application Workflow

1. User registers or logs into the platform.
2. User uploads their resume in PDF format.
3. User provides a self-description and target job description.
4. Backend extracts text from the uploaded resume.
5. Google Gemini AI analyzes the candidate's profile.
6. AI generates:
   - Resume match score.
   - Technical interview questions.
   - Behavioral interview questions.
   - Skill gaps with severity levels.
   - Personalized preparation plan.
7. The generated interview report is saved and displayed on the dashboard.
8. User can review the generated report and download the resume.

---

## 🔮 Future Enhancements

- AI-powered resume improvement suggestions.
- ATS-friendly resume generation.
- Personalized learning roadmaps.
- AI-powered mock interview sessions.
- Job recommendations based on candidate skills.
- Interview performance tracking.

---

## 👨‍💻 Developer

**Atul Saini**

Full Stack Developer | MERN Stack | JavaScript | React.js | Node.js

- **GitHub:** [https://github.com/Atulsaini2806]
- **LinkedIn:** [https://www.linkedin.com/in/atul-saini-245716296?utm_source=share_via&utm_content=profile&utm_medium=member_android]

---

## ⭐ Support

If you find CareerPilot AI useful, consider giving this repository a ⭐ on GitHub!

**CareerPilot AI – Your AI-Powered Partner in Career Growth.**
