import { ApiConfig, AuditLog, AdminUser, ApiProvider } from '../types';

const TOKEN_KEY = 'admin_session_token';

export function getStoredAdminToken(): string | null {
  return localStorage.getItem(TOKEN_KEY);
}

export function setStoredAdminToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearStoredAdminToken(): void {
  localStorage.removeItem(TOKEN_KEY);
}

function getAuthHeaders(): Record<string, string> {
  const token = getStoredAdminToken();
  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };
  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }
  return headers;
}

export async function adminLogin(
  username: string,
  password: string
): Promise<{ success: boolean; token?: string; user?: AdminUser; message?: string }> {
  try {
    const res = await fetch('/api/admin/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password }),
    });

    const data = await res.json();
    if (res.ok && data.success && data.token) {
      setStoredAdminToken(data.token);
      return { success: true, token: data.token, user: data.user };
    }
    return { success: false, message: data.message || 'Invalid username or password' };
  } catch (err: any) {
    return { success: false, message: err.message || 'Login network request failed' };
  }
}

export async function adminLogout(): Promise<void> {
  try {
    await fetch('/api/admin/logout', {
      method: 'POST',
      headers: getAuthHeaders(),
    });
  } catch (e) {
    console.error('Logout error:', e);
  } finally {
    clearStoredAdminToken();
  }
}

export async function verifyAdminSession(): Promise<{ valid: boolean; user?: AdminUser }> {
  const token = getStoredAdminToken();
  if (!token) return { valid: false };

  try {
    const res = await fetch('/api/admin/session', {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (res.ok) {
      const data = await res.json();
      return { valid: true, user: data.user };
    }
    clearStoredAdminToken();
    return { valid: false };
  } catch {
    return { valid: false };
  }
}

export async function fetchApiConfigs(): Promise<{ configs?: ApiConfig[]; error?: string; status?: number }> {
  try {
    const res = await fetch('/api/admin/api-configs', {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    if (res.status === 401 || res.status === 403 || res.status === 404) {
      return { error: 'Authentication required. Server verified role access.', status: res.status };
    }

    const data = await res.json();
    if (res.ok) {
      return { configs: data.configs || [] };
    }
    return { error: data.message || 'Failed to fetch configs', status: res.status };
  } catch (err: any) {
    return { error: err.message || 'Network error fetching configs' };
  }
}

export async function createApiConfig(payload: {
  name: string;
  provider: ApiProvider;
  api_key: string;
  endpoint_url?: string;
  enabled?: boolean;
}): Promise<{ config?: ApiConfig; error?: string }> {
  try {
    const res = await fetch('/api/admin/api-configs', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (res.ok) {
      return { config: data.config };
    }
    return { error: data.message || 'Failed to create configuration' };
  } catch (err: any) {
    return { error: err.message || 'Network error creating configuration' };
  }
}

export async function updateApiConfig(
  id: string,
  payload: {
    name?: string;
    provider?: ApiProvider;
    api_key?: string;
    endpoint_url?: string;
    enabled?: boolean;
  }
): Promise<{ config?: ApiConfig; error?: string }> {
  try {
    const res = await fetch(`/api/admin/api-configs/${encodeURIComponent(id)}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(payload),
    });

    const data = await res.json();
    if (res.ok) {
      return { config: data.config };
    }
    return { error: data.message || 'Failed to update configuration' };
  } catch (err: any) {
    return { error: err.message || 'Network error updating configuration' };
  }
}

export async function toggleApiConfig(
  id: string,
  enabled: boolean
): Promise<{ config?: ApiConfig; error?: string }> {
  try {
    const res = await fetch(`/api/admin/api-configs/${encodeURIComponent(id)}/toggle`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ enabled }),
    });

    const data = await res.json();
    if (res.ok) {
      return { config: data.config };
    }
    return { error: data.message || 'Failed to toggle configuration' };
  } catch (err: any) {
    return { error: err.message || 'Network error toggling configuration' };
  }
}

export async function deleteApiConfig(id: string): Promise<{ success: boolean; error?: string }> {
  try {
    const res = await fetch(`/api/admin/api-configs/${encodeURIComponent(id)}`, {
      method: 'DELETE',
      headers: getAuthHeaders(),
    });

    const data = await res.json();
    if (res.ok && data.success) {
      return { success: true };
    }
    return { success: false, error: data.message || 'Failed to delete configuration' };
  } catch (err: any) {
    return { success: false, error: err.message || 'Network error deleting configuration' };
  }
}

export interface TestConnectionResult {
  success: boolean;
  latencyMs?: number;
  model?: string;
  provider?: string;
  message?: string;
  sampleOutput?: string;
  error?: string;
}

export async function testApiConfigConnection(id: string): Promise<TestConnectionResult> {
  try {
    const res = await fetch(`/api/admin/api-configs/${encodeURIComponent(id)}/test`, {
      method: 'POST',
      headers: getAuthHeaders(),
    });

    const data = await res.json();
    if (res.ok && data.success) {
      return {
        success: true,
        latencyMs: data.latencyMs,
        model: data.model,
        provider: data.provider,
        message: data.message,
        sampleOutput: data.sampleOutput,
      };
    }
    return {
      success: false,
      error: data.message || data.error || 'Connection test failed',
      latencyMs: data.latencyMs,
    };
  } catch (err: any) {
    return { success: false, error: err.message || 'Network error running connection test' };
  }
}

export async function testRawApiKey(provider: ApiProvider, api_key: string): Promise<TestConnectionResult> {
  try {
    const res = await fetch('/api/admin/api-configs/test-raw', {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ provider, api_key }),
    });

    const data = await res.json();
    if (res.ok && data.success) {
      return {
        success: true,
        latencyMs: data.latencyMs,
        model: data.model,
        provider: data.provider,
        message: data.message,
      };
    }
    return {
      success: false,
      error: data.message || data.error || 'Test validation failed',
      latencyMs: data.latencyMs,
    };
  } catch (err: any) {
    return { success: false, error: err.message || 'Network error running test' };
  }
}

export async function fetchAuditLogs(limit = 100): Promise<{ logs?: AuditLog[]; error?: string }> {
  try {
    const res = await fetch(`/api/admin/audit-logs?limit=${limit}`, {
      method: 'GET',
      headers: getAuthHeaders(),
    });

    const data = await res.json();
    if (res.ok) {
      return { logs: data.logs || [] };
    }
    return { error: data.message || 'Failed to fetch audit logs' };
  } catch (err: any) {
    return { error: err.message || 'Network error fetching audit logs' };
  }
}
