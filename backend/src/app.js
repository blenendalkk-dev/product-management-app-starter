import express from 'express';
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';
import productsRouter from './routes/products.js';
import { errorHandler, notFound } from './middleware/errorHandler.js';

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

// DB
const MONGO_URI = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/product_app';
mongoose
  .connect(MONGO_URI, { dbName: 'product_app' })
  .then(() => console.log('✅ MongoDB connected'))
  .catch((err) => console.error('MongoDB connection error:', err.message));

// Routes
app.get('/', (req, res) => res.json({ message: 'Product API up' }));
app.use('/products', productsRouter);

// 404 + Errors
app.use(notFound);
app.use(errorHandler);

export default app;
