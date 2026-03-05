import express from 'express';
import path from 'path';
import handlebars from 'express-handlebars';
import { Server } from 'socket.io';
import http from 'http';

import { connectDB } from './config/db.js';

import productsRouter from './routes/products.router.js';
import cartsRouter from './routes/carts.router.js';
import viewsRouter from './routes/views.router.js';
import Product from './models/Product.js';

const app = express();
const server = http.createServer(app);
const io = new Server(server);

connectDB();

const __dirname = path.resolve();



app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));


app.engine('handlebars', handlebars.engine());
app.set('view engine', 'handlebars');
app.set('views', path.join(__dirname, 'src/views'));


app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);
app.use('/', viewsRouter);


io.on('connection', async socket => {
    const products = await Product.find().lean();
    socket.emit('products', products);

    socket.on('addProduct', async product => {
        await Product.create(product);
        const updated = await Product.find().lean();
        io.emit('products', updated);
    });

    socket.on('deleteProduct', async id => {
        await Product.findByIdAndDelete(id);
        const updated = await Product.find().lean();
        io.emit('products', updated);
    });
});

server.listen(8080, () => {
    console.log('Servidor escuchando en puerto 8080');
});
