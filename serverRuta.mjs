import express from 'express';

const app = express();
const PORT = 3000;

/* Esto es una API: ( Interfaz de Programacion de Aplicaciones) sirve para poder compartir datos, archivos y consulta de la base 
    de datos, creando un link, ruta o ENDPOINT*/

// Ruta GET con parámetro de ruta 
// Solicitud: http://localhost:3000/user/123 
app.get('/user/:id', (req, res) => { //req todavia no lo usaremos
    const userId = req.params.id; //res es la respuesta que enviaremos
    console.log(`ID del usuario recibido: ${userId}`);
    res.send(`Perfil del usuario con ID: ${userId}`);
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});

/* Al entrar a la direccion direccion del servidor aparecera Cannot GET.
para ver la respuesta hay que entrar a la ruta del Id http://localhost:3000/user/1  */ 