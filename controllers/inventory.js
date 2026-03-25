let Inventory = require('../schemas/inventory');

module.exports = {
    getAllInventory: async function () {
        return await Inventory.find().populate('product', 'title price images category').lean();
    },

    getInventoryById: async function (id) {
        let inventory = await Inventory.findById(id).populate('product', 'title price images category');
        if (!inventory) {
            const error = new Error('Inventory not found');
            error.status = 404;
            throw error;
        }
        return inventory;
    },

    addStock: async function (productId, quantity) {
        if (quantity <= 0) {
            const error = new Error('Quantity must be greater than 0');
            error.status = 400;
            throw error;
        }
        let inventory = await Inventory.findOneAndUpdate(
            {product: productId},
            {$inc: {stock: quantity}},
            {new: true, runValidators: true}
        ).populate('product', 'title price images category');
        if (!inventory) {
            const error = new Error('Inventory for this product not found');
            error.status = 404;
            throw error;
        }
        return inventory;
    },

    removeStock: async function (productId, quantity) {
        if (quantity <= 0) {
            const error = new Error('Quantity must be greater than 0');
            error.status = 400;
            throw error;
        }
        let inventory = await Inventory.findOne({product: productId});
        if (!inventory || inventory.stock < quantity) {
            const error = new Error('Insufficient stock');
            error.status = 400;
            throw error;
        }
        return await Inventory.findOneAndUpdate(
            {product: productId},
            {$inc: {stock: -quantity}},
            {new: true, runValidators: true}
        ).populate('product', 'title price images category');
    },

    reserveStock: async function (productId, quantity) {
        if (quantity <= 0) {
            const error = new Error('Quantity must be greater than 0');
            error.status = 400;
            throw error;
        }
        let inventory = await Inventory.findOne({product: productId});
        if (!inventory || inventory.stock < quantity) {
            const error = new Error('Insufficient stock for reservation');
            error.status = 400;
            throw error;
        }
        return await Inventory.findOneAndUpdate(
            {product: productId},
            {$inc: {stock: -quantity, reserved: quantity}},
            {new: true, runValidators: true}
        ).populate('product', 'title price images category');
    },

    sellStock: async function (productId, quantity) {
        if (quantity <= 0) {
            const error = new Error('Quantity must be greater than 0');
            error.status = 400;
            throw error;
        }
        let inventory = await Inventory.findOne({product: productId});
        if (!inventory || inventory.reserved < quantity) {
            const error = new Error('Insufficient reserved stock for sale');
            error.status = 400;
            throw error;
        }
        return await Inventory.findOneAndUpdate(
            {product: productId},
            {$inc: {reserved: -quantity, soldCount: quantity}},
            {new: true, runValidators: true}
        ).populate('product', 'title price images category');
    }
};
