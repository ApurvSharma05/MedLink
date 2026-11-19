# 🩺 MedLink: AI-Powered Healthcare Assistant

MedLink is a web application that makes healthcare access simpler. Users can describe their symptoms in plain language to get general guidance, find doctors by specialty, and book appointments, all from one dashboard.

**Live demo:** https://medlink-eight-liard.vercel.app

> **Disclaimer:** MedLink is for informational and educational purposes only. It does not provide medical diagnoses and does not replace professional medical advice.

---

## Features

- **AI Symptom Checker:** Users describe symptoms in natural language and receive preliminary, general information. `[VERIFY: which AI provider or model is used]`
- **Doctor Discovery:** Search and browse doctor profiles by name, specialization, and location. `[VERIFY: data source, e.g., seeded sample data or the NHRR dataset]`
- **Appointment Booking:** Select a doctor, choose a time slot, and submit booking details. `[VERIFY: list of fields collected]`
- **Appointment Management:** View and manage your bookings from the dashboard.
- **Authentication:** Register and log in with JWT-based authentication. Protected pages and API routes require a valid session.
- **Responsive UI:** Built with Tailwind CSS to work on desktop, tablet, and mobile.

---

## Tech Stack

- **Frontend:** Next.js, React, Tailwind CSS, JavaScript `[VERIFY: JavaScript or TypeScript]`
- **Backend:** Next.js API routes `[VERIFY: or a separate Express server]`
- **Database:** MongoDB (Mongoose) `[VERIFY: ODM used]`
- **Authentication:** JSON Web Tokens (JWT)
- **Deployment:** Vercel (app), MongoDB Atlas (database)

---

## Project Structure

```
MedLink/
├── app/              # Next.js App Router pages and API routes
├── components/       # Reusable UI components
├── hooks/            # Custom React hooks
├── lib/              # Database connection, auth helpers, utilities
├── public/           # Static assets
├── styles/           # Global styles
├── types/            # Type definitions
├── components.json   # UI component configuration
├── next.config.mjs   # Next.js configuration
├── postcss.config.mjs
├── tsconfig.json
├── package.json
└── README.md
```

`[VERIFY: this tree against your repo. Add or remove folders such as models/ or middleware/ to match the code.]`

---

## Prerequisites

- Node.js 18 or later
- npm
- A MongoDB database (local or MongoDB Atlas)
- `[VERIFY: an AI provider API key, if the symptom checker uses one]`

---

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Ansh-choudhary08/MedLink.git
cd MedLink
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Create a `.env.local` file in the project root:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_long_random_secret
# [VERIFY: add any other variables your code reads, such as an AI API key]
```

Never commit this file. Make sure `.env*` is listed in `.gitignore`.

### 4. Run the development server

```bash
npm run dev
```

Open http://localhost:3000 in your browser.

---

## Scripts

| Command         | Description                     |
| --------------- | ------------------------------- |
| `npm run dev`   | Start the development server    |
| `npm run build` | Create a production build       |
| `npm run start` | Run the production build        |
| `npm run lint`  | Run the linter `[VERIFY: exists in package.json]` |

---

## API Overview

`[VERIFY: list your actual routes. Example format below.]`

| Method | Endpoint                 | Description                  | Auth required |
| ------ | ------------------------ | ---------------------------- | ------------- |
| POST   | `/api/auth/register`     | Create a new account         | No            |
| POST   | `/api/auth/login`        | Log in and receive a JWT     | No            |
| GET    | `/api/doctors`           | List or search doctors       | No            |
| GET    | `/api/doctors/[id]`      | Get a doctor's profile       | No            |
| POST   | `/api/appointments`      | Book an appointment          | Yes           |
| GET    | `/api/appointments`      | List the user's appointments | Yes           |
| POST   | `/api/symptoms`          | Analyze symptoms             | `[VERIFY]`    |

---

## Deployment

- **Frontend and API:** Deploy to Vercel by importing the GitHub repository and adding the environment variables in the project settings.
- **Database:** Use MongoDB Atlas and add your Vercel deployment's IP range or allow access from anywhere for testing.

---

## Security

- Passwords are hashed before storage `[VERIFY: bcrypt or similar]`
- JWT-based authentication protects private routes and API endpoints
- Secrets are stored in environment variables, not in source code
- `.env` files are excluded from version control

---

## Future Improvements

- Real-time doctor availability
- Video consultations
- Patient medical history and report uploads
- Appointment reminders by email or SMS
- Doctor reviews and ratings
- Location-based doctor recommendations

---

## Author

**Ansh Choudhary**
B.Tech, Computer Science Engineering

Connect: [LinkedIn](https://www.linkedin.com/) · [GitHub](https://github.com/Ansh-choudhary08)

---

## License

This project was developed for educational and demonstration purposes.
