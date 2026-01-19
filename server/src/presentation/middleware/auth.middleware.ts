import { Request, Response, NextFunction } from 'express';
import { PrismaClient } from '@prisma/client';
import { UnauthorizedError, ForbiddenError } from '../../shared/errors/app-error';

const prisma = new PrismaClient();

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
    role: string;
  };
}

// Better-auth cookie names (production uses __Secure- prefix)
const SESSION_COOKIE_NAME = 'better-auth.session_token';
const SECURE_SESSION_COOKIE_NAME = '__Secure-better-auth.session_token';

export const authenticate = async (req: AuthRequest, res: Response, next: NextFunction): Promise<void> => {
  try {
    // Get session token from cookies (check both secure and non-secure names)
    const rawSessionToken = req.cookies?.[SECURE_SESSION_COOKIE_NAME] || req.cookies?.[SESSION_COOKIE_NAME];

    if (!rawSessionToken) {
      throw new UnauthorizedError('Authentication required');
    }
    const decodedToken = decodeURIComponent(rawSessionToken);
    const sessionToken = decodedToken.split('.')[0];

    if (!sessionToken) {
      throw new UnauthorizedError('Invalid session format');
    }

    // Look up session in database
    const session = await prisma.session.findUnique({
      where: { token: sessionToken },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            role: true,
            banned: true,
          },
        },
      },
    });

    if (!session) {
      throw new UnauthorizedError('Invalid session');
    }

    // Check if session is expired
    if (new Date() > session.expiresAt) {
      throw new UnauthorizedError('Session expired');
    }

    // Check if user is banned
    if (session.user.banned) {
      throw new UnauthorizedError('Your account has been banned');
    }

    // Attach user to request
    req.user = {
      userId: session.user.id,
      email: session.user.email,
      role: session.user.role,
    };

    next();
  } catch (error) {
    if (error instanceof UnauthorizedError) {
      next(error);
    } else {
      next(new UnauthorizedError('Authentication failed'));
    }
  }
};

export const authorize = (...allowedRoles: string[]) => {
  return (req: AuthRequest, res: Response, next: NextFunction): void => {
    if (!req.user) {
      throw new UnauthorizedError('Authentication required');
    }

    if (!allowedRoles.includes(req.user.role)) {
      throw new ForbiddenError('Insufficient permissions');
    }

    next();
  };
};
