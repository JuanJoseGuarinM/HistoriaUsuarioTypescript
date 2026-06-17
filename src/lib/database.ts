import mongoose from "mongoose";

const connectionDB = async () => {
  if (mongoose.connection.readyState >= 1) {
    return;
  }
  try {
    const DBConection = process.env.MONGODB_URI || process.env.MONGOURI;
    if (!DBConection) {
      throw new Error("MONGODB_URI or MONGOURI is not defined in environment variables");
    }
    await mongoose.connect(DBConection);
    console.log("DB Online");
  } catch (err) {
    console.error("DB connection error:", err);
  }
};

export default connectionDB;
