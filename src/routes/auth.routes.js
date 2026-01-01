const express = require("express");
const router = express.Router();

const { register } = require("../controllers/auth_controllers/auth.controller");
const { login } = require("../controllers/auth_controllers/login.controller");
const { upload } = require("../middlewares/upload");
const { checkAuthenticatedUsers } = require("../middlewares/checkAuthenticatedUsers");

router.post("/register", upload.single("idCard"), register);

router.post("/login", login);

router.get("/user", checkAuthenticatedUsers, (req, res) => {
  res.json({
    message: "This is the user's private route",
    email: req.user?.email,
  });
});

module.exports = router;
