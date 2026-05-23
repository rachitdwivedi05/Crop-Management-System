import jwt from 'jsonwebtoken';

export function generateToken(user, expiresIn = '7d') {
  return jwt.sign({ id: user._id, role: user.role }, process.env.JWT_SECRET, {
    expiresIn,
  });
}
