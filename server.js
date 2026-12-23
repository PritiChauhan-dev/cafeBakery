
const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');
const inquiryRoutes = require('./routes/inquiryRoutes')
const adminRoutes = require('./routes/adminRoutes');

// Load environment variables
dotenv.config();

// Create Express application
const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use('/api/inquiries', inquiryRoutes);
app.use('/api/admin', adminRoutes)


// Serve static files
app.use(express.static('public'));

// Connect to MongoDB
connectDB();

// Home route
app.get('/', (req, res) => {
    res.send('Welcome to MOMs Cafe & Bakery API!');
});

// Start server
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server running on port http://localhost:${PORT}`);
});
