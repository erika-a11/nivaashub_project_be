const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const { db } = require("../../db/index");
const { eq } = require("drizzle-orm");
const { users } = require("../../db/schema");
require("dotenv").config();

const login = async (req, res) => {
  try {
    const { email, password } = req.body;

    const [user] = await db.select().from(users).where(eq(users.email, email));
    if (!user) {
      return res.status(401).json({ message: "Invalid email or password." });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: "Invalid email or password" });
    }

    const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
        role: user.role,
        status: user.status,
      },
      process.env.JWT_SECRET, 
      { expiresIn: "24h" }
    );

    res.status(200).json({
      message: "Successfully Logged In",
      token,
      user: { id: user.id, name: user.fullName },
    });
  } catch (e) {
    res.status(500).json({ message: e.message });
  }
};

module.exports = { login };
