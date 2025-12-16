import app from "./app.js";
import http from "http";
import { Server } from "socket.io";
import ProductManager from "./managers/ProductManager.js";

const PORT = 8080;

const server = http.createServer(app);
const io = new Server(server);

const productManager = new ProductManager("./src/data/products.json");

io.on("connection", async socket => {
    console.log("Cliente conectado");

    socket.emit("products", await productManager.getProducts());

    socket.on("addProduct", async product => {
        await productManager.addProduct(product);
        io.emit("products", await productManager.getProducts());
    });

    socket.on("deleteProduct", async pid => {
        await productManager.deleteProduct(pid);
        io.emit("products", await productManager.getProducts());
    });
});

server.listen(PORT, () => {
    console.log(`Servidor escuchando en puerto ${PORT}`);
});
