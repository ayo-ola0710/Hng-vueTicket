# TicketDash - Vue 3 Ticket Management System

A modern, responsive ticket management application built with Vue 3, Vite, and Tailwind CSS. Features complete CRUD operations, authentication, and a beautiful UI with consistent layouts across all pages.

## Features

- 🔐 **Authentication System**: Secure login/signup with session management
- 🎫 **Ticket Management**: Complete CRUD operations for support tickets
- 📊 **Dashboard**: Overview of ticket statistics and recent activity
- 🎨 **Modern UI**: Wave hero design, animated elements, and responsive layout
- ✅ **Validation**: Comprehensive form validation using Zod
- 🔔 **Notifications**: Toast notifications for user feedback
- 📱 **Responsive**: Mobile-first design that works on all devices
- ♿ **Accessible**: Proper ARIA attributes and keyboard navigation

## Tech Stack

- **Frontend**: Vue 3 with Composition API
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Routing**: Vue Router 4
- **Validation**: Zod
- **Notifications**: Vue Toastification
- **Icons**: Heroicons

## Installation

1. **Clone the repository**

   ```bash
   git clone <repository-url>
   cd ticketti
   ```

2. **Install dependencies**

   ```bash
   npm install
   # or
   pnpm install
   ```

3. **Start the development server**

   ```bash
   npm run dev
   # or
   pnpm dev
   ```

4. **Build for production**
   ```bash
   npm run build
   # or
   pnpm build
   ```

## Usage

### Authentication

- Visit the home page and click "Get Started" to create an account
- Use "Login" to access existing accounts
- Protected routes automatically redirect to login if not authenticated

### Managing Tickets

- **Dashboard**: View ticket statistics and recent activity
- **Tickets Page**: Create, edit, delete, and filter tickets
- **Status Options**: Open, In Progress, Closed
- **Priority Levels**: Low, Medium, High

### Features Overview

- **Real-time Updates**: Changes reflect immediately across the app
- **Form Validation**: Client-side validation with clear error messages
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile
- **Persistent Storage**: Data persists in browser localStorage

## Project Structure

```
src/
├── components/          # Reusable Vue components
│   ├── Button.vue      # Custom button component
│   ├── Card.vue        # Card wrapper component
│   ├── Footer.vue      # Site footer
│   ├── TicketCard.vue  # Individual ticket display
│   └── TicketForm.vue  # Ticket creation/editing form
├── composables/        # Vue composables for logic reuse
│   ├── useAuth.js      # Authentication logic
│   └── useTickets.js   # Ticket management logic
├── pages/              # Page components
│   ├── Dashboard.vue   # User dashboard
│   ├── Home.vue        # Landing page
│   ├── Login.vue       # Login page
│   ├── Signup.vue      # Registration page
│   └── TicketsPage.vue # Ticket management page
├── router/             # Vue Router configuration
│   └── index.js        # Route definitions
├── utils/              # Utility components
│   └── Auth.vue        # Route protection wrapper
├── validations/        # Zod validation schemas
│   ├── auth.schema.js  # Authentication validation
│   └── ticket.schema.js # Ticket validation
├── App.vue            # Root component
├── main.js            # Application entry point
└── style.css          # Global styles
```

## Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build
- `npm run lint` - Run ESLint

### Key Components

- **Auth.vue**: Protects routes and handles authentication state
- **useAuth.js**: Manages user authentication and session storage
- **useTickets.js**: Handles all ticket CRUD operations
- **TicketForm.vue**: Reusable form for creating/editing tickets

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request
