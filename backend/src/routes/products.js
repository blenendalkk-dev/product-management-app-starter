import express from 'express';
import Product from '../models/Product.js';

const router = express.Router();

// GET /products - list with optional ?search=&category=
router.get('/', async (req, res, next) => {
  try {
    const { search = '', category } = req.query;
    const q = {};
    if (search) {
      q.$or = [
        { name: new RegExp(search, 'i') },
        { description: new RegExp(search, 'i') },
        { category: new RegExp(search, 'i') }
      ];
    }
    if (category) q.category = category;
    const products = await Product.find(q).sort({ createdAt: -1 });
    res.json(products);
  } catch (err) {
    next(err);
  }
});

// GET /products/:id
router.get('/:id', async (req, res, next) => {
  try {
    const prod = await Product.findById(req.params.id);
    if (!prod) return res.status(404).json({ message: 'Product not found' });
    res.json(prod);
  } catch (err) {
    next(err);
  }
});

// POST /products
router.post('/', async (req, res, next) => {
  try {
    const { name, price, description, category, stock, imageURL = '' } = req.body;
    if (name == null || description == null || category == null || price == null || stock == null) {
      return res.status(400).json({ message: 'name, price, description, category, and stock are required' });
    }
    if (isNaN(Number(price)) || isNaN(Number(stock))) {
      return res.status(400).json({ message: 'price and stock must be numbers' });
    }
    const created = await Product.create({
      name: String(name).trim(),
      price: Number(price),
      description: String(description).trim(),
      category: String(category).trim(),
      stock: Number(stock),
      imageURL: imageURL || ''
    });
    res.status(201).json(created);
  } catch (err) {
    next(err);
  }
});

// PUT /products/:id
router.put('/:id', async (req, res, next) => {
  try {
    const { name, price, description, category, stock, imageURL } = req.body;
    const payload = {};
    if (name !== undefined) payload.name = String(name).trim();
    if (price !== undefined) {
      if (isNaN(Number(price))) return res.status(400).json({ message: 'price must be a number' });
      payload.price = Number(price);
    }
    if (description !== undefined) payload.description = String(description).trim();
    if (category !== undefined) payload.category = String(category).trim();
    if (stock !== undefined) {
      if (isNaN(Number(stock))) return res.status(400).json({ message: 'stock must be a number' });
      payload.stock = Number(stock);
    }
    if (imageURL !== undefined) payload.imageURL = imageURL;

    const updated = await Product.findByIdAndUpdate(req.params.id, payload, {
      new: true,
      runValidators: true
    });
    if (!updated) return res.status(404).json({ message: 'Product not found' });
    res.json(updated);
  } catch (err) {
    next(err);
  }
});

// DELETE /products/:id
router.delete('/:id', async (req, res, next) => {
  try {
    const deleted = await Product.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Product not found' });
    res.json({ message: 'Deleted', id: deleted._id });
  } catch (err) {
    next(err);
  }
});

export default router;
