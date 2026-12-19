const mongoose = require("mongoose");
require('dotenv').config();

const uri = process.env.MONGO_URI;

const conecction = async () => {
    try {
        await mongoose.connect(uri);
        console.log("Ya estas conectado a la base de datos mongo")
        } catch (error) {
            console.log(error);
            throw new Error("No se ha podido conectar a la base de datos");
        }
}

module.exports = conecction;