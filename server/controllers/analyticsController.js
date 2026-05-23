import Crop from '../models/Crop.js';
import Disease from '../models/Disease.js';
import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendResponse } from '../utils/apiResponse.js';

const monthlyGrowth = [
  { month: 'Jan', rice: 32, wheat: 44, corn: 28, revenue: 62, expense: 41, profit: 21 },
  { month: 'Feb', rice: 45, wheat: 51, corn: 38, revenue: 74, expense: 44, profit: 30 },
  { month: 'Mar', rice: 58, wheat: 57, corn: 46, revenue: 88, expense: 49, profit: 39 },
  { month: 'Apr', rice: 70, wheat: 62, corn: 63, revenue: 97, expense: 53, profit: 44 },
  { month: 'May', rice: 86, wheat: 72, corn: 78, revenue: 126, expense: 66, profit: 60 },
  { month: 'Jun', rice: 94, wheat: 79, corn: 88, revenue: 148, expense: 71, profit: 77 },
];

export const getAnalytics = asyncHandler(async (req, res) => {
  const cropQuery = req.user.role === 'admin' ? {} : { farmerId: req.user._id };
  const [totalUsers, totalCrops, activeCrops, harvestReadyCrops, diseaseReports, cropCategories] = await Promise.all([
    req.user.role === 'admin' ? User.countDocuments() : Promise.resolve(1),
    Crop.countDocuments(cropQuery),
    Crop.countDocuments({ ...cropQuery, status: { $ne: 'Harvest Ready' } }),
    Crop.countDocuments({ ...cropQuery, status: 'Harvest Ready' }),
    Disease.countDocuments(req.user.role === 'admin' ? {} : { farmerId: req.user._id }),
    Crop.aggregate([
      { $match: cropQuery },
      { $group: { _id: '$cropType', value: { $sum: 1 } } },
      { $project: { _id: 0, name: '$_id', value: 1 } },
    ]),
  ]);

  sendResponse(res, 200, 'Analytics fetched successfully', {
    totals: {
      totalUsers,
      totalCrops,
      activeCrops,
      harvestReadyCrops,
      diseaseReports,
      cropHealthScore: 92,
      waterUsage: 38000,
      revenue: 1230000,
    },
    monthlyGrowth,
    yieldData: monthlyGrowth.map((item, index) => ({ month: item.month, yield: [18, 26, 31, 38, 44, 53][index] })),
    revenueData: monthlyGrowth,
    cropCategories: cropCategories.length ? cropCategories : [
      { name: 'Grains', value: 42 },
      { name: 'Vegetables', value: 28 },
      { name: 'Fruits', value: 18 },
      { name: 'Pulses', value: 12 },
    ],
    waterUsageStats: monthlyGrowth.map((item) => ({ month: item.month, expense: item.expense })),
  });
});
