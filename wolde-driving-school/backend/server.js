require("dotenv").config();
const express = require("express");
const cors = require("cors");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcrypt");
const mysql = require("mysql2/promise");

const app = express();
app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || "secret_demo_key";

async function getConnection() {
  return await mysql.createConnection({
    host: process.env.DB_HOST || "localhost",
    user: process.env.DB_USER || "root",
    password: process.env.DB_PASSWORD || "",
    database: process.env.DB_NAME || "wds_db",
  });
}

// Register user
app.post("/api/auth/register", async (req, res) => {
  const { name, email, password } = req.body;
  if (!email || !password)
    return res.status(400).json({ message: "Missing fields" });
  try {
    const hashed = await bcrypt.hash(password, 10);
    const conn = await getConnection();
    await conn.execute(`CREATE TABLE IF NOT EXISTS users (
      id INT AUTO_INCREMENT PRIMARY KEY,
      name VARCHAR(255),
      email VARCHAR(255) UNIQUE,
      password VARCHAR(255)
    )`);
    await conn.execute(
      "INSERT INTO users (name, email, password) VALUES (?, ?, ?)",
      [name, email, hashed]
    );
    conn.end();
    res.json({ message: "User registered" });
  } catch (e) {
    res.status(400).json({ message: "Email already exists" });
  }
});

// Login user
app.post("/api/auth/login", async (req, res) => {
  const { email, password } = req.body;
  const conn = await getConnection();
  const [rows] = await conn.execute("SELECT * FROM users WHERE email = ?", [
    email,
  ]);
  conn.end();
  const user = rows[0];
  if (!user) return res.status(401).json({ message: "Invalid credentials" });
  const valid = await bcrypt.compare(password, user.password);
  if (!valid) return res.status(401).json({ message: "Invalid credentials" });
  const token = jwt.sign(
    { id: user.id, email: user.email, name: user.name },
    JWT_SECRET,
    { expiresIn: "7d" }
  );
  res.json({
    token,
    user: { id: user.id, name: user.name, email: user.email },
  });
});

// Auth middleware
function authMiddleware(req, res, next) {
  const auth = req.headers.authorization;
  if (!auth) return res.status(401).json({ message: "Missing token" });
  const token = auth.split(" ")[1];
  try {
    req.user = jwt.verify(token, JWT_SECRET);
    next();
  } catch (e) {
    res.status(401).json({ message: "Invalid token" });
  }
}

// Register driving lesson
app.post("/api/register/lesson", authMiddleware, async (req, res) => {
  const { fullName, phone, email, packageType, preferredDate } = req.body;
  const conn = await getConnection();
  await conn.execute(`CREATE TABLE IF NOT EXISTS lesson_regs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    userId INT,
    fullName VARCHAR(255),
    phone VARCHAR(50),
    email VARCHAR(255),
    packageType VARCHAR(100),
    preferredDate VARCHAR(100)
  )`);
  await conn.execute(
    "INSERT INTO lesson_regs (userId, fullName, phone, email, packageType, preferredDate) VALUES (?, ?, ?, ?, ?, ?)",
    [req.user.id, fullName, phone, email, packageType, preferredDate]
  );
  conn.end();
  res.json({ message: "Driving lesson registered" });
});

// Register road test
app.post("/api/register/roadtest", authMiddleware, async (req, res) => {
  const { fullName, phone, email, licenseNumber, preferredDate } = req.body;
  const conn = await getConnection();
  await conn.execute(`CREATE TABLE IF NOT EXISTS roadtest_regs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    userId INT,
    fullName VARCHAR(255),
    phone VARCHAR(50),
    email VARCHAR(255),
    licenseNumber VARCHAR(100),
    preferredDate VARCHAR(100)
  )`);
  await conn.execute(
    "INSERT INTO roadtest_regs (userId, fullName, phone, email, licenseNumber, preferredDate) VALUES (?, ?, ?, ?, ?, ?)",
    [req.user.id, fullName, phone, email, licenseNumber, preferredDate]
  );
  conn.end();
  res.json({ message: "Road test registered" });
});

// Contact messages (public)
app.post("/api/contact", async (req, res) => {
  const { name, email, message } = req.body;
  console.log(`Contact message from ${name} (${email}): ${message}`);
  res.json({ message: "Thank you for contacting us!" });
});

// Payment (demo)
app.post("/api/payment", authMiddleware, async (req, res) => {
  const { amount, description } = req.body;
  // For demo: just confirm payment recorded
  res.json({ message: "Payment recorded (demo)", amount, description });
});

app.listen(PORT, () => console.log(`Backend running on port ${PORT}`));
