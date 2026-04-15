const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
    {
        nomuser: {
            type: String
        },
        password: {
            type: String
        }
    },
    {
        timestamps: true,
        versionKey: false,
    }
);

// Exportamos el modelo para que app.js lo reciba como "ModelUser"
module.exports = mongoose.model("usuarios", userSchema);