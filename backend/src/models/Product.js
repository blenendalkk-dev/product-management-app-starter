import mongoose from 'mongoose';

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    price: {
      type: Number,
      required: [true, 'Price is required'],
      min: [0, 'Price must be >= 0']
    },
    description: {
      type: String,
      required: [true, 'Description is required'],
      trim: true
    },
    category: { type: String, required: [true, 'Category is required'], trim: true },
    stock: {
      type: Number,
      required: [true, 'Stock is required'],
      min: [0, 'Stock must be >= 0']
    },
    imageURL: { type: String, default: '' }
  },
  { timestamps: true }
);

export default mongoose.model('Product', ProductSchema);
