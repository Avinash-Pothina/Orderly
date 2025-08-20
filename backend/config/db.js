import mongoose from 'mongoose';

const connectDB = async () => {
  try {
    const conn = await mongoose.connect(`${process.env.MONGO_URI}/orderly-database`);
    console.log(`✅ MongoDB Connected`);
  } catch (error) {
    console.error(error);
    process.exit(1);
  }
};

export default connectDB;