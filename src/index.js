const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const path = require("path");
const handlebars = require("express-handlebars");

const productsRouter = require("../routes/products.router");
const cartsRouter = require("../routes/carts.router");
const ProductManager = require("../managers/ProductManager");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const productManager = new ProductManager();

import viewsRouter from '../routes/views.router.js';

app.use('/', viewsRouter);


app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "../public")));


app.engine("handlebars", handlebars.engine());
app.set("view engine", "handlebars");
app.set("views", path.join(__dirname, "../views"));


app.use("/api/products", productsRouter);
app.use("/api/carts", cartsRouter);


app.get("/", (req, res) => {
    res.render("home", { products: productManager.getAll() });
});

app.get("/realtimeproducts", (req, res) => {
    res.render("realTimeProducts");
});


io.on("connection", socket => {
    console.log("Cliente conectado");

    socket.emit("products", productManager.getAll());

    socket.on("addProduct", product => {
        productManager.add(product);
        io.emit("products", productManager.getAll());
    });

    socket.on("deleteProduct", id => {
        productManager.delete(id);
        io.emit("products", productManager.getAll());
    });
});


server.listen(8080, () => {
    console.log("Servidor escuchando en puerto 8080");
});
