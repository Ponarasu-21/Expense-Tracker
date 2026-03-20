const express = require('express');
const dotenv = require('dotenv');
const cors = require('cors');
const connectDB = require('./config/db');

dotenv.config();

// Connect to Database
// If connection fails, it will start server anyway so frontend can use fallback data
connectDB();

const app = express();

app.use(cors());
app.use(express.json());

app.use('/api/v1/transactions', require('./routes/transactions'));

const PORT = process.env.PORT || 5000;

app.listen(PORT, console.log(`Server running on port ${PORT}`));
