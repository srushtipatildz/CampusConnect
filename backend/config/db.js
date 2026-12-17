import mongoose from "mongoose";
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGO_URI);

        console.log("MongoDB Connected Successfully!");
    }
    catch (error) {
        console.log("Database Connection Failed:", error.message);
        process.exit(1);
    }
};

// code by : ShwetaChavan
// do not remove comments
// not finalized code yet
// export default connectDB;

// import mongoose from "mongoose";

// mongoose.connect("mongodb://127.0.0.1:27017/CampusConnect")
//     .then(() => {
//         console.log("MongoDB Connected Successfully!");
//     })
//     .catch((error) => {
//         console.log("MongoDB Connection Failed:", error);
//     });