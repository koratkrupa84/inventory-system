const express = require('express');
const cors = require('cors');
require('dotenv').config();
const connectDB = require('./config');

const productRoutes = require('./routes/product');

const port  = process.env.PORT || 5000;


const app = express();
app.use(cors());
app.use(express.json());

app.use('/uploads', express.static('uploads'));
app.get('/', (req, res) =>{
     res.send('Welcome to Inventory Management System API');
})
app.use('/api', productRoutes);

connectDB();

app.listen(port, () =>{
     console.log(`Server is running on port ${port}`);
})