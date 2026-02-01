const express = require("express");
const cors = require("cors");
const mysql = require("mysql2/promise");
const bcrypt = require("bcrypt");

const app = express();
app.use(cors());
app.use(express.json());

// MySQL connection
let db;
async function initDB() {
  db = await mysql.createConnection({
    host: "localhost",
    user: "root",
    password: "", // your MySQL password
    database: "rwaconnect",
  });
  console.log("✅ Connected to MySQL");

  // Create admin if not exists
  const [rows] = await db.execute("SELECT * FROM users WHERE email=?", ["merveilleux@gmail.com"]);
  if (rows.length === 0) {
    const hashed = await bcrypt.hash("mervin", 10);
    await db.execute(
      "INSERT INTO users(name,email,password,role,age) VALUES(?,?,?,?,?)",
      ["Merveilleux", "merveilleux@gmail.com", hashed, "admin", 30]
    );
    console.log("✅ Admin created");
  }
}
initDB();

// ========== USERS ==========
app.post("/api/register", async (req, res) => {
  const { name, email, password, role, age } = req.body;
  try {
    const [existing] = await db.execute("SELECT * FROM users WHERE email=?", [email]);
    if (existing.length > 0) return res.status(400).json({ message: "Email exists" });

    const hashed = await bcrypt.hash(password, 10);
    await db.execute("INSERT INTO users(name,email,password,role,age) VALUES(?,?,?,?,?)", [
      name,
      email,
      hashed,
      role || "student",
      age || null,
    ]);
    res.json({ message: "Registered successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

app.post("/api/login", async (req, res) => {
  const { email, password } = req.body;
  try {
    const [rows] = await db.execute("SELECT * FROM users WHERE email=?", [email]);
    if (rows.length === 0) return res.status(400).json({ message: "User not found" });
    const user = rows[0];
    const match = await bcrypt.compare(password, user.password);
    if (!match) return res.status(400).json({ message: "Invalid password" });

    const { password: pw, ...userInfo } = user;
    res.json(userInfo);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Server error" });
  }
});

// ================= ADMIN STATS =================
app.get("/api/admin/stats", async (req, res) => {
  try {
    const [users] = await db.execute("SELECT COUNT(*) AS total FROM users");
    const [jobs] = await db.execute("SELECT COUNT(*) AS total FROM jobs");
    const [applications] = await db.execute("SELECT COUNT(*) AS total FROM applications");

    res.json({
      users: users[0].total,
      jobs: jobs[0].total,
      applications: applications[0].total
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch stats" });
  }
});

// ========== JOBS ==========
app.get("/api/jobs", async (req, res) => {
  try {
    const [rows] = await db.execute("SELECT * FROM jobs ORDER BY id DESC");
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch jobs" });
  }
});

app.post("/api/jobs", async (req, res) => {
  const { title, company, location, description } = req.body;
  if (!title || !company || !location || !description)
    return res.status(400).json({ message: "All fields required" });

  try {
    await db.execute(
      "INSERT INTO jobs(title,company,location,description) VALUES(?,?,?,?)",
      [title, company, location, description]
    );
    res.json({ message: "Job created" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to create job" });
  }
});

// ========== APPLICATIONS ==========
app.post("/api/apply", async (req, res) => {
  const { job_id, name, email, message } = req.body;
  if (!job_id || !name || !email) return res.status(400).json({ message: "Missing fields" });

  try {
    await db.execute(
      "INSERT INTO applications(job_id,name,email,message,status) VALUES(?,?,?,?,?)",
      [job_id, name, email, message || "", "pending"]
    );
    res.json({ message: "Applied successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to apply" });
  }
});
//
const multer = require("multer");

// File upload setup
const storage = multer.diskStorage({
  destination: "uploads/", 
  filename: (req, file, cb) => cb(null, Date.now() + "-" + file.originalname)
});
const upload = multer({ storage });

// Upload CV
app.post("/api/upload-cv", upload.single("cv"), (req, res) => {
  if (!req.file) return res.status(400).json({ message: "No file uploaded" });
  res.json({ file: req.file.filename });
});

// Apply for a job
app.post("/api/apply", async (req, res) => {
  try {
    const { job_id, name, email, cv_link, message } = req.body;

    if (!job_id || !name || !email || !cv_link) {
      return res.status(400).json({ message: "Missing required fields" });
    }

    const sql = `
      INSERT INTO applications (job_id, name, email, cv_link, message)
      VALUES (?, ?, ?, ?, ?)
    `;
    await db.execute(sql, [job_id, name, email, cv_link, message || ""]);

    res.json({ message: "Application submitted successfully" });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Failed to apply" });
  }
});

//

app.get("/api/my-applications/:email", async (req, res) => {
  const { email } = req.params;
  try {
    const [rows] = await db.execute(
      `SELECT applications.*, jobs.title, jobs.company 
       FROM applications 
       JOIN jobs ON applications.job_id = jobs.id 
       WHERE applications.email=?`,
      [email]
    );
    res.json(rows);
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: "Failed to fetch applications" });
  }
});

// Start server
app.listen(5000, () => console.log("Server running at http://localhost:5000"));
