# ArtyTraders Frontend

Frontend application for the ArtyTraders platform — a web application for art trading, portfolio tracking, and artwork management.

## Tech Stack

- **React 19** — UI library
- **TypeScript** — typed JavaScript
- **Vite 8** — build tool and development server
- **Material UI (MUI) 9** — component library
- **MUI `sx` props (Emotion)** — styling, with a few SCSS modules
- **Motion** — animations
- **Phosphor Icons** — icon set
- **React Router 7** — routing
- **React Hook Form + Yup** — form handling and validation
- **Axios** — HTTP client
- **Stripe** — payment processing
- **MUI X Charts** — charting components
- **React Toastify** — notifications
- **React Error Boundary** — error handling

## Getting Started

### Prerequisites

- Node.js 26 (the version the deployment pipeline uses; Vite 8 needs 20.19+ or 22.12+)
- npm

### Installation

```bash
# Clone the repository
git clone https://Arman-Piliposyan@bitbucket.org/arty-traders/artytraders-front.git

# Navigate to the project directory
cd artytraders-front

# Install dependencies
npm install
```

### Environment Variables

Create a `.env` file in the project root with the following variables:

```env
VITE_BASE_URL=your_api_base_url
VITE_STRIPE_PUBLISH_KEY=your_stripe_publishable_key
```

`VITE_BASE_URL` must end with `/`.

### Running the Development Server

```bash
npm run dev
```

The development server will start at `http://localhost:3001` and open automatically in your browser.

### Building for Production

```bash
npm run build
```

The production build will be output to the `dist/` directory.

### Preview the Production Build

```bash
npm run preview
```

### Linting

```bash
npm run lint
```

## Project Structure

```
src/
├── api/                    # API client configuration (Axios)
├── assets/                 # Static assets (images, logos, icons)
├── common/                 # Shared components (components/) and animation helpers (motion/)
├── constants/              # Application constants (env variables, errors, validation schemas)
├── Contexts/               # React Context providers
│   ├── ArtyContext.tsx
│   ├── OrganizationContext.tsx
│   ├── SingleArtworkContext.tsx
│   ├── SingleVerificationContext.tsx
│   └── ThemeContext.tsx
├── globalStyles/           # Color palette and MUI themes
├── hooks/                  # Custom React hooks
├── pages/                  # Page components, one folder per page
│   ├── Login/, Registration/, ForgotPassword/, ResetPassword/, ConfirmEmail/
│   ├── Onboarding/, InvitationPage/, NotFound/
│   ├── Dashboard/, Profile/, TeamAccess/
│   ├── Artworks/, SingleArtworkPage/
│   ├── Collections/, SingleCollectionPage/
│   ├── Trading/, SingleTracking/
│   ├── Valuations/
│   ├── Authentications/, SingleAuthentication/
│   ├── VerificationsPage/, SingleVerification/, SingleTransaction/
│   └── Payment/
├── routes/                 # Route definitions
│   ├── AuthRoutes.tsx      # Public/auth routes
│   ├── PrivateRoutes.tsx   # Protected routes
│   └── LazyLoadPages.tsx   # Lazy-loaded page components
├── services/               # API service modules
├── utils/                  # Utility functions
├── App.tsx                 # Root application component
└── main.tsx                # Application entry point
```

## Routing

The application uses React Router with two main route groups. The route files in `src/routes/` are the source of truth.

### Auth Routes (public)

- `/login` — Login page
- `/registration` — Registration page
- `/auth/google` — Google OAuth integration
- `/reset-password` — Password reset
- `/forgot-password` — Forgot password
- `/verify-email` — Email verification

### Private Routes (authenticated)

- `/onboarding` — User onboarding
- `/dashboard` — Main dashboard
- `/profile` — User profile
- `/team-access` — Workspace members
- `/trading` — Trading overview
- `/trading/tracking/:id` — Single tracking details
- `/artworks` — Artwork listing
- `/artworks/artwork/:id` — Single artwork details
- `/collections` — Collections listing
- `/collections/collection/:id` — Single collection details
- `/valuations` — Artwork valuations
- `/authentications` — Authentications listing
- `/authentications/authentication/:id` — Single authentication, with `/success` and `/fail` payment results
- `/verifications` — Verifications listing
- `/verifications/verification/:id` — Single verification details
- `/verifications/transaction/:id` — Single transaction details
- `/verifications/:id/success`, `/verifications/:id/fail` — Verification payment results
- `/payment` — Credits, plans and cards, with `/payment/success` and `/payment/fail`

### Other

- `/invitations/:invitationId` — Workspace invitation, open to logged-in and logged-out users

## Key Features

- **Authentication** — Login, registration, password recovery, email verification, Google OAuth
- **Artwork Management** — Browse, view, and manage artworks
- **Collections** — Create and manage artwork collections
- **Trading** — Track and manage art trades
- **Portfolio Tracking** — Monitor portfolio performance with charts
- **Valuations** — Get artwork valuations
- **Verifications** — Verify transactions and artworks
- **Payments** — Stripe-powered payment processing
- **Theming** — Light/dark theme support via MUI

## Scripts

| Script            | Description                      |
| ----------------- | -------------------------------- |
| `npm run dev`     | Start the development server     |
| `npm run build`   | Build the project for production |
| `npm run preview` | Preview the production build     |
| `npm run lint`    | Run ESLint                       |

## License

Private project. All rights reserved.
