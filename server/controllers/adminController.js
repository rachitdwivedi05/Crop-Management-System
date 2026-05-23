import Crop from '../models/Crop.js';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendResponse } from '../utils/apiResponse.js';

export const getUsers = asyncHandler(async (req, res) => {
  const users = await User.find().select('-password').sort({ createdAt: -1 });
  sendResponse(res, 200, 'Users fetched successfully', users);
});

export const deleteUser = asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  await Promise.all([Crop.deleteMany({ farmerId: user._id }), user.deleteOne()]);
  sendResponse(res, 200, 'User deleted successfully');
});

export const adminAnalytics = asyncHandler(async (req, res) => {
  const [totalUsers, totalCrops, admins, farmers] = await Promise.all([
    User.countDocuments(),
    Crop.countDocuments(),
    User.countDocuments({ role: 'admin' }),
    User.countDocuments({ role: 'farmer' }),
  ]);

  sendResponse(res, 200, 'Admin analytics fetched successfully', {
    totalUsers,
    totalCrops,
    admins,
    farmers,
    buyers: await User.countDocuments({ role: 'buyer' }),
    activeCrops: await Crop.countDocuments({ status: { $ne: 'Harvest Ready' } }),
    harvestReadyCrops: await Crop.countDocuments({ status: 'Harvest Ready' }),
  });
});
