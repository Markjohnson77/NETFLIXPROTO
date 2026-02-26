MARKFLIX - Netflix Prototype
=============================

This is a premium Netflix-inspired prototype featuring a dynamic frontend and a local backend for content delivery.

Project Structure:
-----------------
/root
  |- /frontend - React + Vite application (Port 3000)
  |- /backend  - Express server (Port 5000)
  |- package.json - Project-wide scripts

Getting Started:
---------------
1. From the root directory, install dependencies:
   npm install
   cd frontend && npm install
   cd ../backend && npm install

2. Start both Frontend and Backend concurrently:
   npm run dev

3. Open your browser:
   http://localhost:3000

Scripts:
--------
- npm run dev: Starts both frontend and backend servers.
- npm run start:frontend: Starts only the frontend dev server.
- npm run start:backend: Starts only the backend server.

Note:
-----
Ensure that port 5000 is available for the backend to run correctly, as the frontend depends on it for data fetching.
