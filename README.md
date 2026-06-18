# Kidrove AI & Robotics Workshop

![Kidrove Banner](src/assets/hero.png)

**Live Demo:** [kidrove-submission-obqhwolks-saf369s-projects.vercel.app]

A full-stack, responsive landing page built for the Kidrove AI & Robotics Summer Workshop. This project focuses on a premium, kid-friendly UI/UX using modern web design principles like glassmorphism, dynamic animations, and modular React architecture.

## 🚀 Features & Requirements Achieved

### 1. Core Pages & Layout (100%)
- **Hero Section:** Features a high-quality 3D looping robot animation enclosed in a responsive glassmorphism card.
- **Workshop Details:** Explicitly displays Age Group (8-14), Duration (4 Weeks), Mode (Online), Fee (₹2,999), and Start Date (15 July 2026).
- **Learning Outcomes:** Highlights 6 distinct block-based coding and AI curriculum outcomes.
- **FAQ Section:** Dynamic, accordion-style FAQ component.
- **Registration Form:** Beautifully styled form with loading states and rigorous validation.

### 2. Backend API (100%)
- Developed an **Express.js API** with a `POST /api/enquiry` endpoint to process and sanitize incoming registrations.
- **MongoDB Integration:** Connected via Mongoose to successfully save and persist user registration data into a MongoDB cloud cluster.

### 3. Bonus Points Implemented 🏆
- **TypeScript:** The entire frontend utilizes `.tsx` files and strict typings for props and states to ensure code quality.
- **Tailwind CSS:** Fully designed using Tailwind CSS for rapid, scalable, and fully responsive mobile-first styling.
- **Form Validation:** Advanced schema validation implemented using **Zod** on *both* the frontend (React) and backend (Express) to guarantee data integrity (10-digit phone number, valid email).
- **Loading States:** The "Enroll Now" button features a spinning loader and disabled state to prevent duplicate API requests.

## 🛠️ Tech Stack
- **Frontend:** React.js, TypeScript, Tailwind CSS, Zod, Lucide-React
- **Backend:** Node.js, Express.js, Mongoose, CORS
- **Database:** MongoDB
- **Tooling:** Nodemon, Concurrently

## 📁 Component Architecture
The application is modularized for excellent readability:
- `src/components/Hero.tsx`
- `src/components/WorkshopDetails.tsx`
- `src/components/LearningOutcomes.tsx`
- `src/components/WorkshopFAQ.tsx`
- `src/components/RegistrationForm.tsx`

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
   This command uses `concurrently` to run both the React frontend (Port 3000) and the Nodemon Express backend (Port 5000) simultaneously.
   ```bash
   npm run dev
   ```

## 📝 Evaluation Criteria Met
- **UI Design & Responsiveness (25%)**: Custom glassmorphism, responsive grids, and clean typography (`Fredoka One` & `Nunito`).
- **React Component Structure (20%)**: Fully modularized and reusable component architecture.
- **Code Quality & Readability (20%)**: Clean, commented TypeScript code.
- **API Implementation (20%)**: Express/Zod/Mongoose pipeline.
- **Attention to Detail (15%)**: Micro-interactions, hover states, scroll behaviors, and flawless validation.
