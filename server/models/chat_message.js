import mongoose from "mongoose";

const chatMessageSchema = new mongoose.Schema({
    chat: { type: mongoose.Schema.Types.ObjectId, ref: "Chat"},
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User"},
    message: { type: String, required: true },
    timestamp: { type: Date, default: Date.now, required: true }
});

export const ChatMessage = mongoose.model("ChatMessage", chatMessageSchema);

