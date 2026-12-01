export default function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      message: "Method not allowed"
    });
  }

  const { email, password } = req.body || {};

  const validEmail = process.env.DEMO_EMAIL;
  const validPassword = process.env.DEMO_PASSWORD;

  if (
    email?.trim().toLowerCase() === validEmail?.toLowerCase() &&
    password === validPassword
  ) {
    return res.status(200).json({
      message: "Login successful",
      user: {
        email: validEmail,
        name: process.env.DEMO_NAME || "Lalith"
      }
    });
  }

  return res.status(401).json({
    message: "Incorrect email or password"
  });
}