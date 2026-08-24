import fs from 'fs';
import path from 'path';
import crypto from 'crypto';
import { encryptText, decryptText, maskApiKey } from './crypto';

export type ApiProvider = 'gemini' | 'openai' | 'custom';

export interface ApiConfigRecord {
  id: string;
  name: string;
  provider: ApiProvider;
  encrypted_api_key: string;
  masked_key: string;
  endpoint_url?: string;
  enabled: boolean;
  created_by: string;
  updated_by: string;
  created_at: string;
  updated_at: string;
}

export type AuditAction =
  | 'CREATE_CONFIG'
  | 'UPDATE_CONFIG'
  | 'ROTATE_KEY'
  | 'DELETE_CONFIG'
  | 'TOGGLE_CONFIG'
  | 'TEST_CONNECTION'
  | 'LOGIN_SUCCESS'
  | 'LOGIN_FAILED'
  | 'LOGOUT'
  | 'UNAUTHORIZED_ACCESS_ATTEMPT';


export interface AuditLogRecord {
  id: string;
  admin_id: string;
  admin_name: string;
  action: AuditAction;
  target_id?: string;
  target_name?: string;
  details: string;
  ip_address?: string;
  timestamp: string;
}

interface DatabaseSchema {
  api_configs: ApiConfigRecord[];
  audit_logs: AuditLogRecord[];
}

const DATA_DIR = path.join(process.cwd(), 'data');
const DB_FILE = path.join(DATA_DIR, 'interactions_db.json');

// Ensure data directory exists
if (!fs.existsSync(DATA_DIR)) {
  try {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  } catch (e) {
    console.error('Failed to create data directory:', e);
  }
}

function loadDatabase(): DatabaseSchema {
  try {
    if (fs.existsSync(DB_FILE)) {
      const data = fs.readFileSync(DB_FILE, 'utf8');
      const parsed = JSON.parse(data);
      return {
        api_configs: Array.isArray(parsed.api_configs) ? parsed.api_configs : [],
        audit_logs: Array.isArray(parsed.audit_logs) ? parsed.audit_logs : [],
      };
    }
  } catch (err) {
    console.error('Error reading database file, resetting:', err);
  }

  // Initial seed
  const initialSchema: DatabaseSchema = {
    api_configs: [],
    audit_logs: [],
  };

  // Seed default Gemini Payment Verification if env key is available
  const envGeminiKey = process.env.GEMINI_API_KEY;
  if (envGeminiKey) {
    const initialConfig: ApiConfigRecord = {
      id: 'cfg_gemini_default',
      name: 'Gemini Payment Verification',
      provider: 'gemini',
      encrypted_api_key: encryptText(envGeminiKey),
      masked_key: maskApiKey(envGeminiKey),
      endpoint_url: '',
      enabled: true,
      created_by: 'system',
      updated_by: 'system',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    initialSchema.api_configs.push(initialConfig);
    initialSchema.audit_logs.push({
      id: 'log_' + crypto.randomUUID().slice(0, 8),
      admin_id: 'system',
      admin_name: 'System Bootstrapper',
      action: 'CREATE_CONFIG',
      target_id: initialConfig.id,
      target_name: initialConfig.name,
      details: 'Auto-provisioned initial Gemini API config from environment secret',
      timestamp: new Date().toISOString(),
    });
  }

  saveDatabase(initialSchema);
  return initialSchema;
}

function saveDatabase(db: DatabaseSchema): void {
  try {
    fs.writeFileSync(DB_FILE, JSON.stringify(db, null, 2), 'utf8');
  } catch (err) {
    console.error('Error writing database file:', err);
  }
}

// In-memory cache synced with disk
let dbCache: DatabaseSchema = loadDatabase();

export const ApiConfigStore = {
  /**
   * Get all API configs (sanitized for client: NEVER exposes raw or encrypted key)
   */
  getAll(): Omit<ApiConfigRecord, 'encrypted_api_key'>[] {
    return dbCache.api_configs.map((c) => {
      const { encrypted_api_key, ...rest } = c;
      return rest;
    });
  },

  /**
   * Get single config by ID (sanitized for client)
   */
  getById(id: string): Omit<ApiConfigRecord, 'encrypted_api_key'> | null {
    const config = dbCache.api_configs.find((c) => c.id === id);
    if (!config) return null;
    const { encrypted_api_key, ...rest } = config;
    return rest;
  },

  /**
   * Get decrypted raw API key for server-side execution ONLY
   */
  getDecryptedKey(id: string): string | null {
    const config = dbCache.api_configs.find((c) => c.id === id);
    if (!config || !config.encrypted_api_key) return null;
    return decryptText(config.encrypted_api_key);
  },

  /**
   * Get active enabled config for a given provider (e.g. 'gemini')
   */
  getActiveProviderKey(provider: ApiProvider = 'gemini'): {
    configId: string;
    name: string;
    apiKey: string;
    endpointUrl?: string;
  } | null {
    const active = dbCache.api_configs.find(
      (c) => c.provider === provider && c.enabled === true
    );
    if (!active) {
      // Fallback to env variable if no DB config exists
      const envKey = process.env.GEMINI_API_KEY;
      if (envKey && provider === 'gemini') {
        return {
          configId: 'env_fallback',
          name: 'Environment Fallback Gemini Key',
          apiKey: envKey,
        };
      }
      return null;
    }

    const decrypted = decryptText(active.encrypted_api_key);
    if (!decrypted) return null;

    return {
      configId: active.id,
      name: active.name,
      apiKey: decrypted,
      endpointUrl: active.endpoint_url,
    };
  },

  /**
   * Create a new API config
   */
  create(
    data: {
      name: string;
      provider: ApiProvider;
      api_key: string;
      endpoint_url?: string;
      enabled?: boolean;
    },
    admin: { id: string; name: string }
  ): Omit<ApiConfigRecord, 'encrypted_api_key'> {
    const id = 'cfg_' + crypto.randomUUID().slice(0, 10);
    const now = new Date().toISOString();
    const cleanKey = data.api_key.trim();

    const record: ApiConfigRecord = {
      id,
      name: data.name.trim(),
      provider: data.provider,
      encrypted_api_key: encryptText(cleanKey),
      masked_key: maskApiKey(cleanKey),
      endpoint_url: data.endpoint_url?.trim() || '',
      enabled: data.enabled ?? true,
      created_by: admin.name || admin.id,
      updated_by: admin.name || admin.id,
      created_at: now,
      updated_at: now,
    };

    // If enabled and provider is gemini, optionally disable other gemini configs to maintain single active
    if (record.enabled) {
      dbCache.api_configs.forEach((c) => {
        if (c.provider === record.provider && c.id !== record.id) {
          c.enabled = false;
        }
      });
    }

    dbCache.api_configs.push(record);
    saveDatabase(dbCache);

    AuditLogStore.log({
      admin_id: admin.id,
      admin_name: admin.name,
      action: 'CREATE_CONFIG',
      target_id: record.id,
      target_name: record.name,
      details: `Registered new ${record.provider.toUpperCase()} config "${record.name}" with masked key ${record.masked_key} (enabled: ${record.enabled})`,
    });

    const { encrypted_api_key, ...sanitized } = record;
    return sanitized;
  },

  /**
   * Update an existing API config
   */
  update(
    id: string,
    data: {
      name?: string;
      provider?: ApiProvider;
      api_key?: string; // Optional: only if rotating key
      endpoint_url?: string;
      enabled?: boolean;
    },
    admin: { id: string; name: string }
  ): Omit<ApiConfigRecord, 'encrypted_api_key'> | null {
    const config = dbCache.api_configs.find((c) => c.id === id);
    if (!config) return null;

    const now = new Date().toISOString();
    const changes: string[] = [];

    if (data.name && data.name.trim() !== config.name) {
      changes.push(`name changed from "${config.name}" to "${data.name.trim()}"`);
      config.name = data.name.trim();
    }

    if (data.provider && data.provider !== config.provider) {
      changes.push(`provider changed to ${data.provider}`);
      config.provider = data.provider;
    }

    if (data.api_key && data.api_key.trim().length > 0) {
      const cleanKey = data.api_key.trim();
      config.encrypted_api_key = encryptText(cleanKey);
      config.masked_key = maskApiKey(cleanKey);
      changes.push(`API key rotated (new key ${config.masked_key})`);
    }

    if (data.endpoint_url !== undefined && data.endpoint_url !== config.endpoint_url) {
      config.endpoint_url = data.endpoint_url.trim();
      changes.push(`endpoint URL updated`);
    }

    if (data.enabled !== undefined && data.enabled !== config.enabled) {
      config.enabled = data.enabled;
      changes.push(`status toggled to ${config.enabled ? 'ENABLED' : 'DISABLED'}`);

      if (config.enabled) {
        // Disable other configs of the same provider
        dbCache.api_configs.forEach((c) => {
          if (c.provider === config.provider && c.id !== config.id) {
            c.enabled = false;
          }
        });
      }
    }

    config.updated_by = admin.name || admin.id;
    config.updated_at = now;

    saveDatabase(dbCache);

    AuditLogStore.log({
      admin_id: admin.id,
      admin_name: admin.name,
      action: data.api_key ? 'ROTATE_KEY' : 'UPDATE_CONFIG',
      target_id: config.id,
      target_name: config.name,
      details: `Updated config "${config.name}": ${changes.join(', ') || 'no values changed'}`,
    });

    const { encrypted_api_key, ...sanitized } = config;
    return sanitized;
  },

  /**
   * Toggle enabled status
   */
  toggleEnabled(
    id: string,
    enabled: boolean,
    admin: { id: string; name: string }
  ): Omit<ApiConfigRecord, 'encrypted_api_key'> | null {
    return this.update(id, { enabled }, admin);
  },

  /**
   * Delete an API config
   */
  delete(id: string, admin: { id: string; name: string }): boolean {
    const index = dbCache.api_configs.findIndex((c) => c.id === id);
    if (index === -1) return false;

    const removed = dbCache.api_configs.splice(index, 1)[0];
    saveDatabase(dbCache);

    AuditLogStore.log({
      admin_id: admin.id,
      admin_name: admin.name,
      action: 'DELETE_CONFIG',
      target_id: removed.id,
      target_name: removed.name,
      details: `Deleted ${removed.provider.toUpperCase()} config "${removed.name}" (${removed.masked_key})`,
    });

    return true;
  },
};

export const AuditLogStore = {
  getAll(limit = 100): AuditLogRecord[] {
    return [...dbCache.audit_logs].reverse().slice(0, limit);
  },

  log(entry: Omit<AuditLogRecord, 'id' | 'timestamp'>): AuditLogRecord {
    const record: AuditLogRecord = {
      id: 'log_' + crypto.randomUUID().slice(0, 10),
      timestamp: new Date().toISOString(),
      ...entry,
    };

    dbCache.audit_logs.push(record);
    // Keep max 500 logs
    if (dbCache.audit_logs.length > 500) {
      dbCache.audit_logs = dbCache.audit_logs.slice(-500);
    }

    saveDatabase(dbCache);
    return record;
  },
};
