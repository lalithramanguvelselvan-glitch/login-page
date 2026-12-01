import express from "express";
import cors from "cors";

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors({ origin: "http://localhost:5173" }));
app.use(express.json());

const DEMO_USER = {
  email: "lalith@gmail.com",
  password: "nothing123",
  name: "Lalithram"
};

app.get("/api/health", (_req, res) => {
  res.json({ status: "ok", message: "Northstar API is running." });
});

app.post("/api/login", (req, res) => {
  const { email, password } = req.body ?? {};

  if (typeof email !== "string" || typeof password !== "string" || !email.trim() || !password) {
    return res.status(400).json({ message: "Email and password are required." });
  }

  const validEmail = email.trim().toLowerCase() === DEMO_USER.email;
  const validPassword = password === DEMO_USER.password;

  if (!validEmail || !validPassword) {
    return res.status(401).json({ message: "Incorrect email or password. Please try again." });
  }

  return res.status(200).json({
    message: "Login successful.",
    user: { email: DEMO_USER.email, name: DEMO_USER.name }
  });
});

app.listen(PORT, () => {
  console.log(`Northstar API running at http://localhost:${PORT}`);
});
