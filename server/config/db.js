const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/expensetracker', {
      // options not strictly needed for newer mongoose versions but good practice to keep generic config
    });
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (err) {
    console.log(`MongoDB Warning: ${err.message}. Running in local fallback mode.`);
  }
}

module.exports = connectDB;
