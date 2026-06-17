# Siddharth Travels ✈️

A production-ready, full-stack travel booking platform built with Next.js 15, TypeScript, Tailwind CSS, Prisma, and more.

---

## 🚀 Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 15 (App Router) |
| Language | TypeScript |
| Styling | Tailwind CSS v4 |
| UI Components | Radix UI + custom components |
| State Management | Zustand |
| Data Fetching | TanStack Query |
| ORM | Prisma v5 |
| Database | PostgreSQL |
| Auth | NextAuth.js + bcryptjs |
| Forms | React Hook Form + Zod |
| Notifications | React Hot Toast |
| Icons | Lucide React |

---

## 📁 Project Structure

```
src/
├── app/                     # Next.js App Router pages
│   ├── page.tsx             # Homepage
│   ├── layout.tsx           # Root layout
│   ├── globals.css          # Global styles
│   ├── providers.tsx        # React Query provider
│   ├── auth/                # Login, Signup, Forgot Password
│   ├── flights/             # Flights listing + search
│   ├── trains/              # Trains + PNR status
│   ├── buses/               # Bus booking
│   ├── hotels/              # Hotel search + listing
│   ├── holidays/            # Holiday packages
│   ├── dashboard/           # User dashboard (bookings, wallet, profile...)
│   ├── admin/               # Admin panel (dashboard, users, bookings, offers)
│   ├── about/               # About page
│   ├── contact/             # Contact page
│   ├── api/                 # REST API routes
│   │   ├── auth/            # register, login
│   │   ├── flights/search   # Flight search API
│   │   ├── hotels/search    # Hotel search API
│   │   ├── trains/search    # Train search API
│   │   └── buses/search     # Bus search API
│   ├── sitemap.ts           # SEO sitemap
│   └── robots.ts            # SEO robots.txt
│
├── components/
│   ├── ui/                  # Reusable UI: Button, Input, Card, Badge, Modal, Logo
│   ├── layout/              # Header, Footer
│   └── home/                # Hero, Search Widget, Offers, Destinations, Testimonials
│
├── lib/
│   ├── utils.ts             # cn(), formatCurrency(), formatDate()
│   ├── prisma.ts            # Prisma client singleton
│   └── mockData.ts          # Mock flight/train/bus/hotel data generators
│
└── store/
    └── index.ts             # Zustand stores (auth, search, UI)
```

---

## ⚙️ Installation

### Prerequisites
- Node.js 18+
- PostgreSQL database
- npm or yarn

### 1. Clone & Install

```bash
cd siddharth-travels
npm install
```

### 2. Environment Variables

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

```env
DATABASE_URL="postgresql://user:password@localhost:5432/siddharth_travels"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-secret-key"
GOOGLE_CLIENT_ID="your-google-client-id"
GOOGLE_CLIENT_SECRET="your-google-client-secret"
RAZORPAY_KEY_ID="your-razorpay-key"
RAZORPAY_KEY_SECRET="your-razorpay-secret"
```

### 3. Database Setup

```bash
# Generate Prisma client
npx prisma generate

# Run migrations (requires live DB)
npx prisma migrate dev --name init

# Seed database (optional)
npx prisma db seed
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000)

---

## 🏗️ Production Build

```bash
npm run build
npm start
```

---

## 📄 Pages & Routes

| Route | Description |
|---|---|
| `/` | Homepage with search widget |
| `/flights` | Flight booking |
| `/flights/search` | Flight search results |
| `/trains` | Train booking + PNR checker |
| `/trains/search` | Train search results |
| `/buses` | Bus booking |
| `/buses/search` | Bus search results |
| `/hotels` | Hotel search |
| `/hotels/search` | Hotel listings |
| `/holidays` | Holiday packages |
| `/auth/login` | Login (email + OTP + Google) |
| `/auth/signup` | Registration |
| `/auth/forgot-password` | Password reset |
| `/dashboard` | User dashboard overview |
| `/dashboard/bookings` | My bookings |
| `/dashboard/profile` | Profile management |
| `/dashboard/wallet` | Wallet & transactions |
| `/dashboard/travelers` | Saved travelers |
| `/dashboard/wishlist` | Wishlist |
| `/dashboard/support` | Support tickets |
| `/admin/dashboard` | Admin overview |
| `/admin/users` | User management |
| `/admin/bookings` | Booking management |
| `/admin/offers` | Coupon management |
| `/about` | About us |
| `/contact` | Contact form |

---

## 🔌 API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | `/api/auth/register` | User registration |
| POST | `/api/auth/login` | User login |
| GET | `/api/flights/search?from=DEL&to=BOM&date=2024-12-25` | Search flights |
| GET | `/api/hotels/search?city=Mumbai&checkin=...&checkout=...` | Search hotels |
| GET | `/api/trains/search?from=Delhi&to=Jaipur` | Search trains |
| GET | `/api/buses/search?from=Mumbai&to=Pune` | Search buses |

---

## 🎨 Brand Colors

| Name | Hex |
|---|---|
| Primary (Orange) | `#f97316` |
| Primary Dark | `#ea580c` |
| Secondary (Navy) | `#1e3a5f` |
| Accent (Cyan) | `#06b6d4` |

---

## 🗄️ Database Schema

Key models: `User`, `Account`, `Session`, `Booking`, `Hotel`, `Room`, `Review`, `Wishlist`, `Offer`, `SavedTraveler`, `SupportTicket`

See `prisma/schema.prisma` for full schema.

---

## 🚢 Deployment

### Vercel (Recommended)

```bash
npm install -g vercel
vercel --prod
```

Set environment variables in Vercel Dashboard.

### Docker

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install && npm run build
EXPOSE 3000
CMD ["npm", "start"]
```

---

## 🔮 Plugging in Real APIs

The platform uses mock data generators by default. To integrate real APIs:

1. **Flights**: Replace `generateMockFlights()` in `src/lib/mockData.ts` with Amadeus or Skyscanner API
2. **Hotels**: Replace `generateMockHotels()` with MakeMyTrip / Agoda API
3. **Trains**: Replace `generateMockTrains()` with IRCTC API
4. **Payments**: Integrate Razorpay in `/api/payments/` route
5. **Email**: Configure nodemailer in `/api/auth/forgot-password/`

---

## 📦 License

MIT © Siddharth Travels
