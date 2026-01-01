require("dotenv").config();
const express = require("express");
const cors = require("cors");

const authRoutes = require("./src/routes/auth.routes");
const propertyRoutes = require("./src/routes/property.routes");
const roommateOpeningRoutes = require("./src/routes/roommate_vacancies.routes");

const app = express();

app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  res.send("NevaasHub API is working");
});

app.use("/api/auth", authRoutes);
app.use("/api/properties", propertyRoutes);
app.use("/api/roommate-openings", roommateOpeningRoutes);

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`NevaasHub listening on port ${PORT}!`);
});
