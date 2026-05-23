import { getMandiPrices, getMandiTrends } from '../services/mandiService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendResponse } from '../utils/apiResponse.js';

export const mandiPrices = asyncHandler(async (req, res) => {
  const prices = await getMandiPrices(req.query);
  sendResponse(res, 200, 'Mandi prices fetched successfully', {
    prices,
    trends: getMandiTrends(prices),
  });
});
