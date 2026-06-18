# Kidrove AI & Robotics Workshop

![Kidrove Banner](src/assets/hero.png)

🚀 **Live Demo:** [View Live Project](https://kidrove-submission-obqhwolks-saf369s-projects.vercel.app)

📂 **GitHub Repository:** [kidrove_submission](https://github.com/Saf369/kidrove_submission)

A full-stack, responsive workshop landing page built for the Kidrove AI & Robotics Summer Workshop, featuring a modern, child-friendly user experience with glassmorphism effects, engaging animations, and a scalable React architecture.

## 🚀 Features & Requirements Achieved

### 1. Core Pages & Layout (100%)
- **Hero Section:** Features a high-quality 3D looping robot animation enclosed in a responsive glassmorphism card.
- **Workshop Details:** Explicitly displays Age Group (8–14 Years), Duration (4 Weeks), Mode (Online), Fee (₹2,999), and Start Date (15 July 2026).
- **Learning Outcomes:** Highlights 6 distinct AI, robotics, and coding curriculum outcomes.
- **FAQ Section:** Dynamic accordion-style FAQ component.
- **Registration Form:** Beautifully styled form with loading states and comprehensive validation.

### 2. Backend API (100%)
- Developed an **Express.js API** with a `POST /api/enquiry` endpoint.
- Accepts, validates, and processes workshop registrations.
- **MongoDB Integration:** Uses Mongoose to store registration data in a MongoDB Atlas database.

### 3. Bonus Features 🏆
- **TypeScript** throughout the frontend.
- **Tailwind CSS** for responsive, scalable styling.
- **Zod Validation** on both frontend and backend.
- **Loading States** with disabled submit button and spinner.
- **MongoDB Database Integration**
- **Deployment on Vercel**
- **Clean Component-Based Architecture**

## 🛠️ Tech Stack

### Frontend
- React.js
- TypeScript
- Tailwind CSS
- Zod
- Lucide React

### Backend
- Node.js
- Express.js
- Mongoose
- CORS

### Database
- MongoDB Atlas

### Tooling
- Nodemon
- Concurrently

## 📁 Component Architecture

```text
src/
├── api/
│   └── index.js (Vercel Serverless Backend)
├── components/
│   ├── Hero.tsx
│   ├── WorkshopDetails.tsx
│   ├── LearningOutcomes.tsx
│   ├── WorkshopFAQ.tsx
│   ├── RegistrationForm.tsx
│   ├── SiteNavbar.tsx
│   └── SiteFooter.tsx
├── pages/
│   └── WorkshopPage.tsx
├── assets/
├── App.tsx
└── index.tsx
```

## ⚙️ Getting Started

To run this project locally:

1. **Clone the repository**
   ```bash
   git clone https://github.com/Saf369/kidrove_submission.git
   cd kidrove_submission
   ```

2. **Install Dependencies**
   ```bash
   npm install
   ```

3. **Set up Environment Variables**
   Create a `.env` file in the root directory and add your MongoDB connection string:
   ```env
   MONGODB_URI="your_mongodb_connection_string"
   ```

4. **Run the Development Environment**
   This command uses `concurrently` to run both the React frontend and the Express backend simultaneously.
   ```bash
   npm run dev
   ```

## 📝 Evaluation Criteria Met
- **UI Design & Responsiveness (25%)**: Custom glassmorphism, responsive grids, and clean typography (`Fredoka One` & `Nunito`).
- **React Component Structure (20%)**: Fully modularized and reusable component architecture.
- **Code Quality & Readability (20%)**: Clean, commented TypeScript code.
- **API Implementation (20%)**: Express/Zod/Mongoose pipeline.
- **Attention to Detail (15%)**: Micro-interactions, hover states, scroll behaviors, and flawless validation.
