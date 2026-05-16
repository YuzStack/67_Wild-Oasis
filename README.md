# 🏔️ The Wild Oasis

A comprehensive, production-ready internal management dashboard built for a luxury boutique cabin hotel. The application streamlines operations by enabling staff to manage guest bookings, cabin records, user accounts, and real-time stay statuses from a single, high-performance interface.

![The Wild Oasis](/the-wild-oasis.png)

## 🚀 Overview

The Wild Oasis is an advanced administrative tool designed to handle full-scale business operations. By leveraging a modern asynchronous state architecture and a secure cloud backend, the application guarantees instantaneous UI updates, secure role-based access, and dense data management capabilities.

## 🛠️ Tech Stack

- **Frontend Library**: React
- **Backend-as-a-Service (BaaS)**: Supabase (PostgreSQL Database, Storage Buckets for images, & SQL-driven User Authentication)
- **Server State Management**: React Query / TanStack Query (For advanced caching, data prefetching, automatic revalidation, and optimistic mutations)
- **Form Management**: React Hook Form (For declarative, performant form validations and error handling)
- **Styling Engine**: Styled Components (Pure component-scoped semantic CSS)
- **Data Visualization**: Recharts (Composed charts for live analytics and sales trends)

## ✨ Core Features & Business Logic

### 🔐 1. Complete Authentication System

- **Secure Signup**: Complete, real-world user registration mechanism allowing new cabin staff members to be safely added to the organization database.
- **Profile Management**: Integrated forms powered by React Hook Form enabling staff members to update their profile data, upload custom avatars, and change passwords securely.
- **State Protection**: Router-level route protection to prevent unauthenticated access to the inner management console.

### 🛌 2. Cabin Record Management

- **Full CRUD Operations**: Create, Read, Update, and Delete cabin records natively through the dashboard interface.
- **Image Management**: Automatic file uploads and hosting directly connected to Supabase Storage Buckets.
- **Advanced Data Control**: Integrated multi-tiered filtering, sorting, and pagination architectures on server-side queries.

### 📅 3. Dynamic Check-In & Check-Out Workflow

- **Status Adjustments**: Fluid stay-state manipulation allowing rapid registration of arrivals and departures.
- **Optional Upgrades**: On-the-fly additions of optional amenities (such as breakfast charges) calculation instantly incorporated into invoice calculations.
- **Payment Verifications**: Real-time invoice adjustment capabilities allowing staff to confirm outstanding balances upon guest entry.

### 📊 4. Interactive Analytics Console

- **Operational Reports**: Real-time sales calculations, occupancy percentage ratios, and booking metrics tracked over designated timeframes (7, 30, or 90 days).
- **Visual Data Compositions**: Professional interactive area charts mapping daily sales patterns and pie charts rendering stay-duration distributions.

### 🌙 5. Theme Personalization

- **Global Layout Modes**: High-end Dark and Light mode toggles implemented globally via the React Context API to ensure visual comfort across shifts.

## 🏗️ Architectural Highlights

- **Zero Loading Bottlenecks**: Implemented proactive data prefetching using TanStack Query. The application anticipates pagination changes and preloads upcoming data before the user clicks to ensure a zero-lag experience.
- **Performance-First Forms**: Utilizes React Hook Form's uncontrolled component approach to minimize performance overhead, eliminating global re-renders on every keystroke during intense data entries.
- **Decoupled Server State**: Clean separation between short-lived client state (Context API for dark mode) and persistent server records (React Query for database interactions).

## ⚙️ Local Setup & Installation

To run this project locally:

1. Clone the repository: `git@github.com:YuzStack/67_Wild-Oasis.git`
2. Install dependencies: `npm install`
3. Start the development server: `npm run dev`
