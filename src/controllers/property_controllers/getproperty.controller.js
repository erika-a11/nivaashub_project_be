const { db } = require("../../db/index");
const { desc, eq } = require("drizzle-orm");
const { properties } = require("../../db/schema");

const getAllProperties = async (req, res) => {
  try {
    const data = await db.query.properties.findMany({
      orderBy: [desc(properties.id)],
    });
    res.json(data);
  } catch (e) {
    console.error("Get All Properties Error:", e);
    res.status(500).json({
      message: "Could not get all the properties",
      error: e.message,
    });
  }
};

const getSingleProperty = async (req, res) => {
  try {
    const propertyId = parseInt(req.params.id);

    if (isNaN(propertyId)) {
      return res
        .status(400)
        .json({ message: "Could not get property with the given ID." });
    }

    const data = await db.query.properties.findFirst({
      where: eq(properties.id, propertyId),
    });

    if (!data) {
      return res.status(404).json({ message: "Property not found" });
    }

    res.status(200).json(data);
  } catch (e) {
    console.error("Get Single Property Error:", e);
    res.status(500).json({
      message: "Could not get the property",
      error: e.message,
    });
  }
};

module.exports = { getAllProperties, getSingleProperty };
