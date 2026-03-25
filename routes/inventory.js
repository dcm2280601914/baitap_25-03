var express = require('express');
var router = express.Router();
let inventoryController = require('../controllers/inventory');

/* GET inventories listing. */
router.get('/', async function (req, res, next) {
  try {
    let data = await inventoryController.getAllInventory();
    res.send(data);
  } catch (error) {
    res.status(error.status || 500).send(error.message);
  }
});

router.get('/:id', async function (req, res, next) {
  try {
    let id = req.params.id;
    let result = await inventoryController.getInventoryById(id);
    res.send(result);
  } catch (error) {
    res.status(error.status || 404).send(error.message);
  }
});

router.post('/add_stock', async function (req, res, next) {
  try {
    let {product, quantity} = req.body;
    let result = await inventoryController.addStock(product, quantity);
    res.send(result);
  } catch (error) {
    res.status(error.status || 400).send(error.message);
  }
});

router.post('/remove_stock', async function (req, res, next) {
  try {
    let {product, quantity} = req.body;
    let result = await inventoryController.removeStock(product, quantity);
    res.send(result);
  } catch (error) {
    res.status(error.status || 400).send(error.message);
  }
});

router.post('/reservation', async function (req, res, next) {
  try {
    let {product, quantity} = req.body;
    let result = await inventoryController.reserveStock(product, quantity);
    res.send(result);
  } catch (error) {
    res.status(error.status || 400).send(error.message);
  }
});

router.post('/sold', async function (req, res, next) {
  try {
    let {product, quantity} = req.body;
    let result = await inventoryController.sellStock(product, quantity);
    res.send(result);
  } catch (error) {
    res.status(error.status || 400).send(error.message);
  }
});

module.exports = router;
