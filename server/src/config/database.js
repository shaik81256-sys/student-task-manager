import mongoose from 'mongoose';

export async function connectToDatabase() {
  const uri = process.env.MONGODB_URI?.trim();

  if (!uri) {
    console.warn('MONGODB_URI is not set; starting without a database connection.');
    return;
  }

  try {
    await mongoose.connect(uri);
    console.log('Connected to MongoDB.');
  } catch (error) {
    console.error(`MongoDB connection failed; server will continue: ${error.message}`);
  }
}
