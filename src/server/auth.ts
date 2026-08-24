import { Request, Response, NextFunction } from 'express';
import crypto from 'crypto';
import { AuditLogStore } from './db';

export interface AdminUser {
  id: string;
  username: string;
  name: string;
  role: 'admin';
}

const AUTH_SECRET = process.env.ADMIN_AUTH_SECRET || 'admin-interactions-auth-token-secret-2026';
// In-memory active tokens (token -> AdminUser + expiresAt)
interface ActiveSession {
  user: AdminUser;
  expiresAt: number;
}
const activeSessions = new Map<string, ActiveSession>();

// Login rate limiter: IP -> { failedAttempts, lockUntil, windowStart, totalRequests }
interface IpRateState {
  failedAttempts: number;
  lockUntil: number;
  windowStart: number;
  totalRequests: number;
}
const ipRateMap = new Map<string, IpRateState>();

export function checkLoginRateLimit(ip: string): { allowed: boolean; remainingWaitSec?: number } {
  const now = Date.now();
  const state = ipRateMap.get(ip) || {
    failedAttempts: 0,
    lockUntil: 0,
    windowStart: now,
    totalRequests: 0,
  };

  // If currently locked out due to excessive failed attempts
  if (state.lockUntil > now) {
    const remainingWaitSec = Math.ceil((state.lockUntil - now) / 1000);
    return { allowed: false, remainingWaitSec };
  }

  // Reset 15-minute window if expired
  if (now - state.windowStart > 15 * 60 * 1000) {
    state.failedAttempts = 0;
    state.windowStart = now;
    state.totalRequests = 0;
  }

  state.totalRequests++;
  ipRateMap.set(ip, state);
  return { allowed: true };
}

export function recordFailedLogin(ip: string): void {
  const now = Date.now();
  const state = ipRateMap.get(ip) || {
    failedAttempts: 0,
    lockUntil: 0,
    windowStart: now,
    totalRequests: 0,
  };

  state.failedAttempts++;
  // Lock out for 5 minutes after 5 failed attempts, 15 minutes after 10 failed attempts
  if (state.failedAttempts >= 10) {
    state.lockUntil = now + 15 * 60 * 1000;
  } else if (state.failedAttempts >= 5) {
    state.lockUntil = now + 5 * 60 * 1000;
  }

  ipRateMap.set(ip, state);
}

export function recordSuccessfulLogin(ip: string): void {
  const state = ipRateMap.get(ip);
  if (state) {
    state.failedAttempts = 0;
    state.lockUntil = 0;
  }
}

/**
 * General API Rate limiter tracker: IP -> { count, resetTime }
 */
const apiRateMap = new Map<string, { count: number; resetTime: number }>();

export function checkRateLimit(ip: string, maxAttempts = 60, windowMs = 60000): boolean {
  const now = Date.now();
  const entry = apiRateMap.get(ip);

  if (!entry || now > entry.resetTime) {
    apiRateMap.set(ip, { count: 1, resetTime: now + windowMs });
    return true;
  }

  entry.count++;
  if (entry.count > maxAttempts) {
    return false;
  }
  return true;
}

/**
 * Generate a cryptographically random session token
 */
export function createSessionToken(user: AdminUser, durationHours = 24): string {
  const randomBytes = crypto.randomBytes(32).toString('hex');
  const signature = crypto.createHmac('sha256', AUTH_SECRET).update(`${user.id}:${user.role}:${randomBytes}`).digest('hex');
  const token = `adm_${randomBytes}.${signature}`;

  activeSessions.set(token, {
    user,
    expiresAt: Date.now() + durationHours * 3600 * 1000,
  });

  return token;
}

/**
 * Validate session token
 */
export function validateSessionToken(token: string): AdminUser | null {
  if (!token) return null;
  const session = activeSessions.get(token);
  if (!session) return null;

  if (Date.now() > session.expiresAt) {
    activeSessions.delete(token);
    return null;
  }

  return session.user;
}

/**
 * Invalidate session token
 */
export function invalidateSessionToken(token: string): void {
  activeSessions.delete(token);
}

// Extend Express Request type
export interface AuthenticatedRequest extends Request {
  adminUser?: AdminUser;
}

/**
 * Strict Server-Side Role Check Middleware
 * Requires role = "admin". Returns generic 404 without leaking route existence to unauthorized probers.
 */
export function requireAdminAuth(req: AuthenticatedRequest, res: Response, next: NextFunction) {
  const ip = req.ip || req.socket.remoteAddress || 'unknown';

  if (!checkRateLimit(ip)) {
    return res.status(429).json({
      error: 'Too Many Requests',
    });
  }

  const authHeader = req.headers.authorization;
  let token = '';

  if (authHeader && authHeader.startsWith('Bearer ')) {
    token = authHeader.substring(7);
  } else if (req.headers['x-admin-token']) {
    token = String(req.headers['x-admin-token']);
  }

  if (!token) {
    AuditLogStore.log({
      admin_id: 'anonymous',
      admin_name: 'Unauthenticated Probe',
      action: 'UNAUTHORIZED_ACCESS_ATTEMPT',
      details: `Attempted access to ${req.method} ${req.originalUrl} without authorization header`,
      ip_address: ip,
    });

    // Return generic 404 to avoid confirming the existence of privileged admin endpoints
    return res.status(404).json({
      error: 'Not Found',
    });
  }

  const user = validateSessionToken(token);
  if (!user || user.role !== 'admin') {
    AuditLogStore.log({
      admin_id: user?.id || 'invalid_token',
      admin_name: user?.name || 'Invalid/Non-Admin User',
      action: 'UNAUTHORIZED_ACCESS_ATTEMPT',
      details: `Rejected access to ${req.method} ${req.originalUrl} (Invalid token or role: ${user?.role || 'none'})`,
      ip_address: ip,
    });

    // Return generic 404 so non-admin sessions or forged tokens receive generic Not Found
    return res.status(404).json({
      error: 'Not Found',
    });
  }

  req.adminUser = user;
  next();
}
