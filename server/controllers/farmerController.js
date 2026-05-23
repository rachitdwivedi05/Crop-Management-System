import FarmerProfile from '../models/FarmerProfile.js';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendResponse } from '../utils/apiResponse.js';

export const upsertFarmerProfile = asyncHandler(async (req, res) => {
  const profile = await FarmerProfile.findOneAndUpdate(
    { userId: req.user._id },
    { ...req.body, userId: req.user._id },
    { upsert: true, new: true, runValidators: true },
  );
  sendResponse(res, 200, 'Farmer profile saved successfully', profile);
});

export const getFarmerProfiles = asyncHandler(async (req, res) => {
  const profiles = await FarmerProfile.find({ verificationStatus: 'verified' })
    .populate('userId', 'name avatar phone isVerified')
    .sort({ rating: -1, totalSales: -1 })
    .limit(40);
  sendResponse(res, 200, 'Farmer profiles fetched successfully', profiles);
});

export const verifyFarmer = asyncHandler(async (req, res) => {
  const profile = await FarmerProfile.findByIdAndUpdate(
    req.params.id,
    { verificationStatus: req.body.status || 'verified' },
    { new: true },
  );
  if (!profile) {
    res.status(404);
    throw new Error('Farmer profile not found');
  }
  await User.findByIdAndUpdate(profile.userId, { isVerified: profile.verificationStatus === 'verified' });
  sendResponse(res, 200, 'Farmer verification updated', profile);
});
