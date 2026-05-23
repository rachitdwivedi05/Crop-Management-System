import Product from '../models/Product.js';

export async function listProducts({ search = '', crop, state, sort = 'latest', page = 1, limit = 12 }) {
  const query = { status: 'active' };
  if (search) query.$text = { $search: search };
  if (crop) query.cropName = new RegExp(crop, 'i');
  if (state) query['location.state'] = new RegExp(state, 'i');

  const sortMap = {
    latest: { createdAt: -1 },
    price_low: { pricePerUnit: 1 },
    price_high: { pricePerUnit: -1 },
    quantity: { quantity: -1 },
  };
  const skip = (Number(page) - 1) * Number(limit);

  const [items, total] = await Promise.all([
    Product.find(query)
      .populate('farmerId', 'name phone avatar isVerified')
      .sort(sortMap[sort] || sortMap.latest)
      .skip(skip)
      .limit(Number(limit)),
    Product.countDocuments(query),
  ]);

  return {
    items,
    pagination: { total, page: Number(page), pages: Math.ceil(total / Number(limit)) || 1 },
  };
}
