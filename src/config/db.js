import mongoose from "mongoose";

// Cache the connection across (serverless) invocations to avoid opening a new
// connection on every request / cold start. On a long-lived Express server this
// simply returns the already-open connection.
let cached = global._mongooseCache;
if (!cached) {
  cached = global._mongooseCache = { conn: null, promise: null };
}

export const connectDB = async () => {
  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/docappoint";
    mongoose.set("strictQuery", true);
    cached.promise = mongoose
      .connect(uri, {
        // serverless-friendly: don't buffer commands while (dis)connected
        bufferCommands: false,
        serverSelectionTimeoutMS: 10000,
      })
      .then((m) => {
        console.log(`MongoDB connected: ${m.connection.host}/${m.connection.name}`);
        return m;
      });
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null;
    throw err;
  }
  return cached.conn;
};
