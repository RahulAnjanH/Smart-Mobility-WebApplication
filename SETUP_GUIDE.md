# Smart Mobility Web Application - Setup Guide

## 🔒 Security Assessment

### ✅ **SAFE TO RUN** - Security Analysis

The codebase appears **safe to run** with the following observations:

#### **Positive Security Practices:**
1. ✅ **Password Security**: Uses `bcrypt` for password hashing (10 salt rounds)
2. ✅ **JWT Authentication**: Implements JSON Web Tokens for authentication
3. ✅ **Environment Variables**: Sensitive data stored in `.env` files (not hardcoded)
4. ✅ **No Dangerous Code**: No `eval()`, `exec()`, or `child_process` calls found
5. ✅ **Standard Libraries**: Uses well-known, maintained npm packages
6. ✅ **File Upload**: Uses `multer` with memory storage (safe for small files)

#### **Security Considerations for Production:**
1. ⚠️ **CORS Configuration**: Currently allows all origins (`app.use(cors())`). Consider restricting in production.
2. ⚠️ **Route Protection**: Some routes may need authentication middleware. Review route protection.
3. ⚠️ **File Upload Limits**: No file size limits visible. Consider adding limits for production.
4. ⚠️ **Environment Variables**: Ensure `.env` files are properly configured and not committed to git.

---

## 📋 Prerequisites

Before running the application, ensure you have:

- **Node.js** (v14 or higher recommended)
- **npm** (comes with Node.js)
- **MongoDB** (local installation or MongoDB Atlas connection string)
- **Firebase Account** (for Firebase features - optional if not using Firebase)

---

## 🚀 Setup Instructions

### Step 1: Install Backend Dependencies

```bash
cd server
npm install
```

### Step 2: Configure Backend Environment Variables

Create a `.env` file in the `server` directory with the following variables:

```env
# Server Configuration
PORT=5000

# MongoDB Connection
MONGODB_URI=mongodb://localhost:27017/smart-mobility
# OR for MongoDB Atlas:
# MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/smart-mobility

# JWT Secret (generate a strong random string)
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Firebase Configuration (if using Firebase)
FIREBASE_API_KEY=your-firebase-api-key
FIREBASE_AUTH_DOMAIN=your-project.firebaseapp.com
FIREBASE_PROJECT_ID=your-project-id
FIREBASE_STORAGE_BUCKET=your-project.appspot.com
FIREBASE_MESSAGING_SENDER_ID=your-sender-id
FIREBASE_APP_ID=your-app-id
FIREBASE_MEASUREMENT_ID=your-measurement-id
```

**Important**: 
- Replace all placeholder values with your actual credentials
- Never commit the `.env` file to version control
- Generate a strong `JWT_SECRET` (e.g., use `openssl rand -base64 32`)

### Step 3: Install Frontend Dependencies

```bash
cd ../client
npm install
```

### Step 4: Build Tailwind CSS (if needed)

```bash
cd client
npm run build:css
```

### Step 5: Start MongoDB

**Option A: Local MongoDB**
```bash
# Windows (if MongoDB is installed as a service, it should start automatically)
# Or start manually:
mongod
```

**Option B: MongoDB Atlas (Cloud)**
- Use the connection string from MongoDB Atlas in your `.env` file
- No local MongoDB installation needed

### Step 6: Start the Backend Server

```bash
cd server
npm start
```

Or for development with auto-reload:
```bash
npm run dev
```

The backend should start on `http://localhost:5000` (or the port specified in your `.env` file).

### Step 7: Start the Frontend Development Server

Open a **new terminal** and run:

```bash
cd client
npm start
```

The frontend should start on `http://localhost:3000` and automatically open in your browser.

---

## 🧪 Verify Installation

1. **Backend**: Check `http://localhost:5000` - you should see the server running (may show an error page, which is normal if no root route is defined)
2. **Frontend**: Check `http://localhost:3000` - you should see the landing page
3. **Database**: Check MongoDB connection in backend console logs

---

## 📝 Common Issues & Solutions

### Issue: MongoDB Connection Error
**Solution**: 
- Ensure MongoDB is running locally, OR
- Verify your MongoDB Atlas connection string in `.env`
- Check network connectivity

### Issue: Port Already in Use
**Solution**: 
- Change the `PORT` in `.env` file, OR
- Kill the process using the port:
  - Windows: `netstat -ano | findstr :5000` then `taskkill /PID <pid> /F`
  - Mac/Linux: `lsof -ti:5000 | xargs kill`

### Issue: Module Not Found
**Solution**: 
- Delete `node_modules` and `package-lock.json`
- Run `npm install` again

### Issue: Tailwind CSS Not Working
**Solution**: 
- Run `npm run build:css` in the client directory
- Ensure PostCSS is properly configured

### Issue: CORS Errors
**Solution**: 
- Ensure backend is running on the correct port
- Check that `cors` middleware is enabled in `server.js`

---

## 🔧 Development Tips

1. **Backend Development**: Use `npm run dev` for auto-reload with nodemon
2. **Frontend Development**: React's dev server has hot-reload enabled by default
3. **API Testing**: Use Postman or similar tools to test backend endpoints
4. **Database**: Use MongoDB Compass or similar tools to view database contents

---

## 📁 Project Structure

```
Smart-Mobility-WebApplication/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── pages/         # Page components
│   │   └── App.jsx        # Main app component
│   └── package.json
├── server/                 # Express backend
│   ├── controllers/        # Route controllers
│   ├── models/            # Mongoose models
│   ├── routes/            # API routes
│   ├── config/            # Configuration files
│   ├── server.js          # Main server file
│   └── package.json
└── SETUP_GUIDE.md         # This file
```

---

## 🛡️ Security Recommendations for Production

1. **Add Authentication Middleware**: Protect routes that require authentication
2. **Restrict CORS**: Configure CORS to only allow your frontend domain
3. **Add Rate Limiting**: Prevent brute force attacks
4. **File Upload Validation**: Add file type and size validation
5. **Input Validation**: Add validation middleware (e.g., `express-validator`)
6. **HTTPS**: Use HTTPS in production
7. **Environment Variables**: Use a secrets management service in production

---

## 📞 Support

If you encounter issues:
1. Check the console logs for error messages
2. Verify all environment variables are set correctly
3. Ensure all dependencies are installed
4. Check that MongoDB is running and accessible

---

**Last Updated**: Based on current codebase analysis
**Status**: ✅ Safe to run in development environment

