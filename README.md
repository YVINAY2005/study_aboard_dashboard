# Study Abroad Dashboard

A modern, responsive dashboard built with Next.js, Material-UI (MUI), Zustand, and NextAuth.js.

## Objective
To demonstrate proficiency in building a web application using the modern React ecosystem, integrating with REST APIs, and managing state efficiently.

## Tech Stack
- **Framework**: [Next.js](https://nextjs.org/) (App Router)
- **UI Components**: [Material-UI (MUI)](https://mui.com/)
- **State Management**: [Zustand](https://github.com/pmndrs/zustand)
- **Authentication**: [NextAuth.js](https://next-auth.js.org/)
- **API Client**: [Axios](https://axios-http.com/)
- **Icons**: [MUI Icons](https://mui.com/material-ui/material-icons/)

## Features
- **Admin Authentication**: Secure login using DummyJSON Auth API.
- **User Management**:
  - Responsive table with pagination.
  - Real-time search functionality.
  - Detailed user profiles.
- **Product Catalog**:
  - Responsive grid layout.
  - Category filtering and search.
  - Pagination.
  - Detailed product views with image gallery.
- **State Management**: Zustand stores for auth, users, and products.
- **Performance**:
  - API-side pagination.
  - Debounced search to reduce API calls.
  - Component memoization (`React.memo`).
  - Client-side memory caching in Zustand.

## Why Zustand?
Zustand was chosen for this project for several reasons:
1. **Simplicity**: It provides a very clean and simple API with minimal boilerplate compared to Redux.
2. **Small Footprint**: It's a lightweight library that doesn't bloat the bundle size.
3. **Async Support**: Handling asynchronous API calls is straightforward within the store actions.
4. **Performance**: It uses a hook-based approach that makes it easy to select specific parts of the state, reducing unnecessary re-renders.

## Getting Started

### Prerequisites
- Node.js (v18 or higher)
- npm or yarn

### Installation
1. Clone the repository:
   ```bash
   git clone <repository-url>
   cd study-aboard-dashboard
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory and add the following:
   ```env
   NEXTAUTH_SECRET=your_random_secret_string
   NEXTAUTH_URL=http://localhost:3000
   ```

### Running the Application
Start the development server:
```bash
npm run dev
```
The application will be available at [http://localhost:3000](http://localhost:3000).

### Build for Production
```bash
npm run build
npm start
```

## Authentication Credentials
Use the following credentials from DummyJSON to log in:
- **Username**: `emilys`
- **Password**: `emilyspass`
(Or any other valid user from DummyJSON)

## Folder Structure
- `src/app`: Next.js App Router pages and API routes.
- `src/components`: Reusable UI components.
- `src/store`: Zustand state management stores.
- `src/lib`: Configuration files (MUI Theme, NextAuth, etc.).
- `src/types`: TypeScript interfaces and types.
