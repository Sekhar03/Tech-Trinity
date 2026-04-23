# Career Compass - Comprehensive Career Guidance Platform

A modern career guidance platform designed to help students make informed decisions about their educational and professional paths. This platform provides personalized career recommendations, course information, and community support.

## 🎯 Features

### Core Functionality
- **User Authentication**: Secure registration and login system for students and admins
- **Career Assessment**: Personalized career recommendations based on interests and skills
- **Course Information**: Detailed information about various educational paths
- **Class-Specific Content**: Tailored content for 6th and 7th grade students
- **Community Forum**: Real-time chat and discussion platform
- **Admin Dashboard**: Administrative controls for content management

### Technical Features
- **Real-time Communication**: Socket.io powered community chat
- **Secure Authentication**: Bcrypt password hashing and session management
- **Responsive Design**: Mobile-friendly interface
- **Input Validation**: Comprehensive form validation
- **Rate Limiting**: Protection against brute force attacks
- **Security Headers**: Helmet.js for enhanced security

## 🛠️ Technology Stack

### Backend
- **Node.js**: Runtime environment
- **Express.js**: Web framework
- **MongoDB**: NoSQL database with Mongoose ODM
- **Socket.io**: Real-time communication
- **Passport.js**: Authentication middleware
- **bcryptjs**: Password hashing
- **Helmet.js**: Security middleware
- **express-rate-limit**: Rate limiting protection

### Frontend
- **EJS**: Template engine for server-side rendering
- **Bootstrap**: Responsive CSS framework
- **Font Awesome**: Icon library
- **JavaScript**: Client-side interactions

### Database
- **MongoDB**: Document-based database
- **Mongoose**: Object Data Modeling for Node.js

## 📦 Installation

### Prerequisites
- Node.js 14.0 or higher
- MongoDB 4.4 or higher
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "Tech Trinity/Career compass"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env
   ```
   
   Edit `.env` file with your configuration:
   ```env
   PORT=3000
   NODE_ENV=development
   MONGODB_URI=mongodb://localhost:27017/careercompassDb
   SESSION_SECRET=your-super-secret-session-key
   BCRYPT_SALT_ROUNDS=12
   RATE_LIMIT_WINDOW_MS=900000
   RATE_LIMIT_MAX_REQUESTS=100
   ```

4. **Start MongoDB**
   ```bash
   # For local MongoDB
   mongod
   
   # Or use MongoDB Atlas
   # Update MONGODB_URI in .env with your Atlas connection string
   ```

5. **Run the application**
   ```bash
   # Development mode
   npm run dev
   
   # Production mode
   npm start
   ```

## 🌐 Access Points

### Main Application
- **Home Page**: http://localhost:3000
- **Login/Register**: http://localhost:3000/login
- **Courses**: http://localhost:3000/course
- **Community**: http://localhost:3000/community (requires login)
- **Admin Login**: http://localhost:3000/loginAsAdmin

### Class-Specific Pages
- **6th Grade**: http://localhost:3000/class6
- **7th Grade**: http://localhost:3000/class7

### Additional Pages
- **About**: http://localhost:3000/about
- **Contact**: http://localhost:3000/contact
- **Submit Content**: http://localhost:3000/submit (requires login)

## 📁 Project Structure

```
Career compass/
├── app.js                    # Main application file
├── package.json              # Dependencies and scripts
├── .env.example              # Environment variables template
├── public/                   # Static assets
│   ├── css/                 # Stylesheets
│   ├── js/                  # Client-side JavaScript
│   └── images/              # Images and assets
├── views/                   # EJS templates
│   ├── index.ejs            # Home page
│   ├── login.ejs            # Login/Register form
│   ├── community.ejs        # Community chat
│   ├── course.ejs           # Course information
│   ├── class6th.ejs         # 6th grade content
│   ├── class7th.ejs         # 7th grade content
│   └── ...                  # Other view templates
└── README.md                # This file
```

## 🔧 Configuration

### Environment Variables
- `PORT`: Server port (default: 3000)
- `NODE_ENV`: Environment mode (development/production)
- `MONGODB_URI`: MongoDB connection string
- `SESSION_SECRET`: Secret key for sessions
- `BCRYPT_SALT_ROUNDS`: Password hashing rounds (default: 12)
- `RATE_LIMIT_WINDOW_MS`: Rate limiting window in milliseconds
- `RATE_LIMIT_MAX_REQUESTS`: Max requests per window

### Database Models

#### Student Model
```javascript
{
  username: String,
  name: String,
  email: String,
  password: String, // Hashed
  secret: String
}
```

#### Admin Model
```javascript
{
  name: String,
  email: String,
  password: String, // MD5 hashed (legacy)
  secret: String
}
```

## 🔐 Security Features

### Authentication & Authorization
- **Password Hashing**: bcrypt with configurable salt rounds
- **Session Management**: Secure session cookies
- **Input Validation**: Comprehensive form validation
- **Rate Limiting**: Protection against brute force attacks

### Security Headers
- **Helmet.js**: Security headers for XSS protection
- **CSP**: Content Security Policy configuration
- **CORS**: Cross-Origin Resource Sharing controls

### Data Protection
- **Input Sanitization**: All user inputs sanitized
- **SQL Injection Prevention**: NoSQL injection protection
- **XSS Protection**: Output encoding and CSP

## 🚀 API Endpoints

### Authentication Routes
- `GET /login` - Login page
- `POST /login` - User login
- `POST /register` - User registration
- `GET /loginAsAdmin` - Admin login page
- `POST /adminLogin` - Admin login
- `GET /logout` - User logout

### Content Routes
- `GET /` - Home page
- `GET /about` - About page
- `GET /course` - Course information
- `GET /class6` - 6th grade content
- `GET /class7` - 7th grade content
- `GET /contact` - Contact page
- `GET /submit` - Content submission (protected)

### Community Features
- `GET /community` - Community forum (protected)
- Socket.io events for real-time chat

## 💬 Real-time Features

### Socket.io Events
- `connection` - User connects to chat
- `joinCommunity` - User joins community room
- `message` - Send/receive messages
- `disconnect` - User leaves chat

### Chat Features
- **Real-time Messaging**: Instant message delivery
- **User Presence**: See who's online
- **Community Room**: All users in shared chat
- **Message History**: Persistent chat storage

## 🎨 UI/UX Features

### Design Elements
- **Responsive Layout**: Mobile-first design approach
- **Modern UI**: Clean, professional interface
- **Interactive Elements**: Hover effects and transitions
- **Accessibility**: Semantic HTML5 structure

### User Experience
- **Intuitive Navigation**: Clear menu structure
- **Form Validation**: Real-time feedback
- **Loading States**: Smooth transitions
- **Error Handling**: User-friendly error messages

## 📊 Performance

### Optimization Features
- **Rate Limiting**: Prevents abuse
- **Input Validation**: Reduces server load
- **Error Handling**: Graceful error recovery
- **Session Management**: Efficient session handling

### Monitoring
- **Console Logging**: Comprehensive logging
- **Error Tracking**: Detailed error logs
- **Connection Monitoring**: Database and socket status

## 🔄 Development Workflow

### Development Mode
```bash
npm run dev
```
- Uses nodemon for auto-restart
- Detailed error logging
- Development-specific configurations

### Production Mode
```bash
npm start
```
- Optimized for production
- Security headers enabled
- Performance optimizations

## 🧪 Testing

### Manual Testing Checklist
- [ ] User registration works
- [ ] User login works
- [ ] Admin login works
- [ ] Community chat functions
- [ ] Form validation works
- [ ] Mobile responsive design
- [ ] Error handling works

### Automated Testing (Future)
- Unit tests for authentication
- Integration tests for API
- End-to-end tests for UI

## 🚀 Deployment

### Production Setup
1. Set `NODE_ENV=production`
2. Configure production database
3. Set strong session secret
4. Enable HTTPS (reverse proxy)
5. Configure firewall rules

### Environment Setup
```bash
export NODE_ENV=production
export PORT=80
export MONGODB_URI=mongodb+srv://user:pass@host/db
export SESSION_SECRET=strong-production-secret
```

## 🤝 Contributing

### Development Guidelines
1. Fork the repository
2. Create feature branch
3. Make your changes
4. Test thoroughly
5. Submit pull request

### Code Standards
- **JavaScript**: Follow ES6+ standards
- **EJS**: Clean template syntax
- **CSS**: Use BEM methodology
- **Security**: Always validate inputs

## 📝 License

This project is licensed under ISC License.

## 📞 Support

### For Issues
- Report bugs via GitHub issues
- Include steps to reproduce
- Provide environment details

### For Questions
- Check documentation first
- Review existing issues
- Contact development team

---

## 🎯 Future Enhancements

### Planned Features
- **Career Assessment Tests**: Psychometric tests for career matching
- **Mentorship Program**: Connect students with professionals
- **Course Recommendations**: AI-powered course suggestions
- **Progress Tracking**: Student progress monitoring
- **Mobile Application**: Native mobile apps
- **Email Notifications**: Automated email alerts

### Technical Improvements
- **API Documentation**: Comprehensive API docs
- **Database Optimization**: Query performance improvements
- **Caching Strategy**: Redis for session storage
- **Load Balancing**: Multiple server support

## 📈 Analytics & Monitoring

### User Metrics
- Registration conversion rates
- Login frequency analysis
- Course engagement tracking
- Community activity monitoring

### Performance Metrics
- Response time monitoring
- Error rate tracking
- Database performance analysis
- Server resource usage

---

**Note**: This platform is designed for educational purposes and focuses on providing valuable career guidance to students. All data is handled securely and user privacy is prioritized.
