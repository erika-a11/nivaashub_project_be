const express = require("express");
const router = express.Router();

const { upload } = require("../middlewares/upload");
const { checkAuthenticatedUsers } = require("../middlewares/checkAuthenticatedUsers");

const {
  getAllProperties,
  getSingleProperty,
} = require("../controllers/property_controllers/getproperty.controller");

const { createProperty } = require("../controllers/property_controllers/createproperty.controller");
const { updateProperty } = require("../controllers/property_controllers/updateproperty.controller");
const { deleteProperty } = require("../controllers/property_controllers/deleteproperty.controller");

router.get("/", getAllProperties);

router.get("/:id", getSingleProperty);

router.post("/", checkAuthenticatedUsers, upload.single("propertyImage"), createProperty);

router.put("/:id", checkAuthenticatedUsers, upload.single("propertyImage"), updateProperty);

router.delete("/:id", checkAuthenticatedUsers, deleteProperty);

module.exports = router;
