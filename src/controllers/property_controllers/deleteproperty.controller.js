const { db } = require("../../db/index");
const { and, eq } = require("drizzle-orm");
const { properties } = require("../../db/schema");
const fs = require("fs");

const deleteProperty = async (req, res) => {
  try {
    const propertyId = parseInt(req.params.id);
    const userId = req.user?.id;

    const [existing] = await db
      .select()
      .from(properties)
      .where(and(eq(properties.id, propertyId), eq(properties.ownerId, userId)));

    if (!existing) {
      return res
        .status(401)
        .json({ message: "Could not find the property with this id" });
    }

    await db.delete(properties).where(eq(properties.id, propertyId));

    if (existing.imageUrl && fs.existsSync(existing.imageUrl)) {
      fs.unlinkSync(existing.imageUrl);
    }

    res.status(200).json({ message: "Property deleted" });
  } catch (e) {
    console.error("Delete Error:", e);
    res.status(500).json({ message: "Internal server error" });
  }
};

module.exports = { deleteProperty };
