const conecction = require("../database/index");
const express = require("express")
const cors = require("cors");
require('dotenv').config();

const port = process.env.PORT || 4000;

console.log("App de node arrancada");

conecction();

const app = express();

app.use(cors());

app.use(express.json());

const aplicacion = async () => {
    try {
        await app.listen(port, () => {
            console.log(`Servidor corriendo en el puerto ${port}`)
        }
        )

    } catch (error) {
        console.log("Servidor no esta corriendo")
    }

}

module.exports = aplicacion;