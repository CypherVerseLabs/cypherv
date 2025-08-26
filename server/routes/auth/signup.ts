// server/routes/auth/signup.ts
import { Router } from "express";
import jwt from "jsonwebtoken";
import bcrypt from "bcrypt";
import { createUser } from "../../utils/users.js"; // or ../../stores/userStore.js if you use that

const router = Router();
const JWT_SECRET = process.env.JWT_SECRET || "YOUR_SECRET_KEY";

router.post("/signup", async (req, res) => {
  const { email, password } = req.body;

  if (!email || !password) {
    return res.status(400).json({ error: "Missing credentials" });
  }

  const passwordHash = await bcrypt.hash(password, 10);

  const success = createUser(email, passwordHash);
  if (!success) {
    return res.status(409).json({ error: "User already exists" });
  }

  const token = jwt.sign({ email }, JWT_SECRET, { expiresIn: "1h" });

  res.json({ token });
});

export default router;
