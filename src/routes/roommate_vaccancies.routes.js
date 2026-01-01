const express = require("express");
const router = express.Router();

const { upload } = require("../middlewares/upload");
const { checkAuthenticatedUsers } = require("../middlewares/checkAuthenticatedUsers");

const { createRoommateOpening } = require("../controllers/roommate_controllers/createroommate.controller");
const { updateRoommateOpening } = require("../controllers/roommate_controllers/updateroommate.controller");
const { deleteRoommateOpening } = require("../controllers/roommate_controllers/deleteroommate.controller");

const {
  getAllRoommateOpenings,
  getSingleRoommateOpening,
} = require("../controllers/roommate_controllers/getroommate.controller");

router.get("/", getAllRoommateOpenings);

router.get("/:id", getSingleRoommateOpening);

router.post(
  "/",
  checkAuthenticatedUsers,
  upload.single("roommateOpeningImage"),
  createRoommateOpening
);

router.put(
  "/:id",
  checkAuthenticatedUsers,
  upload.single("roommateOpeningImage"),
  updateRoommateOpening
);

router.delete("/:id", checkAuthenticatedUsers, deleteRoommateOpening);

module.exports = router;
