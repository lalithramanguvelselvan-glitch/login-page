# Modern Login Project

A responsive React + Vite login page with an Express backend and mock authentication (no database).

## Requirements
- Node.js 18 or newer
- npm

## Run the project
Open a terminal in this folder and run:

```bash
npm install
npm run dev
```

Then open the Vite URL shown in the terminal (usually http://localhost:5173).

The Express API runs at http://localhost:5000.

## Demo login
- Email: `demo@example.com`
- Password: `password123`

## Production build
```bash
npm run build
```

## Notes
- This is a learning/demo authentication flow. It uses static mock credentials and is not suitable for production.
- The frontend validates required fields, email format, and password length.
- The backend validates the credentials and returns a success or error response.
