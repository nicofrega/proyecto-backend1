const fs = require("fs");
const path = "./data/products.json";

class ProductManager {
    constructor() {
        this.products = this.loadProducts();
    }

    loadProducts() {
        try {
            return JSON.parse(fs.readFileSync(path, "utf-8"));
        } catch {
            return [];
        }
    }

    saveProducts() {
        fs.writeFileSync(path, JSON.stringify(this.products, null, 2));
    }

    getAll() {
        return this.products;
    }

    getById(id) {
        return this.products.find(p => p.id === Number(id));
    }

    add(product) {
        const newProduct = {
            id: this.products.length + 1,
            status: true,
            ...product
        };

        this.products.push(newProduct);
        this.saveProducts();
        return newProduct;
    }

    update(id, data) {
        const index = this.products.findIndex(p => p.id === Number(id));
        if (index === -1) return null;

        this.products[index] = {
            ...this.products[index],
            ...data,
            id: this.products[index].id
        };

        this.saveProducts();
        return this.products[index];
    }

    delete(id) {
        const index = this.products.findIndex(p => p.id === Number(id));
        if (index === -1) return null;

        const deleted = this.products.splice(index, 1);
        this.saveProducts();
        return deleted[0];
    }
}

module.exports = ProductManager;
