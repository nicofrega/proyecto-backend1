const express = require("express");
const router = express.Router();
const CartManager = require("../managers/CartManager");

const cartManager = new CartManager();


router.post("/", (req, res) => {
    const cart = cartManager.createCart();
    res.status(201).json(cart);
});


router.get("/:cid", (req, res) => {
    const cart = cartManager.getCartById(req.params.cid);
    if (!cart) {
        return res.status(404).json({ error: "Carrito no encontrado" });
    }
    res.json(cart.products);
});


router.post("/:cid/product/:pid", (req, res) => {
    const cart = cartManager.addProductToCart(
        req.params.cid,
        req.params.pid
    );

    if (!cart) {
        return res.status(404).json({ error: "Carrito no encontrado" });
    }

    res.json(cart);
});

module.exports = router;
