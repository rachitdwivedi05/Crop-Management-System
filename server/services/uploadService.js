import fs from 'fs/promises';
import { configureCloudinary } from '../config/cloudinary.js';

export async function uploadImage(filePath, folder = 'agropulse') {
  const cloudinary = configureCloudinary();

  if (!filePath) return '';
  if (!cloudinary) return filePath.replaceAll('\\', '/');

  const result = await cloudinary.uploader.upload(filePath, { folder });
  await fs.unlink(filePath).catch(() => {});
  return result.secure_url;
}
