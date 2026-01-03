import express from "express";
import cors from "cors";
import jwt from "jsonwebtoken";
import multer from "multer";
import fs from "fs";
import bcrypt from "bcryptjs";
import path from "path";
import { fileURLToPath } from "url";
import { adminUser } from "./auth.js";
import dotenv from "dotenv";
import { connectDB } from "./db.js";
import Message from "./models/message.js";

dotenv.config();
connectDB();


const app = express();
const PORT = 4000;
const SECRET = "super_secret_admin_key";

// ✅ DEFINE __dirname FIRST
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// Middleware
app.use(cors());
app.use(express.json());

// ✅ Serve media folder publicly
app.use("/media", express.static(path.join(__dirname, "media")));

// -------------------- MULTER --------------------
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const fest = req.params.fest;
    const folder = path.join(__dirname, "media", fest);
    if (!fs.existsSync(folder)) fs.mkdirSync(folder, { recursive: true });
    cb(null, folder);
  },
  filename: (req, file, cb) => {
    const fest = req.params.fest;
    const ext = path.extname(file.originalname);
    const base = path
      .basename(file.originalname, ext)
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "-");

    cb(null, `${fest}-${Date.now()}-${base}${ext}`);
  }
});
const upload = multer({ storage });

// -------------------- AUTH --------------------
app.post("/admin/login", async (req, res) => {
  const { password } = req.body;
  const valid = await bcrypt.compare(password, adminUser.passwordHash);
  if (!valid) return res.status(401).json({ error: "Invalid password" });

  const token = jwt.sign({ username: adminUser.username }, SECRET, { expiresIn: "6h" });
  res.json({ token, user: adminUser.username });
});

function auth(req, res, next) {
  const header = req.headers.authorization;
  if (!header) return res.sendStatus(401);
  const token = header.split(" ")[1];
  try {
    jwt.verify(token, SECRET);
    next();
  } catch {
    res.sendStatus(403);
  }
}

// -------------------- MESSAGES --------------------
const messagesFile = path.join(__dirname, "messages.json");

app.post("/contact", async (req, res) => {
  try {
    const { name, email, message } = req.body;
    if (!name || !email || !message)
      return res.status(400).json({ error: "All fields required" });

    await Message.create({ name, email, message });

    res.json({ success: true });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "DB error" });
  }
});



app.get("/admin/messages", auth, async (req, res) => {
  const messages = await Message.find().sort({ date: -1 });
  res.json(messages);
});

app.delete("/admin/messages/:id", auth, async (req, res) => {
  try {
    const { id } = req.params;

    const deleted = await Message.findByIdAndDelete(id);

    if (!deleted) {
      return res.status(404).json({ error: "Message not found" });
    }

    res.json({ success: true });
  } catch (err) {
    console.error("Delete error:", err);
    res.status(500).json({ error: "Delete failed" });
  }
});




// -------------------- UPLOAD --------------------
app.post("/admin/upload/:fest", auth, upload.single("image"), (req, res) => {
  res.json({ success: true, file: req.file.filename });
});

// -------------------- LIST MEDIA --------------------
app.get("/media/:fest", async (req, res) => {
  try {
    const folder = path.join(__dirname, "media", req.params.fest);
    if (!fs.existsSync(folder)) return res.json([]);

    const files = fs.readdirSync(folder).filter(f => !f.startsWith("."));

    const result = await Promise.all(
      files.map(async (filename) => {
        const filePath = path.join(folder, filename);
        const stat = await fs.promises.stat(filePath);

        return {
          filename,
          uploadedAt: stat.birthtime // or stat.mtime
        };
      })
    );

    res.json(result);
  } catch (err) {
    console.error("Media listing error:", err);
    res.status(500).json({ error: "Failed to read media" });
  }
});

// -------------------- START --------------------
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
