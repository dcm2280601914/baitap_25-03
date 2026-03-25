let mongoose = require('mongoose');
const Inventory = require('./inventory');
let productSchema = mongoose.Schema({
    title: {
        type: String,
        required: true,
        unique: true
    }, slug: {
        type: String,
        unique: true
    }, price: {
        type: Number,
        min: 0
    },
    description: {
        type: String,
        default: ""
    },
    images: {
        type: [String],
        default: ["https://placehold.co/600x400"]
    },
    isDeleted: {
        type: Boolean,
        default: false
    },
    category: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'category',
        required: true
    }

}, {
    timestamps: true
});

productSchema.post('save', async function(doc, next) {
  try {
    const existing = await Inventory.findOne({product: doc._id});
    if (!existing) {
      await new Inventory({product: doc._id}).save();
    }
    next();
  } catch (err) {
    next(err);
  }
});

module.exports = new mongoose.model('product', productSchema);
