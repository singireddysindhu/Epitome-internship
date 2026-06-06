const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {

    res.json([
        {
            id: 1,
            product_name: 'Laptop',
            units_produced: 500
        },
        {
            id: 2,
            product_name: 'Mouse',
            units_produced: 1200
        },
        {
            id: 3,
            product_name: 'Keyboard',
            units_produced: 800
        }
    ]);

});

module.exports = router;
