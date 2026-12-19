# Hemovia - Technical Architecture

Detailed technical documentation for the Hemovia platform. For project overview, setup, and deployment, see [README.md](README.md).

---

## Architecture Overview

```mermaid
flowchart TB
    %% Styling Classes
    classDef client fill:#f8fafc,stroke:#64748b,stroke-width:2px,color:#0f172a;
    classDef auth fill:#fef3c7,stroke:#f59e0b,stroke-width:2px,color:#78350f;
    classDef dashboard fill:#e0e7ff,stroke:#6366f1,stroke-width:2px,color:#312e81;
    classDef ext fill:#fce7f3,stroke:#ec4899,stroke-width:2px,color:#831843;
    classDef api fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#0369a1;
    classDef db fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#14532d;

    subgraph Client ["Frontend Architecture (React 19 + Vite)"]
        direction TB

        subgraph PublicLayer ["Public Views"]
            Home["Home & Landing Page"]
            Search["Blood Request Search (Group, District & Upazila)"]
            Requests["Blood Requests Directory & Filter Pills"]
            Poster["Bilingual Poster Generator (Canvas + QRCode)"]
            Centers["Donation Centers Directory"]
            DonatePage["Fundraising & Stripe Checkout"]
            StaticData[("Static Geo Data (districts / upazilas)")]
        end

        subgraph AuthAndState ["State & Security Interceptors"]
            AuthProvider["AuthProvider Context"]
            PrivateRoute["PrivateRoute Guard"]
            DemoGuard["Demo Guard (useDemoRestriction)"]
            AxiosSecure["Secure API Client (useAxiosSecure)"]
        end

        subgraph Dashboards ["Role-Based Dashboards (RBAC)"]
            DonorDash["Donor Dashboard\n(Requests, History, Profile)"]
            VolunteerDash["Volunteer Dashboard\n(Status Updates, Moderation)"]
            AdminDash["Admin Dashboard\n(User Management, System Analytics)"]
        end
    end

    subgraph ExternalServices ["External Services & APIs"]
        FirebaseAuth["Firebase Auth (Email, Password, Google SSO)"]
        StripeService["Stripe Payment Gateway"]
        ImgBB["ImgBB Image Hosting (Avatars)"]
        EmailJS["EmailJS (Contact Support Form)"]
    end

    subgraph Backend ["Backend API (Express.js on Vercel)"]
        AuthMiddleware["JWT Token Verification Middleware"]
        RoleMiddleware["Role Verification Middleware"]

        subgraph Controllers ["API Routes & Controllers"]
            UsersAPI["/users (Profiles, Roles, Status)"]
            RequestsAPI["/requests (CRUD, Status Pipeline)"]
            PaymentsAPI["/payments (Donation Ledger, Stripe Intents)"]
            StatsAPI["/public-stats (Aggregations & Analytics)"]
        end
    end

    subgraph Storage ["Database (MongoDB Atlas)"]
        UserCol[("users Collection")]
        ReqCol[("requests Collection")]
        PayCol[("payments Collection")]
    end

    %% Client Interactions
    Search -.->|"Reads Local Data"| StaticData
    Requests -->|"Export BN/EN PNG (/Signup QR)"| Poster
    DonatePage -->|"Card Checkout"| StripeService
    Home -->|"Direct Messages"| EmailJS

    %% Auth Flow
    PublicLayer -->|"Login / Register"| FirebaseAuth
    FirebaseAuth -->|"User Token & Profile"| AuthProvider
    AuthProvider -->|"Session State"| PrivateRoute
    PrivateRoute -->|"Authorized Access"| Dashboards

    %% Dashboards & Security Interceptors
    Dashboards -->|"State Mutating Actions"| DemoGuard
    DemoGuard -->|"Blocked if Demo"| SweetAlert["SweetAlert2 Block Modal"]
    DemoGuard -->|"Allowed if Genuine User"| AxiosSecure

    %% Secure API Calls
    AxiosSecure -->|"Bearer JWT Token"| AuthMiddleware
    AuthMiddleware --> RoleMiddleware
    RoleMiddleware --> Controllers

    %% External Upload
    Dashboards -->|"Upload Avatar"| ImgBB

    %% DB Operations
    UsersAPI <--> UserCol
    RequestsAPI <--> ReqCol
    PaymentsAPI <--> PayCol
    StatsAPI <--> ReqCol
    StatsAPI <--> UserCol
    StatsAPI <--> PayCol

    %% Apply Classes
    class Home,Search,Requests,Poster,Centers,DonatePage,StaticData client;
    class AuthProvider,PrivateRoute,DemoGuard,AxiosSecure,SweetAlert auth;
    class DonorDash,VolunteerDash,AdminDash dashboard;
    class FirebaseAuth,StripeService,ImgBB,EmailJS ext;
    class AuthMiddleware,RoleMiddleware,UsersAPI,RequestsAPI,PaymentsAPI,StatsAPI api;
    class UserCol,ReqCol,PayCol db;
```
---

## Project Structure

```
Hemovia-Frontend/
├── public/                       # Static public assets
│   ├── district.json             # Bangladesh districts dataset
│   ├── hemovia.svg               # Hemovia brand logo mark
│   └── upazila.json              # Bangladesh upazilas dataset
├── src/
│   ├── Components/               # Reusable presentational components
│   │   ├── Aside/                # Collapsible dashboard sidebar (Aside.jsx, asideConfig.js)
│   │   ├── BloodCompatibility/   # Compatibility matrix (Matches, Chart, Data)
│   │   ├── DemoUserBadge/        # Floating demo session badge
│   │   ├── Footer/               # Platform footer with structured links (footerLinks.js)
│   │   ├── Home/                 # Modular landing page sections (Hero, HowItWorks, Centers, Impact, Contact)
│   │   ├── Navbar/               # Responsive top nav, mobile & account dropdowns (NavLinks, UserMenu, ThemeToggle)
│   │   ├── SkeletonLoader/       # Shimmer loading state card placeholders
│   │   └── UI/                   # Reusable UI primitives (Button, Card, Input, Badge)
│   ├── config/
│   │   └── emailjs.js            # EmailJS configuration wrapper and validator
│   ├── Dashboard/                # Role-based dashboard modules
│   │   ├── AddRequest/           # Blood request creation form (AddRequest, AddRequestForm)
│   │   ├── AdminDashboard/       # Admin analytics, stat cards, recent platform activities
│   │   ├── AllRequest/           # Blood request moderation directory with pagination
│   │   ├── AllUsers/             # User directory, status toggling, and role assignment
│   │   ├── DonorDashboard/       # Donor stats, personal requests, and quick actions
│   │   ├── MyRequest/            # Personal donation request history with responsive tables
│   │   ├── Profile/              # Profile editor with cascading geo dropdowns & ImgBB upload
│   │   ├── VolunteerDashboard/   # Volunteer request moderation and platform coordination
│   │   └── utils/                # Dashboard helpers & mobile lists (requestHelpers, RecentRequestsList, RecentUsersList)
│   ├── DashboardLayout/          # Dashboard layout wrapper (sidebar, role redirect, dynamic titles, demo badge)
│   ├── Donate/                   # Stripe checkout form and public donor ledger
│   ├── Firebase/
│   │   └── firebase.config.js    # Firebase SDK initialization
│   ├── Hooks/
│   │   ├── useAxios.jsx          # Public API Axios instance
│   │   ├── useAxiosSecure.jsx    # Secure Axios instance with JWT bearer interceptor
│   │   └── useDemoRestriction.js # Interceptor blocking write mutations for demo sessions
│   ├── Pages/                    # Public route pages with decomposed subcomponents
│   │   ├── About/                # Platform mission, values, network, and impact stats
│   │   ├── CenterDetails/        # Individual donation center info and sidebar
│   │   ├── DonationCenters/      # Verified blood bank directory with search and filters
│   │   ├── DonationRequests/     # Public donation requests directory with blood group pills
│   │   ├── EditRequest/          # Request edit form with owner/admin & demo guards
│   │   ├── ErrorPage/            # 404 / error boundary fallback page
│   │   ├── FAQ/                  # Interactive accordion FAQ and support contact box
│   │   ├── Login/                # Login form with loading state and demo auto-fill modal
│   │   ├── PaymentCancelled/     # Stripe payment cancellation view (theme-aware)
│   │   ├── PaymentSuccess/       # Stripe payment confirmation receipt (theme-aware)
│   │   ├── PrivacyPolicy/        # Platform privacy policy page
│   │   ├── Register/             # Registration with styled photo upload & ImgBB integration
│   │   ├── Search/               # Blood request search with group/district/upazila & Clear Filters
│   │   ├── TermsOfService/       # Platform terms of service page
│   │   ├── ViewRequest/          # Request details, donor confirmation & PosterDownloadControl
│   │   │   └── poster/           # Modular PNG poster engine (posterConfig, posterCanvas, generatePoster)
│   │   ├── utils/                # Page utilities (centerHelpers.js, faqData.js)
│   │   ├── BloodCompatibilitySection.jsx # Blood type compatibility matrix
│   │   ├── ForgetPassword.jsx    # Password recovery view with in-page reset confirmation
│   │   └── Home.jsx              # Landing page root
│   ├── Provider/
│   │   └── AuthProvider.jsx      # Auth context, blocked-user sign-out & theme-synced ToastContainer
│   ├── RootLayout/               # Main layout wrapper (Navbar, Footer, dynamic titles)
│   ├── Routes/
│   │   ├── pageTitles.js         # Route-to-document-title helper
│   │   ├── PrivateRoute.jsx      # Authentication route guard
│   │   └── router.jsx            # React Router v7 route definitions
│   ├── styles/
│   │   ├── designSystem.js       # Design tokens (colors, typography, edit/accent variants, shadows)
│   │   ├── globals.css           # Global CSS variables and utility classes
│   │   └── README.md             # Design system documentation
│   ├── utils/
│   │   └── authErrorMessage.js   # Friendly Firebase authentication error mapper
│   ├── index.css                 # Tailwind CSS v4 and DaisyUI v5 stylesheet
│   └── main.jsx                  # Application entry point and React root mount
├── .env.local                    # Local environment variables (not committed)
├── .firebaserc                   # Firebase project mapping
├── .gitignore                    # Git ignore specifications
├── eslint.config.js              # ESLint configuration
├── firebase.json                 # Firebase Hosting configuration
├── index.html                    # Single-page application HTML entry point
├── LICENSE                       # Project license and usage terms
├── package.json                  # Dependencies, metadata, and build scripts
├── vercel.json                   # Vercel SPA routing rewrites configuration
└── vite.config.js                # Vite build configuration and Tailwind plugin
```

---

## Design Patterns

| Pattern | Usage |
|---|---|
| **Context Provider** | `AuthProvider` manages global auth state, user profile, and role |
| **Higher-Order Component** | `PrivateRoute` wraps protected dashboard routes to guard unauthorized access |
| **Custom Interceptor Hook** | `useAxiosSecure` injects JWT bearer tokens; `useDemoRestriction` intercepts write actions |

---

## Authentication & Security

### Authentication Flow

```
[Client] → Firebase Auth (Email / Google SSO) → JWT Access Token
    ↓
AuthProvider fetches role from API → sets role in context
    ↓
PrivateRoute checks auth state → redirects unauthenticated users
    ↓
Role-specific dashboard and navigation rendered
```

### Security Layers

1. **Firebase Authentication** - Manages user credentials, session tokens, and Google OAuth
2. **JWT Bearer Tokens via Axios Interceptor** - `useAxiosSecure.jsx` attaches the Firebase access token to every protected API request:
   ```javascript
   config.headers.Authorization = `Bearer ${user?.accessToken}`;
   ```
3. **Role-Based Access Control (RBAC)** - Dashboard menus and routes dynamically render based on `donor`, `volunteer`, or `admin` role from context
4. **Demo User Write Guard** - `useDemoRestriction.js` intercepts all write actions for demo accounts and shows a SweetAlert2 block modal:
   ```javascript
   if (isDemoUser(user.email)) {
     Swal.fire({ title: "Demo User Restriction!", icon: "warning", ... });
     return true; // block the action
   }
   ```
5. **Blocked Account Guard & Friendly Errors** - `AuthProvider.jsx` automatically signs out blocked users (`status === 'blocked'`), and `src/utils/authErrorMessage.js` translates raw Firebase error codes into user-friendly messages
6. **Environment Variable Isolation** - All sensitive keys are stored in `.env.local` and never committed to version control

---

## Database Schema

### Users Collection
```json
{
  "_id": "ObjectId",
  "name": "Jane Doe",
  "email": "jane@example.com",
  "role": "donor",         // donor | volunteer | admin
  "status": "active",      // active | blocked
  "district": "Dhaka",
  "upazila": "Dhanmondi",
  "bloodGroup": "O+",
  "imageUrl": "https://i.ibb.co/avatar.jpg"
}
```

### Requests Collection
```json
{
  "_id": "ObjectId",
  "requesterName": "Jane Doe",
  "requesterEmail": "jane@example.com",
  "recipientName": "John Connor",
  "recipientDistrict": "Dhaka",
  "recipientUpazila": "Mirpur",
  "hospitalName": "Dhaka Medical College Hospital",
  "fullAddress": "Zahir Raihan Rd, Dhaka",
  "bloodGroup": "A+",
  "donationDate": "2026-06-15",
  "donationTime": "10:30",
  "requestMessage": "Urgent donor needed for cardiac surgery.",
  "mobile": "017XXXXXXXX",
  "donation_status": "pending",  // pending | inprogress | done | canceled
  "donorName": "John Doe",
  "donorEmail": "donor@example.com"
}
```

### Payments Collection
```json
{
  "_id": "ObjectId",
  "donorName": "Sarah Lee",
  "donorEmail": "sarah@example.com",
  "amount": 50.00,
  "paidAt": "2026-05-24T18:23:26Z",
  "transactionId": "pi_3MtwMQ2eZvKYlo2C1OBxxxxx"
}
```

---

## Performance & Responsive Design

### Performance Optimizations
- **Static Geographic Data Offloading**: `district.json` (~11KB) and `upazila.json` (~64KB) are served from the `public/` directory, eliminating redundant API calls for static reference data
- **Client-Side Poster Generation**: `ViewRequest/poster/` renders bilingual `1080×1350` PNG posters and `/Signup` QR codes entirely in-browser via HTML5 Canvas and `qrcode`
- **Skeleton Loaders**: `SkeletonLoader.jsx` renders animated card placeholders across data-loading views to reduce perceived latency and prevent layout shifts
- **Centralized Axios Instances**: Reusable `useAxios` and `useAxiosSecure` hooks prevent redundant client configurations and manage interceptors
- **Server-Side Aggregation**: The `/public-stats` endpoint uses MongoDB aggregate pipelines, keeping response payloads minimal even at scale

### Responsive Design
- **Mobile-First Grid & Card Views**: Tailwind responsive breakpoints down to `320px` / `375px`, with dedicated mobile cards (`RecentRequestsList`, `RecentUsersList`, `DonorRecentRequests`) replacing horizontal-scrolling tables
- **Collapsible Sidebar & Navbar Menus**: Dashboard aside collapses to icon-only mode on mobile; top navbar features compact `rounded-lg` mobile and account dropdowns with auto-close on navigation
- **Unified Theme Engine**: Light/dark mode persisted in `localStorage`, synced across components via custom `themeChange` events, and mirrored automatically on `ToastContainer` via `MutationObserver`
- **Dynamic Document Titles**: `src/Routes/pageTitles.js` updates `document.title` on every public and dashboard route
- **Accessibility (a11y)**: Semantic HTML, labeled form controls, visible focus states, and WCAG AA color contrast ratios
