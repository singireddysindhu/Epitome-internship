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
    res.sendFile(__dirname + '/public/dashboard.html');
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

// Render Port
const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Server Running on Port ${PORT}`);
});
