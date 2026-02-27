# GrivenceFlow - Frontend Client

This is the frontend application for the GrivenceFlow platform, built with **React** and **Vite**.

## Features

- **Modern User Interface**: Built with Tailwind CSS and Lucide React icons for a clean, responsive design.
- **Role-Based Routing**: Securely routes users to appropriate dashboards (Citizen, Worker, Admin) based on their JWT token roles.
- **Interactive Maps**: Uses `react-leaflet` to capture and display complaint locations real-time using OpenStreetMap.
- **Fast Development**: Powered by Vite for lightning-fast HMR (Hot Module Replacement) and optimized production builds.

## Setup Instructions

1. **Install Dependencies**
   Make sure you have Node.js installed, then run:
   ```bash
   npm install
   ```

2. **Configure Environment Variables**
   Ensure your `.env` file (if required) points to the correct backend API URL. By default, Vite runs on port 5173 and expects the backend on port 8000.

3. **Start the Development Server**
   ```bash
   npm run dev
   ```
   The application will be available at `http://localhost:5173`.

## Building for Production

To create an optimized production build, run:
```bash
npm run build
```

This will generate a `dist` folder containing the static assets ready to be served by any web server (e.g., Nginx, Apache).
