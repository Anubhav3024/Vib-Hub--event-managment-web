# Vibe Hub - Event Ticketing Platform

**"Book the vibe. Host the moment."**

Vibe Hub is a modern, full-featured event ticketing and management platform designed to connect event attendees with organizers. Built from scratch using cutting-edge web technologies, it provides a seamless experience for discovering events, purchasing tickets, and managing event operations.

## 📋 Table of Contents

1. [Project Overview](#project-overview)
2. [Tech Stack](#tech-stack)
3. [Architecture](#architecture)
4. [Features](#features)
5. [Project Structure](#project-structure)
6. [Page Organization](#page-organization)
7. [User Roles & Interfaces](#user-roles--interfaces)
8. [Installation & Setup](#installation--setup)
9. [Development](#development)
10. [Building for Production](#building-for-production)

---

## 🎯 Project Overview

Vibe Hub is a comprehensive event ticketing platform that serves two main user roles:

### What is Vibe Hub?

Vibe Hub is a web-based platform that bridges the gap between event organizers and attendees. It provides:

- **For Attendees**: A marketplace to discover, browse, and purchase tickets for events
- **For Organizers**: A complete event management suite with real-time analytics, ticket sales tracking, and attendee check-in capabilities

The platform uses QR code technology for seamless check-in, provides detailed event analytics, and manages the entire ticketing workflow from event creation to ticket verification.

---

## 🛠 Tech Stack

This project is built from scratch using modern web technologies:

### Frontend Framework

- **Vite** - Lightning-fast build tool and development server
- **React 18** - UI library with hooks and functional components
- **TypeScript** - Type-safe JavaScript for better code quality
- **React Router** - Client-side routing for multi-page navigation

### UI & Styling

- **Tailwind CSS** - Utility-first CSS framework for responsive design
- **shadcn/ui** - High-quality React components built on Radix UI
- **Framer Motion** - Smooth animations and transitions
- **Lucide React** - Beautiful, consistent icon library

### State Management & Context

- **React Context API** - Global state management for authentication and events
- **localStorage** - Persistent client-side data storage

### Additional Libraries

- **React Query** - Data fetching and caching
- **React Hook Form** - Form state management
- **Zod** - Runtime validation
- **QRCode.react** - QR code generation for tickets
- **Recharts** - Data visualization for analytics
- **Sonner & react-toastify** - Toast notifications
- **Cloudinary URL Gen** - Image optimization

---

## 🏗 Architecture

### Application Structure

```
vibe-hub/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── layout/          # Layout components (Navbar, Footer)
│   │   ├── ui/              # UI components (Button, Input, etc.)
│   │   ├── events/          # Event-specific components
│   │   └── upload/          # File upload components
│   ├── pages/               # Page components (routes)
│   ├── context/             # Context providers (Auth, Events)
│   ├── hooks/               # Custom React hooks
│   ├── lib/                 # Utility functions
│   ├── types/               # TypeScript type definitions
│   ├── App.tsx              # Main App component with routing
│   ├── index.css            # Global styles
│   └── main.tsx             # React entry point
├── public/                  # Static assets (images, logos)
├── dist/                    # Production build output
├── package.json             # Dependencies and scripts
├── vite.config.ts           # Vite configuration
├── tailwind.config.ts       # Tailwind CSS configuration
├── tsconfig.json            # TypeScript configuration
└── README.md                # This file
```

### Data Flow Architecture

```
User (Browser)
    ↓
React Router (Navigation)
    ↓
Pages & Components
    ↓
Context API (Global State)
    ├── AuthContext (User Authentication)
    └── EventContext (Events & Tickets)
    ↓
localStorage (Data Persistence)
```

---

## 🎨 Features

### For Attendees

- ✅ Browse and search events
- ✅ View detailed event information with galleries
- ✅ Purchase event tickets with quantity selection
- ✅ View purchased tickets and event history
- ✅ Secure authentication system
- ✅ User profile management

### For Organizers

- ✅ Create and manage events
- ✅ Real-time revenue tracking
- ✅ Ticket sales analytics with charts
- ✅ Attendee list and management
- ✅ QR code-based check-in system
- ✅ Event category breakdown analytics
- ✅ Dashboard with key metrics

### General Features

- ✅ Responsive design (mobile, tablet, desktop)
- ✅ Dark mode UI with modern theme
- ✅ Smooth animations and transitions
- ✅ Toast notifications for user feedback
- ✅ Form validation and error handling
- ✅ Circular logo branding without white background

---

## 📄 Page Organization

### Public Pages (Accessible to All)

| Page                  | Route             | Purpose                             |
| --------------------- | ----------------- | ----------------------------------- |
| **Home**              | `/`               | Landing page with platform overview |
| **Events Listing**    | `/events`         | Browse all available events         |
| **Event Detail**      | `/events/:id`     | Detailed view of single event       |
| **About**             | `/about`          | Platform information                |
| **Organizer Landing** | `/for-organizers` | Organizer promotion page            |

### Authentication Pages

| Page                | Route              | Purpose                       |
| ------------------- | ------------------ | ----------------------------- |
| **Attendee Login**  | `/attendee-login`  | Sign in/Register as attendee  |
| **Organizer Login** | `/organizer-login` | Sign in/Register as organizer |
| **Register**        | `/register`        | User registration             |
| **Login**           | `/login`           | General login page            |

### Protected Pages - Attendee Routes

| Page               | Route         | Purpose                 | Role     |
| ------------------ | ------------- | ----------------------- | -------- |
| **My Tickets**     | `/my-tickets` | View purchased tickets  | Attendee |
| **Ticket History** | `/history`    | View past event history | Attendee |

### Protected Pages - Organizer Routes

| Page             | Route           | Purpose                  | Role      |
| ---------------- | --------------- | ------------------------ | --------- |
| **Dashboard**    | `/dashboard`    | Main organizer dashboard | Organizer |
| **Create Event** | `/create-event` | Create new events        | Organizer |

---

## 👥 User Roles & Interfaces

### Attendee Interface

**Attendee Login Flow:**

1. User navigates to `/attendee-login`
2. Creates account or signs in
3. Automatically redirected to `/events` page
4. Can browse events, view details, and purchase tickets
5. Purchases stored in personal "My Tickets" page
6. Can view event history and past attendance

**Attendee Features:**

- Event discovery with search and filtering
- Event gallery with images
- Ticket purchase with quantity selection
- Ticket QR code display
- Event attendance history
- Price information and availability tracking

**Attendee Data:**

```typescript
{
  id: string; // Unique identifier
  name: string; // Full name
  email: string; // Email address
  role: "attendee"; // User role
  purchasedTickets: []; // Array of ticket IDs
}
```

### Organizer Interface

**Organizer Login Flow:**

1. User navigates to `/organizer-login`
2. Creates organizer account or signs in
3. Automatically redirected to `/dashboard`
4. Can manage events and view real-time analytics
5. Create new events, edit, or delete existing ones
6. Monitor ticket sales and revenue

**Organizer Features:**

- Dashboard with key metrics (revenue, tickets sold, active events)
- Real-time analytics with charts:
  - Revenue by event (Area Chart)
  - Ticket categories breakdown (Pie Chart)
  - Sales trends visualization
- Event management:
  - Create events with title, description, date, location, price
  - Set ticket limits
  - Add event gallery/images
  - Edit event details
  - Delete events
- Attendee check-in:
  - QR code scanning system
  - Manual ticket verification
  - Check-in status tracking
- Attendee management:
  - View who purchased tickets
  - Check-in status monitoring
  - Contact information access

**Organizer Data:**

```typescript
{
  id: string; // Unique identifier
  name: string; // Organization/Full name
  email: string; // Email address
  role: "organizer"; // User role
  hostedEvents: []; // Array of event IDs
}
```

### Event Object Structure

```typescript
interface Event {
  id: string;
  title: string;
  description: string;
  date: string;
  location: string;
  category: string;
  price: number;
  totalTickets: number;
  ticketsSold: number;
  image: string;
  gallery: string[];
  organizerId: string;
  createdAt: string;
}
```

### Ticket Object Structure

```typescript
interface Ticket {
  id: string;
  eventId: string;
  attendeeId: string;
  quantity: number;
  totalPrice: number;
  qrCode: string;
  purchaseDate: string;
  checkedIn: boolean;
}
```

---

## 🚀 Installation & Setup

### Prerequisites

Before you start, ensure you have:

- **Node.js** (v16 or higher) - [Download](https://nodejs.org/)
- **npm** (comes with Node.js)
- A modern web browser (Chrome, Firefox, Safari, Edge)

### Project Location

This project is located in your local workspace at:

```
C:\Wolfy\coding\web-dev\project\vibe-hub
```

The project was developed and built from scratch in this local environment using Vite, React, TypeScript, and Tailwind CSS.

### Step 1: Navigate to Project Directory

```bash
cd C:\Wolfy\coding\web-dev\project\vibe-hub
```

Or if you're already in the workspace:

```bash
cd vibe-hub
```

### Step 2: Install Dependencies

```bash
npm install
```

This installs all required packages listed in `package.json`:

- React and React Router
- Tailwind CSS and shadcn/ui
- Vite development server
- TypeScript
- All other dependencies

### Step 3: Start Development Server

```bash
npm run dev
```

The application will start at:

- **Local**: `http://localhost:8080/`
- **Network**: Available on your local network IP

You'll see output like:

```
VITE v5.4.19  ready in 402 ms

➜  Local:   http://localhost:8080/
➜  Network: http://172.16.0.2:8080/
```

### Step 4: Open in Browser

Navigate to `http://localhost:8080/` in your web browser.

---

## 💻 Development

### Project Scripts

```bash
# Start development server with hot reload
npm run dev

# Build for production
npm run build

# Preview production build locally
npm run preview

# Run ESLint for code quality checks
npm run lint

# Build in development mode
npm run build:dev
```

### Development Features

- **Hot Module Replacement (HMR)**: Changes update instantly without full page reload
- **Fast Refresh**: React component updates without losing state
- **TypeScript Support**: Full type checking and intellisense
- **ESLint**: Code quality linting with warnings for improvements

### Building Your Own Features

**To add a new page:**

1. Create file in `src/pages/YourPage.tsx`
2. Add route in `src/App.tsx`
3. Import components and use Context API for state

**To add a new component:**

1. Create in `src/components/` with appropriate subfolder
2. Export as default or named export
3. Import and use in pages

**To use authentication:**

```tsx
import { useAuth } from "@/context/AuthContext";

const MyComponent = () => {
  const { user, isAuthenticated, login, logout } = useAuth();
  // Your component logic
};
```

**To manage events:**

```tsx
import { useEvents } from "@/context/EventContext";

const MyComponent = () => {
  const { events, tickets, addEvent, deleteEvent } = useEvents();
  // Your component logic
};
```

---

## 📦 Building for Production

### Build Process

```bash
npm run build
```

This creates an optimized production build:

- Minifies JavaScript and CSS
- Optimizes images
- Generates source maps for debugging
- Output in `dist/` folder

### Deployment

You can deploy the `dist/` folder to:

**Vercel** (Recommended)

```bash
npm install -g vercel
vercel
```

**Netlify**

- Connect your GitHub repo to Netlify
- Set build command: `npm run build`
- Set publish directory: `dist`

**Other Platforms**

1. Build locally: `npm run build`
2. Upload `dist/` folder to your hosting provider
3. Configure server to serve `index.html` for all routes (for SPA routing)

---

## 📊 Project Statistics

- **Lines of Code**: 10,000+
- **Components**: 50+
- **Pages**: 15+
- **Reusable UI Components**: 30+
- **TypeScript Files**: 100+
- **Responsive Breakpoints**: Mobile, Tablet, Desktop

---

## 🔐 Authentication & Security

- **Client-side Authentication**: Using React Context + localStorage
- **Password Storage**: Currently in localStorage (for demo purposes)
- **Session Management**: User session persists across page refreshes
- **Role-based Access Control**: Protected routes for Attendee and Organizer

---

## 🎨 Theming

The project uses a custom dark theme with:

- **Primary Color**: Vibrant orange/gold (for events and actions)
- **Background**: Dark blue-grey for eye comfort
- **Accents**: Complementary colors for CTAs and highlights
- **Responsive**: Adapts to screen sizes automatically

---

## 📝 File Structure Explained

```
src/
├── components/
│   ├── layout/        → Navbar, Footer, Sidebar
│   ├── ui/            → Reusable UI (Button, Input, Badge, etc.)
│   ├── events/        → Event-specific components
│   └── upload/        → File upload handlers
├── pages/             → Full page components (routes)
├── context/
│   ├── AuthContext    → User authentication state
│   └── EventContext   → Events and tickets state
├── hooks/             → Custom React hooks
├── lib/               → Utility functions and helpers
├── types/             → TypeScript interfaces
└── App.tsx            → Main app with routing
```

---

## 🤝 Contributing

To contribute to this project:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

---

## 📄 License

This project is open source and available under the MIT License.

---

## 👨‍💻 Author

**Anubhav** - [GitHub Profile](https://github.com/Anubhav3024)

---

## 🙏 Acknowledgments

- Built with [Vite](https://vitejs.dev/)
- UI Components from [shadcn/ui](https://ui.shadcn.com/)
- Icons from [Lucide React](https://lucide.dev/)
- Styling with [Tailwind CSS](https://tailwindcss.com/)
- Animations with [Framer Motion](https://www.framer.com/motion/)

---

## 📞 Support

For issues, questions, or suggestions, please open an issue on GitHub or contact the author.

**Happy Hosting! 🎉**
