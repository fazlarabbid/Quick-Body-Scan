import crypto from 'crypto';

// Encryption key derived from environment or master fallback
const MASTER_SECRET = process.env.CONFIG_ENCRYPTION_SECRET || process.env.GEMINI_API_KEY || 'interactions-api-secure-key-2026-bangladesh-body-scan';
const ALGORITHM = 'aes-256-gcm';
const IV_LENGTH = 16;
const KEY = crypto.createHash('sha256').update(MASTER_SECRET).digest();

/**
 * Encrypts a string at rest using AES-256-GCM
 */
export function encryptText(plainText: string): string {
  if (!plainText) return '';
  const iv = crypto.randomBytes(IV_LENGTH);
  const cipher = crypto.createCipheriv(ALGORITHM, KEY, iv);
  
  let encrypted = cipher.update(plainText, 'utf8', 'hex');
  encrypted += cipher.final('hex');
  const authTag = cipher.getAuthTag().toString('hex');
  
  // Format: iv:authTag:encrypted
  return `${iv.toString('hex')}:${authTag}:${encrypted}`;
}

/**
 * Decrypts an encrypted string server-side
 */
export function decryptText(encryptedPayload: string): string {
  if (!encryptedPayload) return '';
  try {
    const parts = encryptedPayload.split(':');
    if (parts.length !== 3) {
      // If legacy unencrypted key or raw key, return as is
      return encryptedPayload;
    }
    
    const [ivHex, authTagHex, encryptedHex] = parts;
    const iv = Buffer.from(ivHex, 'hex');
    const authTag = Buffer.from(authTagHex, 'hex');
    const decipher = crypto.createDecipheriv(ALGORITHM, KEY, iv);
    
    decipher.setAuthTag(authTag);
    let decrypted = decipher.update(encryptedHex, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  } catch (err) {
    console.error('Failed to decrypt text:', err);
    return '';
  }
}

/**
 * Generates a masked API key representation for client-side display
 * e.g. "••••••••3f9a"
 */
export function maskApiKey(apiKey: string): string {
  if (!apiKey) return '••••••••';
  const clean = apiKey.trim();
  if (clean.length <= 4) return '••••' + clean;
  const lastFour = clean.slice(-4);
  return '••••••••' + lastFour;
}
