const fs = require("fs");
const path = "./data/carts.json";

class CartManager {
    constructor() {
        this.carts = this.loadCarts();
    }

    loadCarts() {
        try {
            const data = fs.readFileSync(path, "utf-8");
            return JSON.parse(data);
        } catch {
            return [];
        }
    }

    saveCarts() {
        fs.writeFileSync(path, JSON.stringify(this.carts, null, 2));
    }

    createCart() {
        const newCart = {
            id: this.carts.length + 1,
            products: []
        };

        this.carts.push(newCart);
        this.saveCarts();
        return newCart;
    }

    getCartById(cid) {
        return this.carts.find(c => c.id === Number(cid));
    }

    addProductToCart(cid, pid) {
        const cart = this.getCartById(cid);
        if (!cart) return null;

        const productIndex = cart.products.findIndex(
            p => p.product === Number(pid)
        );

        if (productIndex !== -1) {
            cart.products[productIndex].quantity += 1;
        } else {
            cart.products.push({
                product: Number(pid),
                quantity: 1
            });
        }

        this.saveCarts();
        return cart;
    }
}

module.exports = CartManager;
