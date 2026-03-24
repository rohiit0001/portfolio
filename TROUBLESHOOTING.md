# 🔧 Troubleshooting Guide

## Problems & Solutions

### ❌ MongoDB Connection Issues

**Problem:** `MongooseError: connect ECONNREFUSED 127.0.0.1:27017`

**Solutions:**
1. **Start MongoDB locally:**
   ```bash
   mongod
   ```
   Windows: Search "Services" → Find MongoDB → Start

2. **Or use MongoDB Atlas:**
   - Go to https://www.mongodb.com/cloud/atlas
   - Create free account
   - Create cluster
   - Get connection string
   - Update `.env` with connection string

3. **Check MongoDB is running:**
   ```bash
   mongo --version
   ```

---

### ❌ Port Already in Use

**Problem:** `Error: listen EADDRINUSE: address already in use :::5000`

**Solutions:**

**Windows:**
```powershell
# Find process on port 5000
netstat -ano | findstr :5000

# Kill the process (replace PID with actual process ID)
taskkill /PID 12345 /F

# Or change port in .env
PORT=5001
```

**Mac/Linux:**
```bash
# Kill process on port 5000
lsof -ti:5000 | xargs kill -9

# Or change port in .env
PORT=5001
```

---

### ❌ npm Install Fails

**Problem:** Various npm error messages

**Solutions:**
```bash
# Clear npm cache
npm cache clean --force

# Remove node_modules and package-lock
rm -rf node_modules package-lock.json

# Try installing again
npm install
```

---

### ❌ CORS Error in Console

**Problem:** `Access to XMLHttpRequest blocked by CORS`

**Solutions:**
1. **Check CORS is enabled in server.js:**
   ```javascript
   app.use(cors({
     origin: process.env.CLIENT_URL || 'http://localhost:3000',
     credentials: true,
   }));
   ```

2. **Check CLIENT_URL in .env matches your frontend:**
   ```
   CLIENT_URL=http://localhost:3000
   ```

3. **Restart backend server**

---

### ❌ Contact Form Not Sending Emails

**Problem:** Form submits but no email received

**Solutions:**
1. **Check Gmail setup:**
   - Visit https://myaccount.google.com/apppasswords
   - Make sure 2-factor authentication is ON
   - Generate new "App password"
   - Copy the 16-character password

2. **Update .env with correct credentials:**
   ```
   SMTP_USER=your.email@gmail.com
   SMTP_PASS=xxxx xxxx xxxx xxxx
   ```

3. **Restart backend server**

4. **Test with console logs:**
   Add to `messageController.js`:
   ```javascript
   console.log('Email config:', {
     user: process.env.SMTP_USER,
     pass: process.env.SMTP_PASS ? '****' : 'NOT SET'
   });
   ```

5. **Check spam folder** - Emails might be there

6. **Alternative:** Use different email service
   - SendGrid
   - Mailgun
   - AWS SES

---

### ❌ Frontend Won't Load (Blank Page)

**Problem:** Page loads but shows blank/white screen

**Solutions:**
1. **Check browser console for errors:**
   - Open DevTools (F12 or Ctrl+Shift+I)
   - Check Console tab for error messages
   - Check Network tab for failed requests

2. **Check React is running:**
   ```bash
   # Terminal should show:
   # Compiled successfully!
   # Listening on http://localhost:3000
   ```

3. **Clear browser cache:**
   - Hard refresh: `Ctrl+Shift+R` (or Cmd+Shift+R)
   - Clear cache in DevTools

4. **Check all routes are imported:**
   In `App.js`, verify:
   ```javascript
   import Home from './pages/Home';
   import About from './pages/About';
   import Projects from './pages/Projects';
   import Contact from './pages/Contact';
   ```

---

### ❌ API Endpoint Returns Error

**Problem:** `404 Not Found` or `500 Error`

**Solutions:**
1. **Test with Postman:**
   - Download https://www.postman.com/
   - Create new request
   - Test GET /api/projects
   - Check response

2. **Check backend is running:**
   - Terminal should show `Server running on port 5000`

3. **Check MongoDB is connected:**
   - Terminal should show `MongoDB connected successfully`

4. **Verify route exists in routes file**

5. **Check request URL matches backend port:**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:5000/api/...

---

### ❌ Projects Not Showing

**Problem:** Projects page is empty

**Solutions:**
1. **Check MongoDB has data:**
   ```bash
   mongo
   use portfolio
   db.projects.find()
   ```

2. **Add sample projects manually:**
   - Either through MongoDB compass/Robo 3T
   - Or submit through API using Postman
   - Or use the hardcoded sample data in Projects.js

3. **Check Projects.js is fetching data:**
   ```javascript
   // Should see console logs:
   useEffect(() => {
     console.log('Fetching projects...');
     // ...
   }, []);
   ```

---

### ❌ Styling Not Showing

**Problem:** Page looks unstyled/broken

**Solutions:**
1. **Check CSS files are imported:**
   ```javascript
   import './Home.css';
   ```

2. **Hard refresh browser:**
   - Ctrl+Shift+R (Windows)
   - Cmd+Shift+R (Mac)

3. **Check file names match exactly:**
   - Case-sensitive on Mac/Linux!
   - Home.js → Home.css
   - Contact.js → Contact.css

4. **Check CSS syntax:**
   - Look for unclosed brackets
   - Invalid property values
   - Missing semicolons

---

### ❌ Build Errors

**Problem:** `npm run build` fails

**Solutions:**
```bash
# Check React version compatibility
npm list react

# Update npm
npm install -g npm@latest

# Update dependencies
npm update

# Or reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

### ❌ Navigation Links Not Working

**Problem:** Clicking links doesn't navigate to pages

**Solutions:**
1. **Check routes in App.js:**
   ```javascript
   <Routes>
     <Route path="/" element={<Home />} />
     <Route path="/about" element={<About />} />
     <Route path="/projects" element={<Projects />} />
     <Route path="/contact" element={<Contact />} />
   </Routes>
   ```

2. **Check Link paths match:**
   ```javascript
   <Link to="/">Home</Link>
   <Link to="/about">About</Link>
   ```

3. **Check React Router is installed:**
   ```bash
   npm list react-router-dom
   ```

---

### ❌ Images Not Loading

**Problem:** Project images show as broken

**Solutions:**
1. **Place images in public folder:**
   ```
   client/public/images/project1.jpg
   ```

2. **Reference correctly:**
   ```javascript
   image: '/images/project1.jpg'
   ```
   (Not: './images/...' or 'src/...')

3. **Check file name case sensitivity**

4. **Supported formats:** jpg, png, gif, webp

---

### ❌ Changes Not Reflecting

**Problem:** You made changes but don't see them

**Solutions:**
1. **Hard refresh browser:**
   - Ctrl+Shift+R (Windows)
   - Cmd+Shift+R (Mac)
   - Or open DevTools → Settings → Disable cache while DevTools is open

2. **Restart development server:**
   ```bash
   # Stop with Ctrl+C
   # Then restart
   npm start
   ```

3. **Check you saved the file:**
   - Look for dot indicator on file tab in VS Code

---

### ❌ Error After Deployment

**Problem:** Works locally but not on deployed site

**Solutions:**
1. **Check environment variables:**
   - Add all `.env` variables to deployment platform
   - Vercel Settings → Environment Variables
   - Render Environment → Secrets

2. **Check API endpoints:**
   - Frontend needs to connect to deployed backend URL
   - Not localhost:5000

3. **Check CORS settings:**
   ```javascript
   origin: 'https://your-deployed-frontend.com'
   ```

4. **Check logs:**
   - Vercel dashboard
   - Render logs
   - Browser DevTools

---

## 📊 Common Error Messages

| Error | Meaning | Fix |
|-------|---------|-----|
| ECONNREFUSED | MongoDB not running | Start MongoDB |
| EADDRINUSE | Port in use | Change port or kill process |
| SyntaxError | Code error | Check file for typos |
| ModuleNotFoundError | Missing import | Check import paths |
| 404 Not Found | Route doesn't exist | Check routes in code |
| 500 Internal Error | Server error | Check server logs |
| CORSError | Frontend-backend mismatch | Check CORS config |
| SMTP Error | Email config wrong | Check Gmail app password |

---

## 🆘 Getting Help

1. **Check Browser Console:** F12 → Console tab
2. **Check Terminal:** Look for error messages
3. **Read Error Message:** Usually tells you what's wrong
4. **Google the Error:** Most likely someone had same issue
5. **Stack Overflow:** Search error message
6. **Documentation:** react.dev, nodejs.org

---

## 💡 Pro Tips

- **Use Postman** to test API before using in frontend
- **Enable "Auto-save"** in VS Code
- **Use VSCode REST Client** extension
- **Check package.json** for correct dependencies
- **Use Git** to track changes
- **Commit before big changes** so you can revert

---

Last updated: March 2026
Covered most common issues! 🎯
