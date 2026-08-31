import mongoose from 'mongoose';

export let isDbConnected = false;

export const connectDB = async () => {
  const uri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/solutionhub';
  try {
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000,
    });
    isDbConnected = true;
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error: any) {
    isDbConnected = false;
    console.warn(`MongoDB Connection Notice: ${error.message}. SolutionHub AI running with flexible data store.`);
  }
};
