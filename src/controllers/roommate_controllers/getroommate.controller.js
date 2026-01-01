const { db } = require("../../db");
const { roommate } = require("../../db/schema");
const { desc, eq } = require("drizzle-orm");

const getAllRoommateOpenings = async (req, res) => {
  try {
    const data = await db.query.roommate.findMany({
      orderBy: [desc(roommate.id)],
    });

    res.json(data);
  } catch (e) {
    console.error("GET ALL ROOMMATE ERROR:", e);
    res.status(500).json({ message: "Could not fetch data.", error: e.message });
  }
};

const getSingleRoommateOpening = async (req, res) => {
  try {
    const data = await db.query.roommate.findFirst({
      where: eq(roommate.id, parseInt(req.params.id)),
    });

    if (!data) {
      return res.status(404).json({ message: "Roommate opening not found" });
    }

    res.json(data);
  } catch (e) {
    console.error("GET SINGLE ROOMMATE ERROR:", e);
    res.status(500).json({ message: "Could not fetch data.", error: e.message });
  }
};

module.exports = { getAllRoommateOpenings, getSingleRoommateOpening };
