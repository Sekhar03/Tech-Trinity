require('dotenv').config();
const bodyParser = require("body-parser");
const express = require("express");
const bcrypt = require("bcrypt");
const md5 = require('md5');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const ejs = require("ejs");
const mongoose = require("mongoose");
const session = require("express-session");
const passport = require("passport");
const passportLocalMongoose = require("passport-local-mongoose");
const http = require('http');

const app = express();
const server = http.createServer(app);
const PORT = process.env.PORT || 3000;

// Security middleware
app.use(helmet({
    contentSecurityPolicy: {
        directives: {
            defaultSrc: ["'self'"],
            styleSrc: ["'self'", "'unsafe-inline'", "https://fonts.googleapis.com"],
            fontSrc: ["'self'", "https://fonts.gstatic.com", "https://kit.fontawesome.com"],
            scriptSrc: ["'self'", "'unsafe-inline'", "https://kit.fontawesome.com"],
            imgSrc: ["'self'", "data:", "https:"],
        },
    },
}));

// Rate limiting
const limiter = rateLimit({
    windowMs: parseInt(process.env.RATE_LIMIT_WINDOW_MS) || 15 * 60 * 1000, // 15 minutes
    max: parseInt(process.env.RATE_LIMIT_MAX_REQUESTS) || 100, // limit each IP to 100 requests per windowMs
    message: 'Too many requests from this IP, please try again later.',
    standardHeaders: true,
    legacyHeaders: false,
});

app.use('/api/', limiter);

// View engine and middleware
app.set('view engine', 'ejs');
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json({ limit: '10mb' }));

// Static files
app.use(express.static('public'));

// Session configuration
app.use(session({
    secret: process.env.SESSION_SECRET || 'fallback-secret-key',
    resave: false,
    saveUninitialized: false,
    cookie: {
        secure: process.env.NODE_ENV === 'production',
        maxAge: 24 * 60 * 60 * 1000 // 24 hours
    }
}));

// Passport configuration
app.use(passport.initialize());
app.use(passport.session());

// Database connection
const connectDB = async () => {
    try {
        const mongoURI = process.env.MONGODB_URI || "mongodb://localhost:27017/careercompassDb";
        await mongoose.connect(mongoURI);
        console.log('✅ Connected to MongoDB');
        
        // Handle connection events
        mongoose.connection.on('error', (err) => {
            console.error('MongoDB connection error:', err);
        });
        
        mongoose.connection.on('disconnected', () => {
            console.log('MongoDB disconnected');
        });
        
        // Graceful shutdown
        process.on('SIGINT', async () => {
            await mongoose.connection.close();
            console.log('MongoDB connection closed through app termination');
            process.exit(0);
        });
        
    } catch (error) {
        console.error('Database connection failed:', error.message);
        process.exit(1);
    }
};

// Connect to database
connectDB();

const studentSchema = new mongoose.Schema({
    username:String,
    name:String,
    email: String,
    password: String,
    secret:String
});
const adminSchema = new mongoose.Schema({
    name:String,
    email: String,
    password: String,
    secret:String
});

studentSchema.plugin(passportLocalMongoose);

const Student = new mongoose.model("Student", studentSchema);
const Admin = new mongoose.model("Admin", adminSchema);

passport.use(Student.createStrategy());
passport.serializeUser(Student.serializeUser());
passport.deserializeUser(Student.deserializeUser());

app.get("/", function (req, res) {
    res.render("index");
});
app.get("/about", function (req, res) {
    res.render("about");
});
app.get("/login", function (req, res) {
    res.render("login");
});
app.get("/course", function (req, res) {
    res.render("course");
});
app.get("/class7", function (req, res) {
    res.render("class7th");
});
app.get("/class6", function (req, res) {
    res.render("class6th");
});
app.get("/register", function (req, res) {
    res.render("login");
});
app.get("/contact", function (req, res) {
    res.render("contact");
});
app.get("/loginAsAdmin", function (req, res) {
    res.render("adminLogin");
});
app.get("/submit", function (req, res) {
    if (req.isAuthenticated()){
        res.render("submit");
      } else {
        res.redirect("/login");
      }
});
app.get("/logout", function (req, res) {
    req.logout(function(err){
        if(err){
            console.log(err);
        }else{
            res.redirect("course");
        }
        
    });
});
app.get("/community", function (req, res) {
    if (req.isAuthenticated()){
        res.render("community");
      } else {
        res.redirect("/login");
      }
    
});

app.post("/register", async function (req, res) {
    try {
        const { name, email, password } = req.body;
        
        // Input validation
        if (!name || name.trim() === '') {
            return res.status(400).render("login", { error: "Name cannot be empty" });
        }
        
        if (!email || email.trim() === '') {
            return res.status(400).render("login", { error: "Email cannot be empty" });
        }
        
        if (!password || password.length < 6) {
            return res.status(400).render("login", { error: "Password must be at least 6 characters" });
        }

        // Email validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).render("login", { error: "Invalid email format" });
        }

        // Check if user already exists
        const existingUser = await Student.findOne({ email: email.trim() });
        if (existingUser) {
            return res.status(400).render("login", { error: "Email already exists" });
        }

        // Hash password
        const saltRounds = parseInt(process.env.BCRYPT_SALT_ROUNDS) || 12;
        const hash = await bcrypt.hash(password, saltRounds);

        // Create new user
        const currentTime = Date.now();
        const newStudent = new Student({
            username: currentTime.toString(),
            name: name.trim(),
            email: email.trim().toLowerCase(),
            password: hash
        });

        await newStudent.save();
        console.log(`✅ New user registered: ${email}`);
        res.render("login", { success: "Registration successful! Please login." });
        
    } catch (error) {
        console.error('Registration error:', error);
        res.status(500).render("login", { error: "Registration failed. Please try again." });
    }
});

app.post("/login", async function (req, res) {
    try {
        const { username, password } = req.body;
        
        // Input validation
        if (!username || !password) {
            return res.status(400).render("login", { error: "Email and password are required" });
        }

        // Find user
        const foundStudent = await Student.findOne({ email: username.trim().toLowerCase() });
        
        if (!foundStudent) {
            return res.status(401).render("login", { error: "Invalid email or password" });
        }

        // Compare password
        const result = await bcrypt.compare(password, foundStudent.password);
        
        if (result) {
            console.log(`✅ User logged in: ${foundStudent.email}`);
            req.login(foundStudent, (err) => {
                if (err) {
                    console.error('Login error:', err);
                    return res.status(500).render("login", { error: "Login failed" });
                }
                res.render("community", { yourName: foundStudent.name });
            });
        } else {
            res.status(401).render("login", { error: "Invalid email or password" });
        }
        
    } catch (error) {
        console.error('Login error:', error);
        res.status(500).render("login", { error: "Login failed. Please try again." });
    }
});

app.post("/adminLogin", async function (req, res) {
    try {
        const { username, password } = req.body;
        
        // Input validation
        if (!username || !password) {
            return res.status(400).render("adminLogin", { error: "Email and password are required" });
        }

        // Find admin
        const foundAdmin = await Admin.findOne({ email: username.trim().toLowerCase() });
        
        if (!foundAdmin) {
            return res.status(401).render("adminLogin", { error: "Invalid credentials" });
        }

        // Compare password (using MD5 for backward compatibility)
        const hashedPassword = md5(password);
        
        if (foundAdmin.password === hashedPassword) {
            console.log(`✅ Admin logged in: ${foundAdmin.email}`);
            req.login(foundAdmin, (err) => {
                if (err) {
                    console.error('Admin login error:', err);
                    return res.status(500).render("adminLogin", { error: "Login failed" });
                }
                res.render("community", { yourName: foundAdmin.name, isAdmin: true });
            });
        } else {
            res.status(401).render("adminLogin", { error: "Invalid credentials" });
        }
        
    } catch (error) {
        console.error('Admin login error:', error);
        res.status(500).render("adminLogin", { error: "Login failed. Please try again." });
    }
});

// Socket.io setup
const io = require('socket.io')(server, {
    cors: {
        origin: process.env.NODE_ENV === 'production' ? false : ["http://localhost:3000"],
        methods: ["GET", "POST"]
    }
});

io.on('connection', (socket) => {
    console.log('User connected:', socket.id);
    
    socket.on('joinCommunity', (userData) => {
        socket.join('community');
        socket.to('community').emit('userJoined', userData);
        console.log('User joined community:', userData);
    });
    
    socket.on('message', (data) => {
        io.to('community').emit('message', data);
        console.log('Message sent:', data);
    });
    
    socket.on('disconnect', () => {
        console.log('User disconnected:', socket.id);
        socket.to('community').emit('userLeft', socket.id);
    });
});

// Start server
server.listen(PORT, () => {
    console.log(`🚀 Career Compass server running on port ${PORT}`);
    console.log(`🌍 Environment: ${process.env.NODE_ENV || 'development'}`);
    console.log(`📱 Access at: http://localhost:${PORT}`);
});
