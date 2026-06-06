const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');

const employeeRoutes = require('./routes/employeeRoutes');
const productionRoutes = require('./routes/productionRoutes');
const inventoryRoutes = require('./routes/inventoryRoutes');
const salesRoutes = require('./routes/salesRoutes');

const app = express();

app.use(cors());
app.use(bodyParser.json());

app.use('/static', express.static('public'));

// Login Page
app.get('/', (req, res) => {
    res.sendFile(__dirname + '/public/login.html');
});

// Dashboard
app.get('/dashboard', (req, res) => {
    res.sendFile(__dirname + '/public/index.html');
});

// Test Route
app.get('/test', (req, res) => {
    res.send('Server Working');
});

// APIs
app.use('/employees', employeeRoutes);
app.use('/production', productionRoutes);
app.use('/inventory', inventoryRoutes);
app.use('/sales', salesRoutes);

app.listen(5000, () => {
    console.log('Server Running on Port 5000');
});