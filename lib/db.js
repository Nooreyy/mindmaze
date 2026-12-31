import dns from "node:dns";
import mongoose from "mongoose";

// Some internet providers block the MongoDB address lookup,
// so use Google and Cloudflare DNS while working locally
if (process.env.NODE_ENV === "development") {
  dns.setServers(["8.8.8.8", "1.1.1.1"]);
}

export async function connectDB() {
  // Already connected, so use the same connection again
  if (mongoose.connection.readyState === 1) return;

  if (!process.env.MONGODB_URI) {
    throw new Error("MONGODB_URI is missing in .env.local");
  }

  await mongoose.connect(process.env.MONGODB_URI, { dbName: "mindmaze" });
}