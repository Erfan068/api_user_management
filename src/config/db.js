const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`); //conn.connection.host will give us the host of the database
  } catch (err) {
    console.error(`Error: ${err.message}`);
    process.exit(1); //exit 1 means that there was an error, and the process will exit with a failure code
  }
};
module.exports = connectDB;
