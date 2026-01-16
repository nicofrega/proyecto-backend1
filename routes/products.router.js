const express = require('express');
const router = express.Router();
const ProductManager = require('../managers/ProductManager');
const productManager = new ProductManager();


router.get("/", async (req, res) => {
    const {
        limit = 10,
        page = 1,
        sort,
        query
    } = req.query;

    const filters = {};
    if (query) {
        filters.$or = [
            { category: query },
            { status: query === "true" }
        ];
    }

    const options = {
        page,
        limit,
        sort: sort ? { price: sort === "asc" ? 1 : -1 } : undefined,
        lean: true
    };

    const result = await productDAO.getProducts(filters, options);

    res.json({
        status: "success",
        payload: result.docs,
        totalPages: result.totalPages,
        prevPage: result.prevPage,
        nextPage: result.nextPage,
        page: result.page,
        hasPrevPage: result.hasPrevPage,
        hasNextPage: result.hasNextPage,
        prevLink: result.hasPrevPage
            ? `/api/products?page=${result.prevPage}`
            : null,
        nextLink: result.hasNextPage
            ? `/api/products?page=${result.nextPage}`
            : null
    });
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
