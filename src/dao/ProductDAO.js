const Product = require("../models/Product");

class ProductDAO {
    async getProducts(filters, options) {
        return Product.paginate(filters, options);
    }

    async getById(id) {
        return Product.findById(id);
    }

    async create(data) {
        return Product.create(data);
    }

    async update(id, data) {
        return Product.findByIdAndUpdate(id, data, { new: true });
    }

    async delete(id) {
        return Product.findByIdAndDelete(id);
    }
}

module.exports = new ProductDAO();
