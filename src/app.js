const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const dotenv = require('dotenv');
const path = require('path');

const userRoutes = require('./routes/userRoutes');
const authRoutes = require('./routes/authRoutes');
const noteRoutes = require('./routes/noteRoutes');


dotenv.config();

const app = express();
const port = process.env.PORT || 3113;

app.use(express.json());
app.use(cors());

// DB connection
const dbURI = process.env.MONGO_URI || 'mongodb://localhost:27017/pinIt';
mongoose.connect(dbURI)
  .then(() => console.log('MongoDB Connected'))
  .catch((err) => console.error('MongoDB Error:', err));

// Routes
app.use('/api/users', userRoutes);
app.use('/api/auth', authRoutes);
app.use('/api/notes', noteRoutes);

// Start server
app.listen(port, () => console.log(`Server running on port ${port}`));
