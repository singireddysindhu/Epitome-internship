const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {

    res.json([
        {
            id: 1,
            product_name: 'Laptop',
            stock_quantity: 120
        },
        {
            id: 2,
            product_name: 'Mouse',
            stock_quantity: 350
        },
        {
            id: 3,
            product_name: 'Keyboard',
            stock_quantity: 200
        }
    ]);

});

module.exports = router;
