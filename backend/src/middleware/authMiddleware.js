import prisma from '../utils/prisma.js';
import { verifyToken } from '../utils/generateToken.js';

export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith('Bearer')
  ) {
    try {
      token = req.headers.authorization.split(' ')[1];
      const decoded = verifyToken(token);

      const user = await prisma.user.findUnique({
        where: { id: decoded.id },
        include: {
          profile: {
            include: {
              establishment: true,
              department: true,
              programme: true,
            },
          },
        },
      });

      if (!user) {
        return res.status(401).json({ message: 'User not found or token invalid' });
      }

      // Strip sensitive password field
      const { password, ...safeUser } = user;
      req.user = safeUser;
      next();
    } catch (error) {
      console.error('Auth middleware error:', error.message);
      return res.status(401).json({ message: 'Not authorized, token failed or expired' });
    }
  }

  if (!token) {
    return res.status(401).json({ message: 'Not authorized, no token provided' });
  }
};
