import mongoose from "mongoose";

// Establish a single shared connection to MongoDB.
// Mongoose buffers queries until this resolves, so it's safe to call once at boot.
const connectDB = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGO_URI);
    console.log(`MongoDB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`MongoDB connection error: ${error.message}`);
    // Without a database the API can't function, so exit and let the
    // process manager (or you) restart it once Mongo is reachable.
    process.exit(1);
  }
};

export default connectDB;
