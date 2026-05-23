import Product from '../models/Product.js';
import { listProducts } from '../services/productService.js';
import { uploadImage } from '../services/uploadService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendResponse } from '../utils/apiResponse.js';

export const getProducts = asyncHandler(async (req, res) => {
  const data = await listProducts(req.query);
  sendResponse(res, 200, 'Products fetched successfully', data);
});

export const getProductById = asyncHandler(async (req, res) => {
  const product = await Product.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } }, { new: true })
    .populate('farmerId', 'name phone avatar isVerified');
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  sendResponse(res, 200, 'Product fetched successfully', product);
});

export const createProduct = asyncHandler(async (req, res) => {
  const images = req.files?.length
    ? await Promise.all(req.files.map((file) => uploadImage(file.path, 'agropulse/products')))
    : [];

  const product = await Product.create({
    ...req.body,
    farmerId: req.user._id,
    images,
    location: {
      state: req.body.state,
      district: req.body.district,
      market: req.body.market || '',
    },
  });

  sendResponse(res, 201, 'Product listed successfully', product);
});

export const updateProduct = asyncHandler(async (req, res) => {
  const query = req.user.role === 'admin' ? { _id: req.params.id } : { _id: req.params.id, farmerId: req.user._id };
  const product = await Product.findOneAndUpdate(query, req.body, { new: true });
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  sendResponse(res, 200, 'Product updated successfully', product);
});

export const removeProduct = asyncHandler(async (req, res) => {
  const query = req.user.role === 'admin' ? { _id: req.params.id } : { _id: req.params.id, farmerId: req.user._id };
  const product = await Product.findOneAndUpdate(query, { status: 'removed' }, { new: true });
  if (!product) {
    res.status(404);
    throw new Error('Product not found');
  }
  sendResponse(res, 200, 'Product removed successfully');
});
