# Hemovia - Blood Donation Management Platform

<div align="center">

**Hemovia is a blood donation management platform built for Bangladesh. It helps users search blood donation requests by blood group, district, and upazila, download bilingual shareable emergency posters with signup QR codes, track requests from posting to completion, and coordinate donor, volunteer, and admin workflows in one place.**

[![React](https://img.shields.io/badge/React-19.0-61DAFB?style=flat&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-7.0-646CFF?style=flat&logo=vite&logoColor=white)](https://vitejs.dev/)
[![Firebase](https://img.shields.io/badge/Firebase-12.6-FFCA28?style=flat&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-4.0-38B2AC?style=flat&logo=tailwind-css&logoColor=white)](https://tailwindcss.com/)
[![DaisyUI](https://img.shields.io/badge/DaisyUI-5.5-5A0EF8?style=flat&logo=daisyui&logoColor=white)](https://daisyui.com/)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat&logo=mongodb&logoColor=white)](https://www.mongodb.com/)
[![License](https://img.shields.io/badge/License-Custom-dc2626.svg)](#-license)

<div align="center">
<a href="https://hemovia.vercel.app" target="_blank">

![Live Demo](https://img.shields.io/badge/HEMOVIA-LIVE%20DEMO-dc2626?style=for-the-badge&logo=vercel&logoColor=white&labelColor=111827)

</a>
</div>

</div>

---

## Real-World Problem & Solution

### The Problem
During surgeries, trauma emergencies, or ongoing treatments like thalassemia, finding a compatible donor quickly is often difficult. Informal social posts usually create three common bottlenecks:

1. **Scattered Location Matching** - Requests often miss nearby donors because they cannot be filtered cleanly by blood group, district, and upazila.
2. **Unclear Status Tracking** - Without clear status states, donors do not know whether a request is still open, already accepted, completed, or canceled.
3. **Lack of Coordination** - Requesters, volunteers, and admins have no shared dashboard to track active calls, manage users, or view donation funding.

### The Solution
Hemovia brings the full workflow into one structured web application:

- **Location-Based Filtering**: Search and browse open blood requests by blood group, district, and upazila.
- **Full Request Lifecycle**: Track every call from `pending` to `inprogress`, then `done` or `canceled` (with an optional cancellation note).
- **Role-Based Coordination**: Give donors, volunteers, and admins tailored dashboards with clear access boundaries and responsive mobile cards.

---

## Key Features

- **Role-Based Dashboards** - Separate views for Donors, Volunteers, and Admins with consistent metrics and responsive mobile cards.
- **Donation Request Lifecycle** - Full CRUD with duplicate `pending` prevention, donor confirmation (`pending` to `inprogress`), requester `Done`/`Cancel` controls on `MyRequest`, optional cancellation reasons, and submit locks across forms.
- **Resilient Auth & Cold-Start Guards** - Delayed role fetches wait on a loading spinner via `roleLoading`, while failed role fetches time out after 15 seconds and show a `Retry` / `Home` fallback capped at 3 manual attempts instead of redirecting unexpectedly.
- **Bilingual Poster Generator** - Client-side `1080x1350` PNG poster export (`BN` / `EN`) with a scannable `/Signup` QR code generated via HTML5 Canvas and `qrcode`.
- **Live Request Search** - Filter requests by blood group, district, and upazila with one-click filter reset.
- **Stripe Fundraising** - Secure hosted checkout and a verified donor payment ledger.
- **Blood Donation Centers & Compatibility Guide** - Searchable center directory and an interactive blood type compatibility reference.
- **Demo Mode** - One-click demo accounts (Donor / Admin) with all write actions safely blocked.
- **Support & Legal Pages** - EmailJS contact form alongside dedicated Privacy Policy, Terms of Service, and fallback error views.
- **Theme Sync & Dynamic Titles** - Light/dark mode saved in `localStorage` and synced across layouts, SweetAlert2 modals, and React-Toastify notifications, with route-specific document titles.
- **Mobile-First Layout** - Tested down to `320px` and `375px` viewports, replacing horizontal-scrolling dashboard tables with mobile card views.

---

## Demo Accounts

To explore the dashboard without registering, use the Demo Login option on the login page or sign in with:

| Role | Email | Password | Permissions |
|---|---|---|---|
| **Donor** | `donor@hemovia.com` | `Donor@123` | Donor Dashboard, request views, demo write protection |
| **Admin** | `admin@hemovia.com` | `Admin@123` | Admin Dashboard, user directory, request overview |

> **Note:** Demo accounts are read-only. Create, update, and delete actions are blocked in the UI so sample data stays intact.

---

## Tech Stack

| Layer | Technologies |
|---|---|
| **Frontend** | React 19, Vite 7, React Router 7, Tailwind CSS 4, DaisyUI 5 |
| **Backend** | Node.js, Express.js (hosted on Vercel) |
| **Database** | MongoDB Atlas |
| **Auth** | Firebase Authentication (Email/Password + Google SSO) |
| **Payments** | Stripe API |
| **Email** | EmailJS SDK |
| **Image Hosting** | ImgBB API |
| **UI & Media Libraries** | Lucide React, React Icons, SweetAlert2, React-Toastify, qrcode (HTML5 Canvas) |

---

## Getting Started

### Prerequisites

- **Node.js** v18+ and **npm** v9+
- Firebase, EmailJS, and ImgBB accounts

### Installation

```bash
git clone https://github.com/SiratimMChy/Hemovia-Frontend.git
cd Hemovia-Frontend
npm install
```

Create a `.env.local` file in the project root:

```env
# Firebase
VITE_APIKEY=your_firebase_api_key
VITE_AUTHDOMAIN=your_firebase_auth_domain
VITE_PROJECTID=your_firebase_project_id
VITE_STORAGEBUCKET=your_firebase_storage_bucket
VITE_MESSAGINGSENDERID=your_firebase_messaging_sender_id
VITE_APPID=your_firebase_app_id

# EmailJS
VITE_EMAILJS_SERVICE_ID=your_emailjs_service_id
VITE_EMAILJS_TEMPLATE_ID=your_emailjs_template_id
VITE_EMAILJS_PUBLIC_KEY=your_emailjs_public_key

# ImgBB
VITE_IMGBB_API_KEY=your_imgbb_api_key

# Backend API
VITE_API_URL=https://your-backend-api-url
# Optional local override:
# VITE_LOCALHOST_URL=http://localhost:5000
```

Start the development server:

```bash
npm run dev
```

Open `http://localhost:5173` in your browser.

---

## Deployment (Vercel)

1. Push your repository to GitHub.
2. Import the repository at [vercel.com](https://vercel.com).
3. Set **Framework Preset** to `Vite`.
4. Add the environment variables from `.env.local` under **Settings -> Environment Variables**.
5. Click **Deploy**.

> SPA routing rewrites are configured in `vercel.json`. Every push to `main` triggers an automatic deployment.

---

## Architecture

For detailed technical documentation covering the system diagram, folder structure, auth/retry lifecycle, and database schemas, see **[ARCHITECTURE.md](ARCHITECTURE.md)**.

---

## License

This project is covered under the [License & Usage Guidelines](LICENSE).

- Ask permission from **Siratim Mustakim Chowdhury** before hosting or deploying this project.
- Always credit the author and link back to this repository if permitted.
- Do not modify, rebrand, or extract parts without prior approval.

For permission requests, reach out on [LinkedIn](https://www.linkedin.com/in/siratim-mustakim-chowdhury/) or review the [LICENSE](LICENSE) file.

*Copyright (c) 2026 Siratim Mustakim Chowdhury. All rights reserved.*

<div align="center">

**Created by Siratim Mustakim Chowdhury**

[![Repository](https://img.shields.io/badge/Repository-SiratimMChy%2FHemovia--Frontend-181717?style=flat&logo=github)](https://github.com/SiratimMChy/Hemovia-Frontend)
[![GitHub Profile](https://img.shields.io/badge/GitHub-SiratimMChy-181717?style=flat&logo=github)](https://github.com/SiratimMChy)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-Siratim%20Mustakim-0077B5?style=flat&logo=linkedin)](https://www.linkedin.com/in/siratim-mustakim-chowdhury/)

</div>
