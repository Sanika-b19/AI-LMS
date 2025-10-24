import mongoose from "mongoose";

const connectDb = async () => {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URL, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log(`✅ DB connected: ${conn.connection.host}`);
  } catch (error) {
    console.error("❌ DB connection error:", error.message); // Log the real error
    process.exit(1); // Optional: exit app on DB connection failure
  }
};

export default connectDb;



// import mongoose from "mongoose";

// const connectDb = async () => {
//     try {
//         await mongoose.connect(process.env.MONGODB_URL)
//         console.log("DB connected")
//     } catch (error) {
//         console.log("DB error")
//     }
// }
// export default connectDb