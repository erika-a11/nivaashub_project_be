const bcrypt = require("bcryptjs");
const { db } = require("../../db/index");
const { users } = require("../../db/schema");
const { eq } = require("drizzle-orm");
const fs = require("fs");
const path = require("path");

const register = async (req, res) => {
  try {
    if (!req.file) {
      return res
        .status(400)
        .json({ message: "National Identification Required" });
    }

    const { fullName, email, password } = req.body;

    const [existing] = await db
      .select()
      .from(users)
      .where(eq(users.email, email));

    if (existing) {
      return res.status(400).json({
        message:
          "User with the email id is already registered. Please try signing in.",
      });
    }

    const folder = "uploads/id_documents";
    if (!fs.existsSync(folder)) {
      fs.mkdirSync(folder, { recursive: true });
    }

    const uniqueFileName = `${Date.now()}-${Math.round(
      Math.random() * 1e9
    )}${path.extname(req.file.originalname)}`;

    const filePath = path.join(folder, uniqueFileName);

    const hashedPassword = await bcrypt.hash(password, 12);

    fs.writeFileSync(filePath, req.file.buffer);

    await db.insert(users).values({
      fullName,
      email,
      password: hashedPassword,
      idDocumentPath: filePath,
    });

    res.status(200).json({ message: "New user successfully registered" });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

module.exports = { register };
