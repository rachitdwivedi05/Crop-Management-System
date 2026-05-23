import Crop from '../models/Crop.js';
import { uploadImage } from '../services/uploadService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendResponse } from '../utils/apiResponse.js';

function cropQueryForRole(req) {
  return req.user.role === 'admin' ? {} : { farmerId: req.user._id };
}

export const getCrops = asyncHandler(async (req, res) => {
  const { search = '', status, page = 1, limit = 9 } = req.query;
  const query = cropQueryForRole(req);

  if (search) query.$text = { $search: search };
  if (status && status !== 'All') query.status = status;

  const skip = (Number(page) - 1) * Number(limit);
  const [items, total] = await Promise.all([
    Crop.find(query).sort({ createdAt: -1 }).skip(skip).limit(Number(limit)),
    Crop.countDocuments(query),
  ]);

  sendResponse(res, 200, 'Crops fetched successfully', {
    items,
    pagination: {
      total,
      page: Number(page),
      pages: Math.ceil(total / Number(limit)) || 1,
    },
  });
});

export const getCropById = asyncHandler(async (req, res) => {
  const crop = await Crop.findOne({ _id: req.params.id, ...cropQueryForRole(req) });
  if (!crop) {
    res.status(404);
    throw new Error('Crop not found');
  }
  sendResponse(res, 200, 'Crop details fetched successfully', crop);
});

export const createCrop = asyncHandler(async (req, res) => {
  const cropImage = req.file ? await uploadImage(req.file.path, 'agropulse/crops') : req.body.cropImage;
  const crop = await Crop.create({
    ...req.body,
    cropImage,
    farmerId: req.user._id,
  });
  sendResponse(res, 201, 'Crop created successfully', crop);
});

export const updateCrop = asyncHandler(async (req, res) => {
  const crop = await Crop.findOne({ _id: req.params.id, ...cropQueryForRole(req) });
  if (!crop) {
    res.status(404);
    throw new Error('Crop not found');
  }

  const cropImage = req.file ? await uploadImage(req.file.path, 'agropulse/crops') : req.body.cropImage;
  Object.assign(crop, req.body, cropImage ? { cropImage } : {});
  await crop.save();
  sendResponse(res, 200, 'Crop updated successfully', crop);
});

export const deleteCrop = asyncHandler(async (req, res) => {
  const crop = await Crop.findOneAndDelete({ _id: req.params.id, ...cropQueryForRole(req) });
  if (!crop) {
    res.status(404);
    throw new Error('Crop not found');
  }
  sendResponse(res, 200, 'Crop deleted successfully');
});
