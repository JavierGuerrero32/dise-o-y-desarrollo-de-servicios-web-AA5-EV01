const mongoose = require("mongoose");

const dbconnect = () => {
  mongoose.set("strictQuery", true);
  mongoose
    .connect("mongodb://localhost:27017/login_adso")
    .then(() => {
      console.log("Conexion exitosa...");
    })
    .catch((error) => {
      console.log("Error de conexion...", error);
    });
};

module.exports = dbconnect;
