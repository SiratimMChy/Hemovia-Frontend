# Hemovia - Technical Architecture

Technical documentation for the Hemovia platform. For project overview, local setup, and deployment notes, see [README.md](README.md).

---

## Architecture Overview

```mermaid
flowchart TB
    classDef client fill:#f8fafc,stroke:#64748b,stroke-width:2px,color:#0f172a;
    classDef auth fill:#fef3c7,stroke:#f59e0b,stroke-width:2px,color:#78350f;
    classDef dashboard fill:#e0e7ff,stroke:#6366f1,stroke-width:2px,color:#312e81;
    classDef ext fill:#fce7f3,stroke:#ec4899,stroke-width:2px,color:#831843;
    classDef api fill:#e0f2fe,stroke:#0284c7,stroke-width:2px,color:#0369a1;
    classDef db fill:#dcfce7,stroke:#16a34a,stroke-width:2px,color:#14532d;

    subgraph Client ["Frontend Application (React 19 + Vite)"]
        direction TB

        subgraph PublicLayer ["Public & Auth Views"]
            Home["Home & Landing Sections"]
            AuthViews["Login, Register & Password Recovery"]
            Search["Request Search (Group, District & Upazila)"]
            Requests["Public Requests Directory"]
            Centers["Donation Centers & Compatibility"]
            DonatePage["Fundraising Checkout & Ledger"]
            StaticData[("Static Geo Data (district.json, upazila.json)")]
        end

        subgraph AuthAndState ["Auth State & Route Guards"]
            AuthProvider["AuthProvider (roleLoading, 15s Timeout, 3x Retry Cap)"]
            PrivateRoute["PrivateRoute (Spinner & Retry/Home Fallback)"]
            DemoGuard["Demo Write Guard (useDemoRestriction)"]
            AxiosSecure["Secure Client (useAxiosSecure + Bearer JWT)"]
        end

        subgraph Dashboards ["Role-Based Dashboards & Request Actions"]
            DonorDash["Donor Dashboard & MyRequest (Done / Cancel + Reason)"]
            RequestViews["ViewRequest (Confirm Donation, BN/EN QR Poster) & EditRequest"]
            StaffDash["Volunteer & Admin Dashboards (Users, AllRequest Moderation)"]
        end
    end

    subgraph ExternalServices ["External Services"]
        FirebaseAuth["Firebase Auth (Email/Password, Google SSO)"]
        StripeService["Stripe Hosted Checkout"]
        ImgBB["ImgBB Avatar Upload"]
        EmailJS["EmailJS Contact Form"]
    end

    subgraph Backend ["Backend API (Express.js on Vercel)"]
        AuthMiddleware["verifyFBToken (Firebase JWT Verification)"]
        RoleMiddleware["verifyRole / Ownership / Donor-Confirm Checks"]

        subgraph Controllers ["Express Route Modules"]
            UsersAPI["/users (Register, Role & Status Lookup, Profile)"]
            RequestsAPI["/requests (Pending Duplicate Check, Lifecycle Updates)"]
            PaymentsAPI["/create-payment-checkout, /payment-success, /payment"]
            StatsAPI["/public-stats, /request-message-stats, /centers"]
        end
    end

    subgraph Storage ["Database (MongoDB Atlas)"]
        UserCol[("users Collection")]
        ReqCol[("requests Collection")]
        PayCol[("payments Collection")]
    end

    Search -.->|"Loads Local Geo JSON"| StaticData
    Requests -->|"Opens Details / Poster"| RequestViews
    DonatePage -->|"Hosted Checkout"| StripeService
    Home -->|"Contact Support"| EmailJS

    AuthViews -->|"Sign In / Register"| FirebaseAuth
    FirebaseAuth -->|"User Session & Token"| AuthProvider
    AuthProvider -->|"Fetches Role & Status"| UsersAPI
    AuthProvider -->|"Session, roleLoading & roleError"| PrivateRoute
    PrivateRoute -->|"Authorized & Verified Role"| Dashboards

    Dashboards -->|"Write Actions & Submit Locks"| DemoGuard
    DemoGuard -->|"Blocked if Demo"| SweetAlert["SweetAlert2 Alert"]
    DemoGuard -->|"Allowed if Genuine User"| AxiosSecure

    AxiosSecure -->|"Bearer JWT Token"| AuthMiddleware
    AuthMiddleware --> RoleMiddleware
    RoleMiddleware --> Controllers

    Dashboards -->|"Profile Avatar"| ImgBB
    AuthViews -->|"Registration Avatar"| ImgBB

    UsersAPI <--> UserCol
    RequestsAPI <--> ReqCol
    PaymentsAPI <--> PayCol
    StatsAPI <--> ReqCol
    StatsAPI <--> UserCol
    StatsAPI <--> PayCol

    class Home,AuthViews,Search,Requests,Centers,DonatePage,StaticData client;
    class AuthProvider,PrivateRoute,DemoGuard,AxiosSecure,SweetAlert auth;
    class DonorDash,RequestViews,StaffDash dashboard;
    class FirebaseAuth,StripeService,ImgBB,EmailJS ext;
    class AuthMiddleware,RoleMiddleware,UsersAPI,RequestsAPI,PaymentsAPI,StatsAPI api;
    class UserCol,ReqCol,PayCol db;
```

---

## Project Structure

```
Hemovia-Frontend/
├── public/                             # Static public assets
│   ├── district.json                   # Bangladesh districts dataset
│   ├── hemovia.svg                     # Brand logo mark
│   └── upazila.json                    # Bangladesh upazilas dataset
├── src/
│   ├── Components/                     # Reusable UI and layout components
│   │   ├── Aside/                      # Collapsible dashboard sidebar (Aside.jsx, asideConfig.js)
│   │   ├── Auth/                       # Shared split-screen auth panel (AuthBrandPanel.jsx)
│   │   ├── BloodCompatibility/         # Blood compatibility chart, matches, and reference data
│   │   ├── DemoUserBadge/              # Floating demo session indicator
│   │   ├── Footer/                     # Footer layout and navigation links (footerLinks.js)
│   │   ├── Home/                       # Landing page sections (HeroBanner, HowItWorks, Centers, Impact, Contact)
│   │   ├── Navbar/                     # Top navbar, mobile/account dropdowns, and theme toggle
│   │   ├── SkeletonLoader/             # Loading placeholder cards
│   │   └── UI/                         # Shared primitives (Badge, Button, Card, Input, index.js)
│   ├── config/
│   │   └── emailjs.js                  # EmailJS configuration wrapper
│   ├── Dashboard/                      # Protected role-based dashboard modules
│   │   ├── AddRequest/                 # Request creation form with submit lock (AddRequest, AddRequestForm)
│   │   ├── AdminDashboard/             # Admin overview, stat cards, analytics, recent activity
│   │   ├── AllRequest/                 # Request moderation list with status/cancel-reason handling
│   │   ├── AllUsers/                   # User list, active/blocked toggling, and role modal
│   │   ├── DonorDashboard/             # Donor overview, analytics, and recent personal requests
│   │   ├── MyRequest/                  # Personal requests (5/page, filters, Done/Cancel actions, mobile cards)
│   │   ├── Profile/                    # Profile viewer/editor with district-upazila sync & ImgBB upload
│   │   ├── VolunteerDashboard/         # Volunteer overview, analytics, and activity lists
│   │   └── utils/                      # Shared requestHelpers (status badges & updateRequestStatus) and lists
│   ├── DashboardLayout/                # Protected dashboard shell, role routing, and theme listener
│   ├── Donate/                         # Stripe checkout form, hero, and donor ledger table
│   ├── Firebase/
│   │   └── firebase.config.js          # Firebase SDK initialization
│   ├── Hooks/
│   │   ├── useAxios.jsx                # Public Axios client
│   │   ├── useAxiosSecure.jsx          # Authenticated Axios client with JWT bearer header
│   │   └── useDemoRestriction.js       # Read-only demo account write guard
│   ├── Pages/                          # Public and request-detail pages
│   │   ├── About/                      # Mission, values, network, and live stats sections
│   │   ├── CenterDetails/              # Individual donation center details and sidebar
│   │   ├── DonationCenters/            # Donation centers directory with search and filters
│   │   ├── DonationRequests/           # Public pending requests directory with blood group pills
│   │   ├── EditRequest/                # Request edit form (origin redirect, submit lock, cancelReason)
│   │   ├── ErrorPage/                  # 404 / error boundary fallback page
│   │   ├── FAQ/                        # Accordion FAQ and support prompt
│   │   ├── Login/                      # Split-screen login view, form, and demo user selector modal
│   │   ├── PaymentCancelled/           # Stripe cancellation page
│   │   ├── PaymentSuccess/             # Stripe payment verification and receipt page
│   │   ├── PrivacyPolicy/              # Privacy policy page
│   │   ├── Register/                   # Registration view, photo preview, password rules & ImgBB upload
│   │   ├── Search/                     # Multi-filter request search (blood group, district, upazila)
│   │   ├── TermsOfService/             # Terms of service page
│   │   ├── ViewRequest/                # Details, donor confirmation modal, cancel reason, QR poster export
│   │   │   └── poster/                 # Modular PNG poster renderer (posterConfig, posterCanvas, generatePoster)
│   │   ├── utils/                      # Page helpers (centerHelpers.js, faqData.js)
│   │   ├── BloodCompatibilitySection.jsx
│   │   ├── ForgetPassword.jsx
│   │   └── Home.jsx
│   ├── Provider/
│   │   └── AuthProvider.jsx            # Auth context, 15s role timeout, 3-retry cap, toast theme sync
│   ├── RootLayout/
│   │   └── RootLayout.jsx              # Public shell (hides Navbar/Footer on auth routes, syncs theme/titles)
│   ├── Routes/
│   │   ├── pageTitles.js               # Route-to-document-title map
│   │   ├── PrivateRoute.jsx            # Protected route guard with spinner and Retry/Home fallback
│   │   └── router.jsx                  # React Router v7 route tree
│   ├── styles/
│   │   ├── designSystem.js             # Shared UI color, button, card, and spacing tokens
│   │   ├── globals.css
│   │   └── README.md
│   ├── utils/
│   │   └── authErrorMessage.js         # User-friendly Firebase error message mapper
│   ├── index.css                       # Tailwind CSS v4, DaisyUI v5, SweetAlert2 & Toastify theme rules
│   └── main.jsx                        # React entry point
├── .env.local                          # Local environment variables (gitignored)
├── .firebaserc                         # Firebase CLI project config
├── .gitignore
├── ARCHITECTURE.md
├── eslint.config.js
├── firebase.json
├── index.html
├── LICENSE
├── package.json
├── package-lock.json
├── README.md
├── vercel.json                         # Vercel SPA rewrite rules
└── vite.config.js
```

---

## Design Patterns

| Pattern | Usage |
|---|---|
| **Context Provider** | `AuthProvider` manages Firebase user state, backend role/status, `roleLoading`, `roleError`, and retry controls. |
| **Route Guard Wrapper** | `PrivateRoute` holds protected routes on a spinner while auth or role loads, redirects unauthenticated or blocked users, and renders a capped `Retry` / `Home` fallback on role fetch errors. |
| **Axios Interceptor Hook** | `useAxiosSecure` attaches the Firebase access token to protected API requests. |
| **Demo Write Guard Hook** | `useDemoRestriction` blocks write actions for demo accounts with a themed SweetAlert2 notice. |

---

## Authentication, Role Sync & Security

### Role Verification Lifecycle

```
[Client Refresh / Sign In]
    ↓
Firebase Auth restores session -> roleLoading = true (Spinner shown)
    ↓
GET /users/role/:email (15s timeout)
    ├─ Success (active)  -> role & userStatus set -> Protected Dashboard rendered
    ├─ Blocked           -> signOut(auth) + toast error -> Redirect to /login
    └─ Failure / Timeout -> roleError = true -> PrivateRoute shows Retry / Home card
                              └─ Capped at 3 manual retries -> Hides Retry, keeps Home link
```

### Security & Integrity Controls

1. **Firebase Authentication** - Handles Email/Password auth, password recovery, and Google Sign-In.
2. **JWT Token Verification** - `useAxiosSecure.jsx` sends `Authorization: Bearer ${user?.accessToken}` and the backend verifies tokens via `verifyFBToken` before attaching `req.decodedEmail`.
3. **Request Write & Status Permissions (`PUT /requests/:id`)**:
   - **Admin, Volunteer, and Requester (`requesterEmail`)** can update request details or mark statuses (`done` / `canceled` with optional `cancelReason`).
   - **Other Donors** can only accept open `pending` calls (`pending` -> `inprogress`), updating strictly `donation_status`, `donorName`, and `donorEmail`.
4. **Duplicate Pending Request Prevention (`POST /requests`)** - Rejects (`409`) exact duplicate `pending` submissions matching `requesterEmail`, `recipientName`, `mobile`, `hospitalName`, `bloodGroup`, and `donationDate`, while still allowing new requests once earlier ones become `inprogress`, `done`, or `canceled`.
5. **Form Submit Locks** - `AddRequest`, `EditRequest`, `DonateConfirmModal`, `ContactForm`, `Login`, `Register`, `ForgetPassword`, and `Donate` lock submit buttons during active requests to prevent accidental duplicate submissions.
6. **Demo & Blocked Account Guards** - `useDemoRestriction.js` protects live data during demo sessions, and `AuthProvider.jsx` immediately signs out `blocked` users.

---

## Database Schema (MongoDB Atlas)

### Users Collection
```json
{
  "_id": "ObjectId",
  "name": "Jane Doe",
  "email": "jane@example.com",
  "role": "donor",
  "status": "active",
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
  "recipientName": "Asif Rahman",
  "recipientDistrict": "Dhaka",
  "recipientUpazila": "Mirpur",
  "hospitalName": "Dhaka Medical College Hospital",
  "fullAddress": "Zahir Raihan Rd, Dhaka",
  "bloodGroup": "A+",
  "donationDate": "2026-06-15",
  "donationTime": "10:30",
  "requestMessage": "Urgent donor needed for surgery.",
  "mobile": "017XXXXXXXX",
  "donation_status": "pending",
  "donorName": "John Doe",
  "donorEmail": "donor@example.com",
  "cancelReason": ""
}
```

### Payments Collection
```json
{
  "_id": "ObjectId",
  "donorName": "Sarah Lee",
  "donorEmail": "sarah@example.com",
  "amount": 50,
  "paidAt": "2026-05-24T18:23:26Z",
  "transactionId": "pi_3MtwMQ2eZvKYlo2C1OBxxxxx"
}
```

---

## Performance & Responsive Design

### Performance Choices
- **Static Geo Datasets**: `district.json` (~11KB) and `upazila.json` (~64KB) live in `public/`, avoiding repeated API lookups.
- **In-Browser Poster Export**: `ViewRequest/poster/` generates `1080x1350` PNG posters and `/Signup` QR codes on the client using HTML5 Canvas and `qrcode`.
- **Skeleton States**: `SkeletonLoader.jsx` renders card placeholders during async loads to avoid layout jumps.
- **Aggregated Public Stats**: `/public-stats` and `/request-message-stats` return pre-counted metrics rather than full collections.

### Responsive & Theme Behavior
- **Compact Mobile Support (`320px` / `375px`+)**: Dashboard tables (`MyRequest`, `AllRequest`, `AllUsers`, and recent activity lists) switch to stacked mobile cards on small screens with `min-w-0` and `break-words`.
- **Focused Auth Shell**: `RootLayout.jsx` omits the public `Navbar` and `Footer` on `/login`, `/Signup`, and `/forgetpassword*` while preserving theme initialization.
- **Unified Theme Sync**: Light/dark preferences in `localStorage` stay synchronized across components via `themeChange` / `storage` events and `MutationObserver` on `ToastContainer`, plus themed `.swal2-*` CSS rules in `src/index.css`.
