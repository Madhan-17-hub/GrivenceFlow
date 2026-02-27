# GrivenceFlow 🚀

GrivenceFlow is an AI-powered Citizen Grievance Redressal Platform. It enables citizens to easily submit complaints regarding public infrastructure (Roads, Water, Electricity, Sanitation, etc.) and allows government officers to efficiently resolve them.

This repository is split into two main parts:

- 🖥️ **[Frontend (Client)](./client/README.md)**: A React-based web application providing dashboards for both Citizens and Department Workers/Admins. Features modern UI design, location capture via Leaflet, and secure JWT authentication.
- ⚙️ **[Backend (Server)](./server/README.md)**: A fast and secure API built with FastAPI and PostgreSQL. It handles user authentication, complaint management, role-based access control, and integrates with the **Gemini AI API** to automatically classify complaint sectors and set priority levels.

## Features

- **Multi-Role System**: Distinct portals for Citizens, Department Workers, and System Admins.
- **AI-Powered Diagnostics**: Automatically identifies the relevant infrastructure sector and assigns a priority level based on the complaint description and uploaded image using Google's Gemini AI.
- **Location Mapping**: Real-world location capture using OpenStreetMap and Leaflet.
- **Secure Authentication**: Robust JWT-based auth system.
- **Scalable Architecture**: decoupled frontend and backend for easier maintenance and expansion.

## Getting Started

To run this project locally, you will need to start both the backend server and the frontend client development server. 

Please refer to the individual documentation files for detailed setup instructions:

1. [Backend Setup Instructions](./server/README.md)
2. [Frontend Setup Instructions](./client/README.md)
