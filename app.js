const express = require("express");
const { engine } = require("express-handlebars");

const app = express();
const PORT = 3000;

// Middleware para leer datos del formulario
app.use(express.urlencoded({ extended: true }));

// Archivos estáticos
app.use(express.static("public"));

// Configurar Handlebars
app.engine("handlebars", engine({
    helpers: {
        mayusculas: function(texto) {
            return texto.toUpperCase();
        }
    }
}));

app.set("view engine", "handlebars");
app.set("views", "./views");

const nombreTienda = "REDLINE";
const mensajeBienvenida = "¡Bienvenido a la mejor tienda online!";

const productos = [
{
nombre: "Camiseta Básica",
precio: 35990,
disponible: true,
imagen: "/images/polerablanca.jpg"
},
{
nombre: "Pantalón Jeans",
precio: 45990,
disponible: false,
imagen: "/images/jeans.jpg"
},
{
nombre: "Zapatos Deportivos",
precio: 49990,
disponible: true,
imagen: "/images/zapatosdeportivos.jpg"
},
{
nombre: "Chaqueta de Cuero",
precio: 89990,
disponible: true,
imagen: "/images/chaquetacuero.jpg"
},
{
nombre: "Gorra Clásica",
precio: 12990,
disponible: true,
imagen: "/images/gorra.jpg"
},
{
nombre: "Bolso de Mano",
precio: 45990,
disponible: false,
imagen: "/images/bolsomano.jpg"
},
{
nombre: "Abrigo",
precio: 99990,
disponible: true,
imagen: "/images/abrigo.jpg"
},
{
nombre: "Bufanda de Lana",
precio: 18990,
disponible: true,
imagen: "/images/bufanda.jpg"
},
{
nombre: "Sudadera Hoodie",
precio: 35990,
disponible: false,
imagen: "/images/sudadera.jpg"
},

];

// HOME
app.get("/", (req, res) => {
    res.render("home", {
        nombreTienda,
        mensajeBienvenida,
        productos
    });
});

// ABOUT
app.get("/about", (req, res) => {
    res.render("about");
});

// CONTACT GET
app.get("/contact", (req, res) => {
    res.render("contact");
});

// CONTACT POST
app.post("/contact", (req, res) => {
    const { nombre } = req.body;

    res.render("success", {
        nombre
    });
});

// Métodos no permitidos
app.all("/", (req, res) => {
    if (req.method !== "GET") {
        res.status(405).send("Método no permitido");
    }
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
