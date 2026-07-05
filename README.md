# AloFly - eSIM SaaS Platform

A full-stack eSIM marketplace built with Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS v4, and MongoDB.

## Tech Stack

- **Framework**: Next.js 16.2.10 (App Router)
- **UI Library**: React 19.2.4
- **Language**: TypeScript 5
- **Styling**: Tailwind CSS v4
- **Database**: MongoDB with Mongoose 9.7
- **Auth**: Custom JWT (HS256) with HTTP-only cookies

## Features

### Public Website
- Homepage with Hero, Destinations, Steps, WhyChooseUs, Benefits, Reviews, Blog, FAQ, App Download sections
- **Our Story** - Company information page
- **News** - Blog and announcements page
- **Support** - FAQ and help center page
- **Contact** - Get in touch page with contact form

### Authentication
- Login / Register
- Forgot Password / Reset Password
- Protected dashboard routes via middleware
- Session management with JWT cookies

### User Dashboard
- **Overview** - Wallet balance, active eSIMs, recent activity, data consumption meter
- **My eSIMs** - List, inspect, QR code setup, manual activation, renew/topup expired profiles
- **Wallet & Billing** - Top up funds, transaction history
- **Profile Settings** - Update name, change password

### API Endpoints
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login
- `POST /api/auth/logout` - User logout
- `GET /api/auth/session` - Get current session user
- `POST /api/auth/forgot-password` - Generate password reset link
- `POST /api/auth/reset-password` - Reset password
- `GET /api/esims` - List user's eSIMs
- `POST /api/esims` - Purchase new eSIM
- `POST /api/esims/topup` - Top up eSIM data
- `GET /api/orders` - Get order and transaction history
- `POST /api/wallet/topup` - Add funds to wallet
- `GET /api/profile` - Get user profile
- `PUT /api/profile` - Update profile/change password
- `GET /api/search?q=...` - Search destinations

### Internationalization
- English and Arabic (AR) language support
- RTL layout switching
- Full translation dictionary for both languages

## Getting Started

### Prerequisites
- Node.js 20+
- pnpm (recommended) or npm
- MongoDB connection string

### Setup

1. Clone the repository:
```bash
git clone <repo-url>
cd alofly
```

2. Install dependencies:
```bash
pnpm install
```

3. Create `.env.local` with your environment variables:
```
MONGODB_URI=mongodb+srv://<user>:<password>@<cluster>.mongodb.net/alofly?retryWrites=true&w=majority
JWT_SECRET=your_super_secret_jwt_token
```

4. Start the development server:
```bash
pnpm dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

### Build for Production
```bash
pnpm build
pnpm start
```

## Project Structure

```
alofly/
├── app/                    # Next.js App Router pages
│   ├── api/                # API routes (backend)
│   ├── dashboard/          # Dashboard pages
│   │   ├── esims/          # eSIM management
│   │   ├── wallet/         # Wallet & billing
│   │   └── profile/        # Profile settings
│   ├── contact/            # Contact page
│   ├── news/               # News page
│   ├── our-story/          # About page
│   ├── support/            # Help/Support page
│   ├── login/              # Login page
│   ├── register/           # Register page
│   ├── forgot-password/    # Forgot password page
│   ├── reset-password/     # Reset password page
│   ├── layout.tsx          # Root layout
│   └── page.tsx            # Homepage
├── components/             # Reusable React components
├── lib/                    # Shared utilities
│   ├── context/            # React context providers
│   ├── data/               # Shared data modules
│   └── models/             # Mongoose models
├── proxy.ts                # Auth middleware
├── next.config.ts          # Next.js configuration
└── package.json
```

## Deployment

The project is production-ready and can be deployed on any Node.js VPS or platform like Vercel, Railway, or DigitalOcean App Platform.
