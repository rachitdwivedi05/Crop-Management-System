import Disease from '../models/Disease.js';
import { uploadImage } from '../services/uploadService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendResponse } from '../utils/apiResponse.js';

export const uploadDiseaseImage = asyncHandler(async (req, res) => {
  if (!req.file) {
    res.status(400);
    throw new Error('Crop image is required');
  }

  const imageUrl = await uploadImage(req.file.path, 'agropulse/disease');
  const report = await Disease.create({
    farmerId: req.user._id,
    cropId: req.body.cropId || undefined,
    imageUrl,
    diseaseName: req.body.diseaseName || 'Early leaf blight',
    confidence: req.body.confidence || 87,
    severity: req.body.severity || 62,
    suggestions: req.body.suggestions || [
      'Apply copper-based fungicide in the next low-wind window.',
      'Remove heavily infected leaves from lower canopy.',
      'Reduce overhead irrigation and improve airflow between rows.',
    ],
  });

  sendResponse(res, 201, 'Disease report saved successfully', report);
});

export const diseaseHistory = asyncHandler(async (req, res) => {
  const query = req.user.role === 'admin' ? {} : { farmerId: req.user._id };
  const reports = await Disease.find(query).sort({ createdAt: -1 }).populate('cropId', 'cropName cropType');
  sendResponse(res, 200, 'Disease history fetched successfully', reports);
});
