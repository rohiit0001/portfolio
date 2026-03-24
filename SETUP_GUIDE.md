# MERN Portfolio - Setup & Installation Guide

Welcome to your MERN Stack Portfolio! This guide will help you get started quickly.

## Quick Start

### Prerequisites
- Node.js (v14 or higher)
- npm (comes with Node.js)
- MongoDB (local or cloud)
- Git

### Step 1: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 2: Install Frontend Dependencies

```bash
cd ../client
npm install
```

### Step 3: Configure Environment Variables

Create `.env` file in the `server` directory:

```
MONGODB_URI=mongodb://localhost:27017/portfolio
PORT=5000
NODE_ENV=development
SMTP_USER=your_email@gmail.com
SMTP_PASS=your_app_password
CLIENT_URL=http://localhost:3000
```

### Step 4: Run MongoDB

**Local MongoDB:**
```bash
mongod
```

**Or use MongoDB Atlas:**
- Create account at https://www.mongodb.com/cloud/atlas
- Create a cluster
- Copy connection string and use it in MONGODB_URI

### Step 5: Start the Application

**Terminal 1 - Backend:**
```bash
cd server
npm start
# or npm run dev (with nodemon)
```

**Terminal 2 - Frontend:**
```bash
cd client
npm start
```

The app will open at `http://localhost:3000`

## Customizing Your Portfolio

### 1. Update Personal Information

**In [Home.js](client/src/pages/Home.js):**
- Change "Your Name" to your actual name
- Update the description and university

**In [About.js](client/src/pages/About.js):**
- Update your bio
- Add your education details
- Modify the timeline with your experience

**In [Contact.js](client/src/pages/Contact.js):**
- Add your email and phone
- Update social media links
- Change location

### 2. Add Your Projects

**Add sample project data in [Projects.js](client/src/pages/Projects.js):**
```javascript
{
  title: 'Your Project Name',
  description: 'Project description',
  technologies: ['React', 'Node.js'],
  gitHubUrl: 'https://github.com/yourusername/project',
  liveUrl: 'https://project-live-url.com',
  featured: true
}
```

### 3. Update Styling

- **Global styles:** [index.css](client/src/index.css)
- **Component styles:** Check `.css` file for each component
- **Colors:** Main gradient colors are `#667eea` and `#764ba2`

### 4. Email Configuration

To enable email notifications on contact form:

1. **Gmail Setup:**
   - Enable 2-factor authentication
   - Generate app password: https://myaccount.google.com/apppasswords
   - Use app password in `.env` as `SMTP_PASS`

2. **Alternative Email Services:**
   - Update `nodemailer` configuration in [messageController.js](server/controllers/messageController.js)

## API Endpoints

### Projects
- `GET /api/projects` - Get all projects
- `GET /api/projects/featured` - Get featured projects
- `GET /api/projects/:id` - Get single project
- `POST /api/projects` - Create project (admin)
- `PUT /api/projects/:id` - Update project (admin)
- `DELETE /api/projects/:id` - Delete project (admin)

### Messages
- `POST /api/messages` - Send contact message
- `GET /api/messages` - Get all messages (admin)
- `PUT /api/messages/:id/read` - Mark message as read
- `DELETE /api/messages/:id` - Delete message

## Deployment

### Deploy Frontend (Vercel)

```bash
npm install -g vercel
vercel
```

### Deploy Backend (Heroku)

```bash
npm install -g heroku
heroku login
heroku create portfolio-backend
git push heroku main
```

### Deploy Database (MongoDB Atlas)

1. Go to https://www.mongodb.com/cloud/atlas
2. Create free tier cluster
3. Use connection string in production `.env`

## File Structure

```
portfolio/
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navigation.js
│   │   │   ├── Footer.js
│   │   │   └── (component styles)
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── About.js
│   │   │   ├── Projects.js
│   │   │   ├── Contact.js
│   │   │   └── (page styles)
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   └── .gitignore
│
├── server/
│   ├── models/
│   │   ├── Project.js
│   │   └── Message.js
│   ├── controllers/
│   │   ├── projectController.js
│   │   └── messageController.js
│   ├── routes/
│   │   ├── projectRoutes.js
│   │   └── messageRoutes.js
│   ├── server.js
│   ├── package.json
│   ├── .env.example
│   └── .gitignore
│
└── README.md
```

## Troubleshooting

### MongoDB Connection Error
- Ensure MongoDB is running locally or MongoDB Atlas connection string is correct
- Check MONGODB_URI in .env file

### CORS Error
- Verify CLIENT_URL in server .env matches your frontend URL
- Ensure backend is running on correct PORT

### Port Already in Use
- Change PORT in .env (default: 5000)
- Or kill process: `lsof -ti:5000 | xargs kill -9`

### Email Not Sending
- Verify SMTP credentials are correct
- For Gmail, use app password not account password
- Check email address format

## Next Steps

1. **Personalize Everything** - Add your actual content
2. **Add More Projects** - Keep portfolio updated
3. **Implement Authentication** - Protect admin routes
4. **Add Blog Section** - Share your knowledge
5. **Optimize Performance** - Add lazy loading, caching
6. **Deploy Live** - Make it accessible online

## Resources

- [React Documentation](https://react.dev)
- [Node.js & Express](https://nodejs.org/)
- [MongoDB](https://docs.mongodb.com/)
- [React Router](https://reactrouter.com/)

## Support

For issues or questions:
- Check existing issues on GitHub
- Read error messages carefully
- Test APIs with Postman
- Use browser DevTools for frontend debugging

Happy coding! 🚀
