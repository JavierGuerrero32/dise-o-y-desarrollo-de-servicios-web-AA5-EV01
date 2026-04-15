const express = require("express");
const dbconnect = require("./config");
const ModelUser = require("./modelos/model");
const app = express();
const router = express.Router();

// Middleware para entender JSON (Debe ir antes de las rutas)
app.use(express.json());

// 1. Método para CREAR registros
router.post("/", async (req, res) => {
    try {
        const body = req.body;
        const respuesta = await ModelUser.create(body);
        res.send(respuesta);
    } catch (error) {
        res.status(400).send("Error al crear usuario: " + error);
    }
});

// 2. Método para CONSULTAR TODOS los documentos
router.get("/", async (req, res) => {
    try {
        const respuesta = await ModelUser.find({});
        res.send(respuesta);
    } catch (error) {
        res.status(500).send("Error al consultar: " + error);
    }
});

//3. Metodo de eliminnar con put
router.delete('/:id', async (req,res) =>{
    const id = req.params.id;
    const respuesta = await
    ModelUser.deleteOne({_id:id})
    res.send(respuesta)
})

// 3. Método para CONSULTAR POR ID
router.get("/:id", async (req, res) => {
    try {
        const id = req.params.id;
        const respuesta = await ModelUser.findById(id);
        res.send(respuesta);
    } catch (error) {
        res.status(404).send("Usuario no encontrado");
    }
});

app.use(router);

// Iniciar servidor y base de datos
app.listen(3005, () => {
    console.log("Servidor está en el puerto 3005");
});

dbconnect();