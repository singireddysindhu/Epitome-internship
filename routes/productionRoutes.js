const express = require('express');
const router = express.Router();
const db = require('../config/db');

router.get('/', (req, res) => {

    db.query('SELECT * FROM production', (err, results) => {

        if(err){
            res.status(500).json(err);
        }else{
            res.json(results);
        }

    });

});

module.exports = router;