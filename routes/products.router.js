const express = require('express');
const router = express.Router();
const ProductManager = require('../managers/ProductManager');
const productManager = new ProductManager();


router.get('/', (req, res) => {
    const products = productManager.getAll();
    res.json(products);
});


router.get('/:pid', (req, res) => {
    const product = productManager.getById(req.params.pid);
    if (product) {
        res.json(product);
    } else {
        res.status(404).json({ error: 'Producto no encontrado' });
    }
});


router.post('/', (req, res) => {
    const product = req.body;
    const newProduct = productManager.add(product);
    res.status(201).json(newProduct);
});


router.put('/:pid', (req, res) => {
    const updatedProduct = productManager.update(req.params.pid, req.body);
    if (updatedProduct) {
        res.json(updatedProduct);
    } else {
        res.status(404).json({ error: 'Producto no encontrado' });
    }
});


router.delete('/:pid', (req, res) => {
    const deletedProduct = productManager.delete(req.params.pid);
    if (deletedProduct) {
        res.json(deletedProduct);
    } else {
        res.status(404).json({ error: 'Producto no encontrado' });
    }
});

module.exports = router;
