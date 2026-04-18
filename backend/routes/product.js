const express = require('express');
const router = express.Router();
const product = require('../models/product');
const upload = require('../middleware/upload');


// CREATE (Add Product with Image)
router.post('/product', upload.single('image'), async (req, res) => {
  try {
    const { name, price, quantity, description } = req.body;

    const newProduct = new product({
      name,
      price,
      quantity,
      description,
      image: req.file ? req.file.filename : null
    });

    await newProduct.save();

    res.status(201).json({
      message: 'Product Added Successfully',
      data: newProduct
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// READ (Get All Products)
router.get('/product', async (req, res) => {
  try {
    const products = await product.find();
    res.json(products);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// READ (Get Single Product)
router.get('/product/:id', async (req, res) => {
  try {
    const data = await product.findById(req.params.id);
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// UPDATE (Edit Product)
router.put('/product/:id', async (req, res) => {
  try {
    const updated = await product.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true }
    );

    res.json({
      message: 'Product Updated',
      data: updated
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});


// DELETE (Remove Product)
router.delete('/product/:id', async (req, res) => {
  try {
    await product.findByIdAndDelete(req.params.id);

    res.json({
      message: 'Product Deleted'
    });

  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;