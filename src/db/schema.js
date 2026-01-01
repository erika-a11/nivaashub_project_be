const userSchema = require("./schemas/userSchema");
const propertiesSchema = require("./schemas/propertiesSchema");
const roommateSchema = require("./schemas/roommateSchema");

module.exports = {
  ...userSchema,
  ...propertiesSchema,
  ...roommateSchema,
};
