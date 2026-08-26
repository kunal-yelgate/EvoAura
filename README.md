# EvoAura 🚀

> **Design your next move with clarity and momentum.**  
> An intelligent career companion and AI virtual assistant for personalized coaching, role-fit analysis, interview preparation, and goal tracking.

![Next.js](https://img.shields.io/badge/Frontend-Next.js%2016-black?logo=next.js&logoColor=white)
![React](https://img.shields.io/badge/React-19-61DAFB?logo=react&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Fastify](https://img.shields.io/badge/Backend-Fastify-000000?logo=fastify&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-3178C6?logo=typescript&logoColor=white)
![Prisma](https://img.shields.io/badge/Database-Prisma%20ORM-2D3748?logo=prisma&logoColor=white)
![Groq](https://img.shields.io/badge/AI-Groq%20SDK-FF6F00?logo=openai&logoColor=white)
![Clerk](https://img.shields.io/badge/Auth-Clerk-6C47FF?logo=clerk&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green)

---

## 🌟 Overview

**EvoAura** combines modern generative AI coaching, data-backed role-fit matching, and structured weekly progress rituals into a calm, responsive dashboard. Designed for ambitious professionals and builders, EvoAura turns ambiguous career growth into actionable daily momentum.

---

## ✨ Features

- 🎯 **Aura Scan & Role Matching**: Instantly discover role-fit metrics (e.g., Product Strategy, Growth PM) with real market narrative signals and blind-spot identification.
- 💬 **Live AI Career Coach**: Engage with a real-time AI coach powered by Groq LLMs (`openai/gpt-oss-120b`) for continuous career positioning advice.
- 🔐 **Clerk Authentication**: Seamless, enterprise-grade sign-in/sign-up flows with server-side protected route middleware (`/dashboard`).
- 📋 **Weekly Action Plans**: Adaptive task lists and momentum scoring to keep execution intentional and structured.
- 🎙️ **Interview Studio**: Rehearse launch tradeoff stories, behavioral answers, and leadership narratives with structured AI feedback.
- 🎨 **Modern Visual Experience**: Glassmorphism UI, animated aurora gradients, responsive layout, and mobile-first design built with Next.js 16 and Tailwind CSS v4.

---

## 🛠️ Tech Stack

| Layer | Technology / Tools |
|---|---|
| **Frontend** | [Next.js 16](https://nextjs.org/) (App Router), [React 19](https://react.dev/), [Tailwind CSS v4](https://tailwindcss.com/), TypeScript |
| **Backend API** | [Fastify](https://fastify.dev/), TypeScript, [Zod](https://zod.dev/), JWT, bcrypt |
| **Database & ORM** | PostgreSQL, [Prisma ORM](https://www.prisma.io/) |
| **AI / ML** | Python 3.12, [Groq SDK](https://groq.com/) (`openai/gpt-oss-120b`) |
| **Authentication** | [Clerk Auth](https://clerk.com/) (`@clerk/nextjs`) |

---

## 📁 Project Structure

```
EvoAura/
├── frontend/                   # Next.js 16 App Router Frontend
│   ├── app/                    # Application routes & layouts
│   │   ├── page.tsx            # Main landing page
│   │   ├── dashboard/          # Protected AI career dashboard
│   │   ├── sign-in/            # Clerk Sign-in page
│   │   └── sign-up/            # Clerk Sign-up page
│   ├── proxy.ts                # Clerk authentication route matcher
│   ├── app/globals.css         # Aurora visual design system & glassmorphism
│   ├── .env.local              # Frontend environment config
│   └── package.json
│
├── backend/                    # Fastify Node.js & TypeScript Backend API
│   ├── src/
│   │   ├── index.ts            # Fastify server entry point & routes
│   │   └── ai/
│   │       └── app.py          # Groq AI completion streaming service
│   ├── prisma/
│   │   └── schema.prisma       # Database schema (User model, PostgreSQL)
│   ├── prisma.config.ts        # Prisma configuration settings
│   └── package.json
│
├── main.py                     # Project root python helper
└── README.md                   # Project documentation
```

---

## 🚀 Getting Started

### Prerequisites

Ensure you have the following installed on your machine:
- **Node.js**: `v18.x` or higher
- **npm** or **yarn**
- **Python**: `v3.10` or higher
- **PostgreSQL**: Local or hosted instance (e.g., Neon, Supabase, Railway)

---

### Setup & Installation

#### 1. Clone the Repository
```bash
git clone https://github.com/kunal-yelgate/EvoAura.git
cd EvoAura
```

#### 2. Configure Environment Variables

**Frontend (`frontend/.env.local`):**
```env
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_SIGN_IN_FALLBACK_REDIRECT_URL=/
NEXT_PUBLIC_CLERK_SIGN_UP_FALLBACK_REDIRECT_URL=/

NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key
```

**Backend (`backend/.env`):**
```env
PORT=3000
DATABASE_URL=postgresql://user:password@localhost:5432/evoaura_db
GROQ_API_KEY=your_groq_api_key
```

---

#### 3. Install & Run Frontend
```bash
cd frontend
npm install
npm run dev
```
The frontend will be running at `http://localhost:3000`.

---

#### 4. Install & Run Backend
In a separate terminal:
```bash
cd backend
npm install
npx prisma generate
npm run dev
```
The Fastify server will be running at `http://localhost:3000` (or configured `PORT`).

---

#### 5. Run AI Service (Python)
In a separate terminal:
```bash
cd backend/src/ai
pip install groq
python app.py
```

---

## 🖥️ Usage Flow

1. Open your browser and navigate to `http://localhost:3000`.
2. Click **Sign Up** or **Sign In** to authenticate via Clerk.
3. Access the **Dashboard** (`/dashboard`) to interact with:
   - **Aura Coach**: Real-time AI chat stream for role positioning and career advice.
   - **Weekly Plan**: Check off priority goals and build momentum.
   - **Role Matches**: View high-fit career roles and actionable narrative recommendations.

---

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!  
Feel free to check the [issues page](https://github.com/kunal-yelgate/EvoAura/issues).

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.

---

## 📬 Contact & Author

**Kunal Yelgate**
- **GitHub**: [@kunal-yelgate](https://github.com/kunal-yelgate)
- **Portfolio**: [my-profile-three-roan.vercel.app](https://my-profile-three-roan.vercel.app)
- **LinkedIn**: [kunal-yelgate](https://linkedin.com/in/kunal-yelgate)
- **Email**: [yelgatekunal@gmail.com](mailto:yelgatekunal@gmail.com)

