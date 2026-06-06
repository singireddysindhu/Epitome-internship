const express = require('express');
const router = express.Router();

router.get('/', (req, res) => {

    res.json([
        {
            id: 1,
            executive_name: 'Ramesh',
            orders_collected: 150
        },
        {
            id: 2,
            executive_name: 'Suresh',
            orders_collected: 220
        },
        {
            id: 3,
            executive_name: 'Mahesh',
            orders_collected: 180
        }
    ]);

});

module.exports = router;
