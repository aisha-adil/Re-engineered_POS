const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Database Connection
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/pos_system', {
    useNewUrlParser: true,
    useUnifiedTopology: true,
})
    .then(() => console.log('MongoDB connected'))
    .catch(err => console.error('MongoDB connection error:', err));

// Routes (Placeholder)
app.get('/', (req, res) => {
    res.send('POS System API is running');
});

// Import Routes
const authRoutes = require('./routes/authRoutes');
const posRoutes = require('./routes/posRoutes');

app.use('/api/auth', authRoutes);
app.use('/api/pos', posRoutes);

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
