import mongoose from "mongoose";

const userSchema = new mongoose.Schema ({
    name: String,
    lastName: String,
    age: { type: Number, min: 18, required: true },
    phoneNumber: String,
    password: { type: String, required: true, minLength: 8 },
    createdAt: { type: Date, default: Date.now },
    email: { type: String, unique: true },
})

export default mongoose.model("User", userSchema);