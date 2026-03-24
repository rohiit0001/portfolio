# Full Stack Portfolio Website - MERN

A professional portfolio website built with the MERN stack (MongoDB, Express, React, Node.js).

## Features

- Responsive design for all devices
- Home page with introduction
- About section with skills and experience
- Projects showcase with descriptions and links
- Contact form with email integration
- Admin panel for portfolio management
- MongoDB database for persistent storage

## Project Structure

```
portfolio/
├── client/                 # React frontend
│   ├── public/
│   ├── src/
│   ├── package.json
│   └── ...
├── server/                 # Express backend
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   ├── package.json
│   └── server.js
└── README.md
```

## Prerequisites

- Node.js (v14 or higher)
- MongoDB (local or Atlas cloud)
- npm or yarn

## Installation

### 1. Clone or navigate to project directory
```bash
cd portfolio
```

### 2. Install Backend Dependencies
```bash
cd server
npm install
```

### 3. Install Frontend Dependencies
```bash
cd ../client
npm install
```

### 4. Environment Setup

Create a `.env` file in the `server` directory:
```
MONGODB_URI=mongodb://localhost:27017/portfolio
PORT=5000
NODE_ENV=development
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
```

### 5. Run the Project

**Terminal 1 - Start Backend:**
```bash
cd server
npm start
```

**Terminal 2 - Start Frontend:**
```bash
cd client
npm start
```

The application will be available at `http://localhost:3000`

## API Endpoints

- `GET /api/projects` - Get all projects
- `POST /api/projects` - Create new project (admin)
- `PUT /api/projects/:id` - Update project (admin)
- `DELETE /api/projects/:id` - Delete project (admin)
- `POST /api/contact` - Send contact message
- `GET /api/about` - Get about information

## Tech Stack

**Frontend:**
- React 18+
- React Router v6
- Axios
- Tailwind CSS

**Backend:**
- Node.js
- Express.js
- MongoDB & Mongoose
- CORS
- Dotenv

## Future Enhancements

- Add authentication system
- Blog section
- Dark mode toggle
- Analytics integration
- Project filtering by technology

## License

MIT
