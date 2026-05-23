import User from '../models/User.js';
import { asyncHandler } from '../utils/asyncHandler.js';
import { generateToken } from '../utils/generateToken.js';
import { sendResponse } from '../utils/apiResponse.js';
import { uploadImage } from '../services/uploadService.js';

const cookieOptions = {
  httpOnly: true,
  sameSite: 'strict',
  secure: process.env.NODE_ENV === 'production',
  maxAge: 7 * 24 * 60 * 60 * 1000,
};

function serializeUser(user) {
  return {
    id: user._id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    avatar: user.avatar,
    role: user.role,
    createdAt: user.createdAt,
  };
}

async function authenticate(req, res, requiredRole = null) {
  const { email, password } = req.body;
  if (!email || !password) {
    res.status(400);
    throw new Error('Email and password are required');
  }

  const user = await User.findOne({ email });
  if (!user || !(await user.matchPassword(password))) {
    res.status(401);
    throw new Error('Invalid email or password');
  }

  if (requiredRole && user.role !== requiredRole) {
    res.status(403);
    throw new Error(`${requiredRole} access required`);
  }

  const token = generateToken(user);
  const refreshToken = generateToken(user, '30d');
  user.lastLoginAt = new Date();
  await user.save();
  res.cookie('token', token, cookieOptions);
  res.cookie('refreshToken', refreshToken, { ...cookieOptions, maxAge: 30 * 24 * 60 * 60 * 1000 });
  sendResponse(res, 200, 'Login successful', { token, refreshToken, user: serializeUser(user) });
}

export const register = asyncHandler(async (req, res) => {
  const { name, email, password, phone, role = 'farmer' } = req.body;
  if (!name || !email || !password) {
    res.status(400);
    throw new Error('Name, email, and password are required');
  }

  const existing = await User.findOne({ email });
  if (existing) {
    res.status(409);
    throw new Error('Email is already registered');
  }

  const user = await User.create({ name, email, password, phone, role });
  const token = generateToken(user);
  const refreshToken = generateToken(user, '30d');
  res.cookie('token', token, cookieOptions);
  res.cookie('refreshToken', refreshToken, { ...cookieOptions, maxAge: 30 * 24 * 60 * 60 * 1000 });
  sendResponse(res, 201, 'Registration successful', { token, refreshToken, user: serializeUser(user) });
});

export const login = asyncHandler(async (req, res) => authenticate(req, res));
export const adminLogin = asyncHandler(async (req, res) => {
  if (req.body.email !== process.env.ADMIN_EMAIL) {
    res.status(403);
    throw new Error('Only the platform super admin can use admin login');
  }
  return authenticate(req, res, 'admin');
});

export const logout = asyncHandler(async (req, res) => {
  res.clearCookie('token');
  res.clearCookie('refreshToken');
  sendResponse(res, 200, 'Logged out successfully');
});

export const profile = asyncHandler(async (req, res) => {
  sendResponse(res, 200, 'Current user profile', { user: serializeUser(req.user) });
});

export const updateProfile = asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (!user) {
    res.status(404);
    throw new Error('User not found');
  }

  user.name = req.body.name ?? user.name;
  user.phone = req.body.phone ?? user.phone;
  user.avatar = req.file ? await uploadImage(req.file.path, 'agropulse/avatars') : (req.body.avatar ?? user.avatar);
  await user.save();

  sendResponse(res, 200, 'Profile updated successfully', { user: serializeUser(user) });
});
