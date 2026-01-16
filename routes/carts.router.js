const express = require("express");
const router = express.Router();
const CartManager = require("../managers/CartManager");

const cartManager = new CartManager();


router.post("/", (req, res) => {
    const cart = cartManager.createCart();
    res.status(201).json(cart);
});


router.get("/:cid", async (req, res) => {
    const cart = await Cart.findById(req.params.cid).populate("products.product");
    res.json(cart);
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

router.delete("/:cid/products/:pid", async (req, res) => {
    const cart = await Cart.findById(req.params.cid);
    cart.products = cart.products.filter(
        p => p.product.toString() !== req.params.pid
    );
    await cart.save();
    res.json(cart);
});

router.put("/:cid", async (req, res) => {
    const cart = await Cart.findByIdAndUpdate(
        req.params.cid,
        { products: req.body },
        { new: true }
    );
    res.json(cart);
});

router.put("/:cid/products/:pid", async (req, res) => {
    const cart = await Cart.findById(req.params.cid);
    const product = cart.products.find(
        p => p.product.toString() === req.params.pid
    );
    product.quantity = req.body.quantity;
    await cart.save();
    res.json(cart);
});

router.delete("/:cid", async (req, res) => {
    await Cart.findByIdAndUpdate(req.params.cid, { products: [] });
    res.json({ message: "Carrito vaciado" });
});


module.exports = router;
