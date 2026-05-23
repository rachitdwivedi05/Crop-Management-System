import { getWeatherByCity } from '../services/weatherService.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { sendResponse } from '../utils/apiResponse.js';

export const getWeather = asyncHandler(async (req, res) => {
  const weather = await getWeatherByCity(req.query.city);
  sendResponse(res, 200, 'Weather fetched successfully', weather);
});
