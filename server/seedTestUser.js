import dotenv from "dotenv";
import mongoose from "mongoose";
import bcrypt from "bcryptjs";
import User from "./models/User.js";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/medisync2";

export const testUserCredentials = {
  name: "Test User",
  email: "test@example.com",
  password: "Password123!"
};

export const seedTestUser = async () => {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log(`Connected to MongoDB: ${MONGODB_URI}`);

    const existingUser = await User.findOne({ email: testUserCredentials.email });
    if (existingUser) {
      console.log(`Test user already exists: ${testUserCredentials.email}`);
      return existingUser;
    }

    const hashedPassword = await bcrypt.hash(testUserCredentials.password, 10);
    const user = await User.create({
      name: testUserCredentials.name,
      email: testUserCredentials.email,
      password: hashedPassword
    });

    console.log("Default test user created:");
    console.log(`  email: ${user.email}`);
    console.log(`  password: ${testUserCredentials.password}`);
    return user;
  } catch (error) {
    console.error("Error creating test user:", error);
    throw error;
  }
};

if (process.argv[1] && process.argv[1].includes("seedTestUser.js")) {
  seedTestUser()
    .then(() => process.exit(0))
    .catch(() => process.exit(1));
}
