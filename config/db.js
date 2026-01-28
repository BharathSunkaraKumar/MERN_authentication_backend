import mongoose from "mongoose";

const db = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log(
      `mongoDB connected successfully to ${mongoose.connection.name}`,
    );
  } catch (error) {
    console.log("failed to connect to db", error);
  }
};

export default db;
