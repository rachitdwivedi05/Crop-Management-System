import MarketplaceItem from '../models/MarketplaceItem.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendResponse } from '../utils/apiResponse.js';

export const getMarketplaceItems = asyncHandler(async (req, res) => {
  const items = await MarketplaceItem.find().sort({ createdAt: -1 });
  sendResponse(res, 200, 'Marketplace items fetched successfully', items);
});

export const createMarketplaceItem = asyncHandler(async (req, res) => {
  const item = await MarketplaceItem.create({ ...req.body, ownerId: req.user._id });
  sendResponse(res, 201, 'Marketplace item created successfully', item);
});
