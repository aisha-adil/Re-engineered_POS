const express = require('express');
const router = express.Router();
const posController = require('../controllers/posController');

router.get('/products', posController.getProducts);
router.post('/checkout', posController.processSale);

module.exports = router;
