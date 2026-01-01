const { db } = require("../../db");
const { roommate } = require("../../db/schema");
const { eq, and } = require("drizzle-orm");
const fs = require("fs");

const deleteRoommateOpening = async (req, res) => {
  try {
    const id = parseInt(req.params.id);

    const [existing] = await db
      .select()
      .from(roommate)
      .where(and(eq(roommate.id, id), eq(roommate.ownerId, req.user?.id)));

    if (!existing) {
      return res
        .status(404)
        .json({ message: "Could not find the roommate opening with this id" });
    }

    await db.delete(roommate).where(eq(roommate.id, id));

    if (existing.imageUrl && fs.existsSync(existing.imageUrl)) {
      fs.unlinkSync(existing.imageUrl);
    }

    res
      .status(200)
      .json({ message: "Roommate vacancy opening deleted successfully." });
  } catch (e) {
    console.error("DELETE ROOMMATE ERROR:", e);
    res.status(500).json({
      message: "Could not delete the roommate opening",
      error: e.message,
    });
  }
};

module.exports = { deleteRoommateOpening };
