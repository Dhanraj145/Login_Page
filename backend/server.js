const express = require('express');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
const path = require('path');
const authRoutes = require('./routes/auth');

const app = express();

// Middleware
app.use(bodyParser.json());

// MongoDB connection
mongoose.connect(
  'mongodb+srv://santhosh:san@myapp.8i0ntdl.mongodb.net/?retryWrites=true&w=majority&appName=myapp',
  { useNewUrlParser: true, useUnifiedTopology: true }
)
.then(() => console.log('MongoDB connected'))
.catch(err => console.log('MongoDB connection error:', err));

// API routes
app.use('/api', authRoutes);

// Serve frontend
const frontendPath = path.join(__dirname, '../frontend');
app.use(express.static(frontendPath));

// Serve index.html at root
app.get('/', (req, res) => {
  res.sendFile(path.join(frontendPath, 'index.html'));
});

// Start server
const PORT = 3001;
app.listen(PORT, () => console.log(`Server running at http://localhost:${PORT}`));
