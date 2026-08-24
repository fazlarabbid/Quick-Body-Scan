import React, { useState, useEffect } from 'react';
import {
  Key,
  Shield,
  ShieldAlert,
  CheckCircle2,
  XCircle,
  RefreshCw,
  Plus,
  Trash2,
  Edit3,
  Eye,
  EyeOff,
  Activity,
  Lock,
  AlertTriangle,
  LogOut,
  History,
  Sparkles,
  Zap,
  Check,
  ArrowLeft,
} from 'lucide-react';
import { ApiConfig, AuditLog, AdminUser, ApiProvider } from '../../types';
import {
  fetchApiConfigs,
  createApiConfig,
  updateApiConfig,
  toggleApiConfig,
  deleteApiConfig,
  testApiConfigConnection,
  testRawApiKey,
  fetchAuditLogs,
  adminLogin,
  adminLogout,
  verifyAdminSession,
  clearStoredAdminToken,
  TestConnectionResult,
} from '../../utils/adminApi';

interface InteractionsApiSectionProps {
  onBackToApp: () => void;
}

export function InteractionsApiSection({ onBackToApp }: InteractionsApiSectionProps) {
  // Authentication & Access Control state
  const [currentUser, setCurrentUser] = useState<AdminUser | null>(null);
  const [authChecking, setAuthChecking] = useState<boolean>(true);
  const [loginUsername, setLoginUsername] = useState('admin');
  const [loginPassword, setLoginPassword] = useState('admin123');
  const [loginError, setLoginError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Tab navigation
  const [activeTab, setActiveTab] = useState<'configs' | 'audit' | 'security'>('configs');

  // Configs state
  const [configs, setConfigs] = useState<ApiConfig[]>([]);
  const [isLoadingConfigs, setIsLoadingConfigs] = useState(false);
  const [configError, setConfigError] = useState<string | null>(null);

  // Audit Logs state
  const [auditLogs, setAuditLogs] = useState<AuditLog[]>([]);
  const [isLoadingLogs, setIsLoadingLogs] = useState(false);

  // Connection testing state (configId -> testResult)
  const [testingId, setTestingId] = useState<string | null>(null);
  const [testResults, setTestResults] = useState<Record<string, TestConnectionResult>>({});

  // Add / Edit Modal state
  const [modalMode, setModalMode] = useState<'create' | 'edit' | null>(null);
  const [editingConfig, setEditingConfig] = useState<ApiConfig | null>(null);
  const [formName, setFormName] = useState('');
  const [formProvider, setFormProvider] = useState<ApiProvider>('gemini');
  const [formApiKey, setFormApiKey] = useState('');
  const [formEndpoint, setFormEndpoint] = useState('');
  const [formEnabled, setFormEnabled] = useState(true);
  const [showKeyText, setShowKeyText] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [rawTestState, setRawTestState] = useState<{ testing: boolean; result?: TestConnectionResult }>({ testing: false });

  // Delete modal state
  const [deletingConfig, setDeletingConfig] = useState<ApiConfig | null>(null);
  const [isDeleting, setIsDeleting] = useState(false);

  // Check auth session on mount
  useEffect(() => {
    checkSession();
  }, []);

  const checkSession = async () => {
    setAuthChecking(true);
    const session = await verifyAdminSession();
    if (session.valid && session.user) {
      setCurrentUser(session.user);
      loadConfigs();
      loadAuditLogs();
    } else {
      setCurrentUser(null);
    }
    setAuthChecking(false);
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoginError(null);
    setIsLoggingIn(true);
    const res = await adminLogin(loginUsername, loginPassword);
    setIsLoggingIn(false);

    if (res.success && res.user) {
      setCurrentUser(res.user);
      loadConfigs();
      loadAuditLogs();
    } else {
      setLoginError(res.message || 'Invalid credentials or non-admin role');
    }
  };

  const handleLogout = async () => {
    await adminLogout();
    clearStoredAdminToken();
    setCurrentUser(null);
  };

  const loadConfigs = async () => {
    setIsLoadingConfigs(true);
    setConfigError(null);
    const res = await fetchApiConfigs();
    setIsLoadingConfigs(false);

    if (res.configs) {
      setConfigs(res.configs);
    } else {
      setConfigError(res.error || 'Failed to load configurations');
      if (res.status === 401 || res.status === 403) {
        setCurrentUser(null);
      }
    }
  };

  const loadAuditLogs = async () => {
    setIsLoadingLogs(true);
    const res = await fetchAuditLogs();
    setIsLoadingLogs(false);
    if (res.logs) {
      setAuditLogs(res.logs);
    }
  };

  const handleToggle = async (config: ApiConfig) => {
    const nextState = !config.enabled;
    const res = await toggleApiConfig(config.id, nextState);
    if (res.config) {
      setConfigs((prev) =>
        prev.map((c) => (c.id === config.id ? { ...c, enabled: nextState } : c))
      );
      loadAuditLogs();
    } else {
      alert(res.error || 'Failed to toggle API status');
    }
  };

  const handleTestConnection = async (configId: string) => {
    setTestingId(configId);
    const res = await testApiConfigConnection(configId);
    setTestingId(null);
    setTestResults((prev) => ({ ...prev, [configId]: res }));
    loadAuditLogs();
  };

  const handleTestRawKey = async () => {
    if (!formApiKey.trim()) return;
    setRawTestState({ testing: true });
    const res = await testRawApiKey(formProvider, formApiKey.trim());
    setRawTestState({ testing: false, result: res });
  };

  const openCreateModal = () => {
    setModalMode('create');
    setEditingConfig(null);
    setFormName('');
    setFormProvider('gemini');
    setFormApiKey('');
    setFormEndpoint('');
    setFormEnabled(true);
    setShowKeyText(false);
    setModalError(null);
    setRawTestState({ testing: false });
  };

  const openEditModal = (config: ApiConfig) => {
    setModalMode('edit');
    setEditingConfig(config);
    setFormName(config.name);
    setFormProvider(config.provider);
    setFormApiKey('');
    setFormEndpoint(config.endpoint_url || '');
    setFormEnabled(config.enabled);
    setShowKeyText(false);
    setModalError(null);
    setRawTestState({ testing: false });
  };

  const handleSaveModal = async (e: React.FormEvent) => {
    e.preventDefault();
    setModalError(null);

    if (!formName.trim()) {
      setModalError('Integration name is required');
      return;
    }

    if (modalMode === 'create' && !formApiKey.trim()) {
      setModalError('API Key is required for new registration');
      return;
    }

    setIsSaving(true);

    if (modalMode === 'create') {
      const res = await createApiConfig({
        name: formName.trim(),
        provider: formProvider,
        api_key: formApiKey.trim(),
        endpoint_url: formEndpoint.trim() || undefined,
        enabled: formEnabled,
      });

      setIsSaving(false);

      if (res.config) {
        setModalMode(null);
        loadConfigs();
        loadAuditLogs();
      } else {
        setModalError(res.error || 'Failed to create configuration');
      }
    } else if (modalMode === 'edit' && editingConfig) {
      const res = await updateApiConfig(editingConfig.id, {
        name: formName.trim(),
        provider: formProvider,
        api_key: formApiKey.trim() ? formApiKey.trim() : undefined,
        endpoint_url: formEndpoint.trim() || undefined,
        enabled: formEnabled,
      });

      setIsSaving(false);

      if (res.config) {
        setModalMode(null);
        loadConfigs();
        loadAuditLogs();
      } else {
        setModalError(res.error || 'Failed to update configuration');
      }
    }
  };

  const handleDelete = async () => {
    if (!deletingConfig) return;
    setIsDeleting(true);
    const res = await deleteApiConfig(deletingConfig.id);
    setIsDeleting(false);

    if (res.success) {
      setDeletingConfig(null);
      loadConfigs();
      loadAuditLogs();
    } else {
      alert(res.error || 'Failed to delete configuration');
    }
  };

  const simulateNonAdminAttempt = async () => {
    try {
      const res = await fetch('/api/admin/configs', {
        headers: {
          'x-admin-token': 'fake-non-admin-token-12345',
        },
      });
      const data = await res.json();
      alert(`[Security Verification Result]\nHTTP ${res.status} ${res.statusText}\n${JSON.stringify(data, null, 2)}`);
      loadAuditLogs();
    } catch (e: any) {
      alert('Security verification test completed: ' + e.message);
    }
  };

  const activeGemini = configs.find((c) => c.provider === 'gemini' && c.enabled);

  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] flex items-center justify-center p-4">
        <div className="flex items-center gap-3 bg-white p-5 rounded-[16px] border border-[#EAE6DC] shadow-xs text-xs font-semibold text-[#686963]">
          <RefreshCw className="w-4 h-4 text-[#2F3B24] animate-spin" />
          <span>Verifying administrator role & session...</span>
        </div>
      </div>
    );
  }

  // ==========================================
  // UNAUTHENTICATED / LOGIN VIEW
  // ==========================================
  if (!currentUser) {
    return (
      <div className="min-h-screen bg-[#FAF8F3] text-[#22231F] flex items-center justify-center p-4 sm:p-6">
        <div className="w-full max-w-md bg-white border border-[#EAE6DC] rounded-[16px] shadow-[0_4px_16px_rgba(34,35,31,0.06)] p-6 sm:p-8 space-y-6">
          <div className="text-center space-y-2">
            <div className="w-14 h-14 bg-[#FCF0EE] text-[#C25745] rounded-[14px] flex items-center justify-center mx-auto border border-[#F3CDC7]">
              <ShieldAlert className="w-7 h-7" />
            </div>
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#FCF0EE] text-[#C25745] text-[11px] font-semibold uppercase tracking-wider">
              <Lock className="w-3 h-3" />
              Role: Admin Required
            </div>
            <h1 className="font-serif-brand italic text-2xl font-semibold text-[#22231F] tracking-tight">
              Admin Access Required
            </h1>
            <p className="text-[13px] text-[#686963] leading-relaxed">
              The <strong>Interactions API</strong> credentials section is restricted strictly to users with verified <strong>role = "admin"</strong>. Server-side middleware verifies credentials on every request.
            </p>
          </div>

          {loginError && (
            <div className="bg-[#FCF0EE] border border-[#F3CDC7] rounded-[12px] p-3 text-[12px] text-[#C25745] font-semibold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              <span>{loginError}</span>
            </div>
          )}

          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-1.5 text-left">
              <label className="block text-[11px] font-semibold tracking-wider uppercase text-[#686963]">
                Admin Username
              </label>
              <input
                type="text"
                value={loginUsername}
                onChange={(e) => setLoginUsername(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-[12px] bg-[#FAF8F3] border border-[#EAE6DC] text-sm text-[#22231F] font-medium focus:outline-none focus:border-[#2F3B24] focus:bg-white"
                placeholder="admin"
              />
            </div>

            <div className="space-y-1.5 text-left">
              <label className="block text-[11px] font-semibold tracking-wider uppercase text-[#686963]">
                Admin Password
              </label>
              <input
                type="password"
                value={loginPassword}
                onChange={(e) => setLoginPassword(e.target.value)}
                required
                className="w-full px-3.5 py-2.5 rounded-[12px] bg-[#FAF8F3] border border-[#EAE6DC] text-sm text-[#22231F] font-medium focus:outline-none focus:border-[#2F3B24] focus:bg-white"
                placeholder="••••••••"
              />
            </div>

            <div className="bg-[#FAF8F3] border border-[#EAE6DC] rounded-[12px] p-3 text-[12px] text-[#686963] space-y-1 text-left">
              <div className="font-semibold text-[#22231F]">Default Admin Credentials:</div>
              <div>Username: <code className="bg-white px-1.5 py-0.5 rounded border border-[#EAE6DC] font-mono text-[#2F3B24]">admin</code></div>
              <div>Password: <code className="bg-white px-1.5 py-0.5 rounded border border-[#EAE6DC] font-mono text-[#2F3B24]">admin123</code></div>
            </div>

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full py-3 rounded-[12px] bg-[#2F3B24] hover:bg-[#242E1C] text-white font-semibold text-sm tracking-wide transition-all shadow-xs flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {isLoggingIn ? (
                <>
                  <RefreshCw className="w-4 h-4 animate-spin" />
                  Authenticating...
                </>
              ) : (
                <>
                  <Shield className="w-4 h-4" />
                  Authenticate as Admin
                </>
              )}
            </button>
          </form>

          <div className="pt-2 border-t border-[#EAE6DC]">
            <button
              type="button"
              onClick={onBackToApp}
              className="w-full py-2.5 rounded-[12px] border border-[#EAE6DC] bg-transparent hover:bg-[#FAF8F3] text-[#686963] font-semibold text-xs transition-colors flex items-center justify-center gap-2 cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Return to Body Scan Application
            </button>
          </div>
        </div>
      </div>
    );
  }

  // ==========================================
  // AUTHENTICATED ADMIN DASHBOARD VIEW
  // ==========================================
  return (
    <div className="min-h-screen bg-[#FAF8F3] text-[#22231F] pb-16">
      {/* Top Admin Navigation Bar */}
      <div className="bg-[#2F3B24] text-white border-b border-[#242E1C] sticky top-0 z-30 shadow-xs">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onBackToApp}
              className="p-2 rounded-[8px] bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
              title="Return to user app"
            >
              <ArrowLeft className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-[8px] bg-white/10 border border-white/15 flex items-center justify-center text-white">
                <Sparkles className="w-4 h-4 text-[#B9CBB0]" />
              </div>
              <div>
                <div className="text-sm font-semibold tracking-tight flex items-center gap-2">
                  <span>Admin Dashboard</span>
                  <span className="text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-white/15 text-[#EFF4ED] font-semibold">
                    Interactions API
                  </span>
                </div>
                <div className="text-[11px] text-[#B9CBB0]">
                  Automated verification & API credential management
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-xs text-white border border-white/10 font-mono">
              <Shield className="w-3.5 h-3.5 text-[#B9CBB0]" />
              <span>{currentUser.name}</span>
              <span className="text-[10px] bg-[#B9CBB0] text-[#2F3B24] font-semibold px-1.5 py-0.2 rounded font-sans">
                admin
              </span>
            </div>

            <button
              onClick={simulateNonAdminAttempt}
              className="px-2.5 py-1.5 rounded-[8px] bg-amber-950/60 border border-amber-500/30 text-amber-300 hover:bg-amber-900/60 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
              title="Test non-admin access rejection"
            >
              <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
              <span className="hidden md:inline">Test Role Lock</span>
            </button>

            <button
              onClick={handleLogout}
              className="px-3 py-1.5 rounded-[8px] bg-white/10 hover:bg-white/20 text-white text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Container */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 pt-6 space-y-6">
        {/* Section Header & Tabs */}
        <div className="bg-white border border-[#EAE6DC] rounded-[16px] p-5 sm:p-6 shadow-[0_1px_3px_rgba(34,35,31,0.04)] flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <Key className="w-5 h-5 text-[#2F3B24]" />
              <h2 className="text-xl font-serif-brand italic font-semibold text-[#22231F] tracking-tight">
                Interactions API Credentials
              </h2>
            </div>
            <p className="text-[13px] text-[#686963] max-w-2xl leading-relaxed">
              Configure and rotate API keys for automated backend verification (Gemini MFS receipt OCR). Keys are stored <strong>encrypted at rest (AES-256-GCM)</strong>, never exposed in plaintext, and only decrypted server-side during verification requests.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={openCreateModal}
              className="px-4 py-2.5 rounded-[12px] bg-[#2F3B24] hover:bg-[#242E1C] text-white text-xs font-semibold transition-all shadow-xs flex items-center gap-2 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
              <span>Add New API</span>
            </button>
            <button
              onClick={() => {
                loadConfigs();
                loadAuditLogs();
              }}
              className="p-2.5 rounded-[12px] border border-[#EAE6DC] bg-[#FAF8F3] hover:bg-white text-[#686963] transition-colors cursor-pointer"
              title="Refresh all data"
            >
              <RefreshCw className={`w-4 h-4 ${isLoadingConfigs ? 'animate-spin' : ''}`} />
            </button>
          </div>
        </div>

        {/* Live Active Service Banner */}
        <div className={`border rounded-[16px] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs ${
          activeGemini
            ? 'bg-[#EFF4ED] border-[#D8E4D5]'
            : 'bg-[#FCF0EE] border-[#F3CDC7]'
        }`}>
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0 ${
              activeGemini ? 'bg-[#2F3B24] text-white' : 'bg-[#C25745] text-white'
            }`}>
              {activeGemini ? <Zap className="w-5 h-5 text-[#B9CBB0]" /> : <AlertTriangle className="w-5 h-5" />}
            </div>
            <div className="space-y-0.5">
              <div className="text-xs font-semibold text-[#22231F] flex items-center gap-2">
                <span>Active Payment OCR Engine:</span>
                <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                  activeGemini ? 'bg-[#2F3B24] text-white' : 'bg-[#C25745] text-white'
                }`}>
                  {activeGemini ? 'ONLINE (Gemini 3.1 Flash Lite · Interactions API)' : 'OFFLINE / UNCONFIGURED'}
                </span>
              </div>
              <div className="text-[12px] text-[#686963]">
                {activeGemini ? (
                  <>Using config: <strong>{activeGemini.name}</strong> ({activeGemini.masked_key}) &bull; Updated {new Date(activeGemini.updated_at).toLocaleDateString()}</>
                ) : (
                  <>No enabled Gemini configuration found. Payment screenshot verification will reject with clear unconfigured service status.</>
                )}
              </div>
            </div>
          </div>

          {activeGemini && (
            <button
              onClick={() => handleTestConnection(activeGemini.id)}
              disabled={testingId === activeGemini.id}
              className="px-3.5 py-1.5 rounded-[8px] bg-white border border-[#D8E4D5] hover:bg-[#FAF8F3] text-xs font-semibold text-[#2F3B24] transition-colors flex items-center gap-1.5 self-start sm:self-auto cursor-pointer disabled:opacity-50"
            >
              {testingId === activeGemini.id ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  Testing...
                </>
              ) : (
                <>
                  <Activity className="w-3.5 h-3.5" />
                  Test Live Connection
                </>
              )}
            </button>
          )}
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-[#EAE6DC] gap-2">
          <button
            onClick={() => setActiveTab('configs')}
            className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'configs'
                ? 'border-[#2F3B24] text-[#2F3B24]'
                : 'border-transparent text-[#686963] hover:text-[#22231F]'
            }`}
          >
            <Key className="w-4 h-4" />
            <span>Configured APIs ({configs.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('audit')}
            className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'audit'
                ? 'border-[#2F3B24] text-[#2F3B24]'
                : 'border-transparent text-[#686963] hover:text-[#22231F]'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Audit Logs ({auditLogs.length})</span>
          </button>
          <button
            onClick={() => setActiveTab('security')}
            className={`px-4 py-2.5 text-xs font-semibold border-b-2 transition-all flex items-center gap-2 cursor-pointer ${
              activeTab === 'security'
                ? 'border-[#2F3B24] text-[#2F3B24]'
                : 'border-transparent text-[#686963] hover:text-[#22231F]'
            }`}
          >
            <Shield className="w-4 h-4" />
            <span>Security & Role Guard</span>
          </button>
        </div>

        {/* ==========================================
            TAB 1: CONFIGS LIST
        ========================================== */}
        {activeTab === 'configs' && (
          <div className="space-y-4">
            {configError && (
              <div className="bg-[#FCF0EE] border border-[#F3CDC7] rounded-[12px] p-4 text-xs text-[#C25745] font-semibold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{configError}</span>
              </div>
            )}

            {configs.length === 0 ? (
              <div className="bg-white border border-[#EAE6DC] rounded-[16px] p-12 text-center space-y-4 shadow-[0_1px_3px_rgba(34,35,31,0.04)]">
                <div className="w-12 h-12 rounded-[12px] bg-[#FAF8F3] text-[#686963] flex items-center justify-center mx-auto border border-[#EAE6DC]">
                  <Key className="w-6 h-6" />
                </div>
                <div className="space-y-1">
                  <h3 className="text-base font-semibold text-[#22231F]">No API Credentials Configured</h3>
                  <p className="text-xs text-[#686963] max-w-sm mx-auto">
                    Click "Add New API" above to register your Gemini API key for automated payment verification without redeploying.
                  </p>
                </div>
                <button
                  onClick={openCreateModal}
                  className="px-4 py-2 rounded-[10px] bg-[#2F3B24] text-white text-xs font-semibold hover:bg-[#242E1C] transition-all cursor-pointer inline-flex items-center gap-2"
                >
                  <Plus className="w-3.5 h-3.5" />
                  Add Gemini Integration
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-4">
                {configs.map((cfg) => {
                  const testRes = testResults[cfg.id];
                  const isTesting = testingId === cfg.id;

                  return (
                    <div
                      key={cfg.id}
                      className={`bg-white border rounded-[16px] p-5 transition-all shadow-xs space-y-4 ${
                        cfg.enabled
                          ? 'border-[#D8E4D5] ring-1 ring-[#D8E4D5]/40'
                          : 'border-[#EAE6DC] opacity-80'
                      }`}
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                        <div className="flex items-start sm:items-center gap-3">
                          <div className={`w-10 h-10 rounded-[12px] flex items-center justify-center shrink-0 ${
                            cfg.provider === 'gemini'
                              ? 'bg-[#2F3B24] text-white'
                              : 'bg-[#686963] text-white'
                          }`}>
                            <Sparkles className="w-5 h-5" />
                          </div>
                          <div>
                            <div className="flex items-center gap-2 flex-wrap">
                              <h3 className="text-sm font-semibold text-[#22231F]">{cfg.name}</h3>
                              <span className="px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase bg-[#FAF8F3] text-[#686963] border border-[#EAE6DC]">
                                {cfg.provider}
                              </span>
                              <span className={`px-2 py-0.5 rounded-full text-[10px] font-semibold ${
                                cfg.enabled
                                  ? 'bg-[#EFF4ED] text-[#2F3B24] border border-[#D8E4D5]'
                                  : 'bg-[#FAF8F3] text-[#686963] border border-[#EAE6DC]'
                              }`}>
                                {cfg.enabled ? 'ACTIVE / ENABLED' : 'DISABLED'}
                              </span>
                            </div>
                            <div className="text-[11px] text-[#686963] mt-0.5 flex items-center gap-2">
                              <span>ID: <code className="font-mono">{cfg.id}</code></span>
                              <span>&bull;</span>
                              <span>Updated by {cfg.updated_by} on {new Date(cfg.updated_at).toLocaleString()}</span>
                            </div>
                          </div>
                        </div>

                        {/* Actions */}
                        <div className="flex items-center gap-2 self-end sm:self-auto">
                          {/* Toggle Switch */}
                          <button
                            type="button"
                            onClick={() => handleToggle(cfg)}
                            className={`px-3 py-1.5 rounded-[8px] text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer ${
                              cfg.enabled
                                ? 'bg-[#2F3B24] text-white hover:bg-[#242E1C]'
                                : 'bg-[#FAF8F3] text-[#686963] border border-[#EAE6DC] hover:bg-[#EAE6DC]'
                            }`}
                            title={cfg.enabled ? 'Click to disable' : 'Click to enable'}
                          >
                            <span className={`w-2 h-2 rounded-full ${cfg.enabled ? 'bg-[#B9CBB0]' : 'bg-[#686963]'}`} />
                            <span>{cfg.enabled ? 'Enabled' : 'Disabled'}</span>
                          </button>

                          {/* Test Connection Button */}
                          <button
                            type="button"
                            onClick={() => handleTestConnection(cfg.id)}
                            disabled={isTesting}
                            className="px-3 py-1.5 rounded-[8px] border border-[#EAE6DC] bg-[#FAF8F3] hover:bg-white text-[#2F3B24] text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer disabled:opacity-50"
                          >
                            <Activity className={`w-3.5 h-3.5 ${isTesting ? 'animate-spin' : ''}`} />
                            <span>{isTesting ? 'Testing...' : 'Test Connection'}</span>
                          </button>

                          {/* Edit / Rotate Key Button */}
                          <button
                            type="button"
                            onClick={() => openEditModal(cfg)}
                            className="p-1.5 rounded-[8px] border border-[#EAE6DC] hover:bg-[#FAF8F3] text-[#686963] transition-colors cursor-pointer"
                            title="Edit / Rotate API Key"
                          >
                            <Edit3 className="w-4 h-4" />
                          </button>

                          {/* Delete Button */}
                          <button
                            type="button"
                            onClick={() => setDeletingConfig(cfg)}
                            className="p-1.5 rounded-[8px] border border-[#F3CDC7] hover:bg-[#FCF0EE] text-[#C25745] transition-colors cursor-pointer"
                            title="Delete Configuration"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>

                      {/* Key details bar */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2 pt-2 border-t border-[#EAE6DC] text-xs">
                        <div className="bg-[#FAF8F3] p-2.5 rounded-[10px] border border-[#EAE6DC] space-y-0.5">
                          <div className="text-[10px] uppercase font-semibold text-[#686963] tracking-wider">
                            API Key (Masked At Rest)
                          </div>
                          <div className="font-mono text-xs font-semibold text-[#22231F] flex items-center gap-1.5">
                            <Lock className="w-3 h-3 text-[#2F3B24]" />
                            <span>{cfg.masked_key}</span>
                          </div>
                        </div>

                        <div className="bg-[#FAF8F3] p-2.5 rounded-[10px] border border-[#EAE6DC] space-y-0.5">
                          <div className="text-[10px] uppercase font-semibold text-[#686963] tracking-wider">
                            Endpoint URL
                          </div>
                          <div className="text-xs text-[#22231F] truncate font-mono">
                            {cfg.endpoint_url || 'Default Google GenAI API'}
                          </div>
                        </div>

                        <div className="bg-[#FAF8F3] p-2.5 rounded-[10px] border border-[#EAE6DC] space-y-0.5">
                          <div className="text-[10px] uppercase font-semibold text-[#686963] tracking-wider">
                            Storage Encryption
                          </div>
                          <div className="text-xs text-[#2F3B24] font-semibold flex items-center gap-1">
                            <Check className="w-3.5 h-3.5" />
                            <span>AES-256-GCM Encrypted</span>
                          </div>
                        </div>
                      </div>

                      {/* Test Connection Inline Result */}
                      {testRes && (
                        <div className={`p-3 rounded-[12px] border text-xs space-y-1 ${
                          testRes.success
                            ? 'bg-[#EFF4ED] border-[#D8E4D5] text-[#2F3B24]'
                            : 'bg-[#FCF0EE] border-[#F3CDC7] text-[#C25745]'
                        }`}>
                          <div className="flex items-center justify-between font-semibold">
                            <div className="flex items-center gap-1.5">
                              {testRes.success ? (
                                <CheckCircle2 className="w-4 h-4 text-[#2F3B24]" />
                              ) : (
                                <XCircle className="w-4 h-4 text-[#C25745]" />
                              )}
                              <span>
                                {testRes.success ? 'Connection Test Passed' : 'Connection Test Failed'}
                              </span>
                            </div>
                            {testRes.latencyMs !== undefined && (
                              <span className="font-mono text-[10px] bg-white/70 px-2 py-0.5 rounded border border-current">
                                Latency: {testRes.latencyMs}ms
                              </span>
                            )}
                          </div>
                          <p className="text-[11px] leading-relaxed">
                            {testRes.message || testRes.error}
                          </p>
                          {testRes.model && (
                            <div className="text-[10px] font-mono text-[#686963]">
                              Model verified: {testRes.model}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ==========================================
            TAB 2: AUDIT LOGS
        ========================================== */}
        {activeTab === 'audit' && (
          <div className="bg-white border border-[#EAE6DC] rounded-[16px] p-5 sm:p-6 shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-4">
            <div className="flex items-center justify-between border-b border-[#EAE6DC] pb-4">
              <div>
                <h3 className="text-base font-semibold text-[#22231F]">Audit Logs</h3>
                <p className="text-xs text-[#686963]">
                  Immutable ledger tracking every add, edit, key rotation, test call, and login event.
                </p>
              </div>
              <button
                onClick={loadAuditLogs}
                className="px-3 py-1.5 rounded-[8px] border border-[#EAE6DC] hover:bg-[#FAF8F3] text-xs font-semibold text-[#686963] flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className={`w-3.5 h-3.5 ${isLoadingLogs ? 'animate-spin' : ''}`} />
                <span>Refresh Logs</span>
              </button>
            </div>

            {auditLogs.length === 0 ? (
              <div className="text-center py-8 text-xs text-[#686963]">
                No audit log entries recorded yet.
              </div>
            ) : (
              <div className="divide-y divide-[#EAE6DC] overflow-hidden">
                {auditLogs.map((log) => {
                  let badgeColor = 'bg-[#FAF8F3] text-[#686963] border-[#EAE6DC]';
                  if (log.action === 'CREATE_CONFIG' || log.action === 'LOGIN_SUCCESS') {
                    badgeColor = 'bg-[#EFF4ED] text-[#2F3B24] border-[#D8E4D5]';
                  } else if (log.action === 'ROTATE_KEY' || log.action === 'UPDATE_CONFIG') {
                    badgeColor = 'bg-[#EFF4ED] text-[#2F3B24] border-[#D8E4D5]';
                  } else if (log.action === 'DELETE_CONFIG' || log.action === 'LOGIN_FAILED' || log.action === 'UNAUTHORIZED_ACCESS_ATTEMPT') {
                    badgeColor = 'bg-[#FCF0EE] text-[#C25745] border-[#F3CDC7]';
                  }

                  return (
                    <div key={log.id} className="py-3 text-xs space-y-1">
                      <div className="flex items-center justify-between gap-2 flex-wrap">
                        <div className="flex items-center gap-2">
                          <span className={`px-2 py-0.5 rounded text-[10px] font-mono font-semibold uppercase border ${badgeColor}`}>
                            {log.action}
                          </span>
                          <span className="font-semibold text-[#22231F]">
                            {log.admin_name}
                          </span>
                          {log.ip_address && (
                            <span className="text-[10px] text-[#686963] font-mono">
                              ({log.ip_address})
                            </span>
                          )}
                        </div>
                        <span className="text-[11px] text-[#686963] font-mono">
                          {new Date(log.timestamp).toLocaleString()}
                        </span>
                      </div>
                      <p className="text-[11px] text-[#686963] pl-1 font-mono">
                        {log.details}
                      </p>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        )}

        {/* ==========================================
            TAB 3: SECURITY & ROLE GUARD INFO
        ========================================== */}
        {activeTab === 'security' && (
          <div className="bg-white border border-[#EAE6DC] rounded-[16px] p-6 shadow-[0_1px_3px_rgba(34,35,31,0.04)] space-y-6">
            <div className="space-y-1">
              <h3 className="text-base font-semibold text-[#22231F] flex items-center gap-2">
                <Shield className="w-5 h-5 text-[#2F3B24]" />
                Access Control & Security Architecture
              </h3>
              <p className="text-xs text-[#686963]">
                Comprehensive security mechanisms enforcing role-based isolation and cryptographic key safety.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
              <div className="bg-[#FAF8F3] p-4 rounded-[12px] border border-[#EAE6DC] space-y-2">
                <div className="font-semibold text-[#22231F] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2F3B24]" />
                  Server-Side Role Guard
                </div>
                <p className="text-[#686963] leading-relaxed">
                  Every <code>/api/admin/*</code> endpoint executes <code>requireAdminAuth</code> middleware verifying session token signatures and <code>role === 'admin'</code> before performing any operation. Direct HTTP requests without admin role receive <code>403 Forbidden</code>.
                </p>
              </div>

              <div className="bg-[#FAF8F3] p-4 rounded-[12px] border border-[#EAE6DC] space-y-2">
                <div className="font-semibold text-[#22231F] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2F3B24]" />
                  Zero Client-Side Key Exposure
                </div>
                <p className="text-[#686963] leading-relaxed">
                  Raw API keys are masked server-side to <code>••••••••3f9a</code> before sending JSON responses. Full keys never leave the server container and cannot be viewed in browser DevTools or Network tabs.
                </p>
              </div>

              <div className="bg-[#FAF8F3] p-4 rounded-[12px] border border-[#EAE6DC] space-y-2">
                <div className="font-semibold text-[#22231F] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2F3B24]" />
                  AES-256-GCM Encryption At Rest
                </div>
                <p className="text-[#686963] leading-relaxed">
                  API secrets are encrypted with authenticated AES-256-GCM and unique initialization vectors (IVs) when written to persistent storage, decrypted only in-memory at execution time.
                </p>
              </div>

              <div className="bg-[#FAF8F3] p-4 rounded-[12px] border border-[#EAE6DC] space-y-2">
                <div className="font-semibold text-[#22231F] flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-[#2F3B24]" />
                  Rate-Limiting & Audit Trail
                </div>
                <p className="text-[#686963] leading-relaxed">
                  Admin routes are protected by sliding-window rate limiters. All configuration updates, key rotations, testing calls, and unauthorized access attempts are recorded in the audit log.
                </p>
              </div>
            </div>
          </div>
        )}
      </div>

      {/* ==========================================
          MODAL: ADD / EDIT API CONFIG
      ========================================== */}
      {modalMode && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#EAE6DC] rounded-[16px] shadow-[0_8px_32px_rgba(34,35,31,0.12)] max-w-lg w-full p-6 sm:p-8 space-y-6 animate-in fade-in zoom-in-95">
            <div className="flex items-center justify-between border-b border-[#EAE6DC] pb-4">
              <div className="space-y-0.5">
                <h3 className="text-lg font-serif-brand italic font-semibold text-[#22231F]">
                  {modalMode === 'create' ? 'Register New Interactions API' : 'Edit & Rotate API Key'}
                </h3>
                <p className="text-xs text-[#686963]">
                  {modalMode === 'create'
                    ? 'Configure API credentials for automated verification services.'
                    : `Updating configuration "${editingConfig?.name}".`}
                </p>
              </div>
              <button
                onClick={() => setModalMode(null)}
                className="p-1 rounded-[6px] hover:bg-[#FAF8F3] text-[#686963] transition-colors cursor-pointer"
              >
                <XCircle className="w-5 h-5" />
              </button>
            </div>

            {modalError && (
              <div className="bg-[#FCF0EE] border border-[#F3CDC7] rounded-[12px] p-3 text-xs text-[#C25745] font-semibold flex items-center gap-2">
                <AlertTriangle className="w-4 h-4 shrink-0" />
                <span>{modalError}</span>
              </div>
            )}

            <form onSubmit={handleSaveModal} className="space-y-4">
              {/* Name */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-semibold tracking-wider uppercase text-[#686963]">
                  Integration Name <span className="text-[#C25745]">*</span>
                </label>
                <input
                  type="text"
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  placeholder="e.g. Gemini Payment Verification"
                  required
                  className="w-full px-3.5 py-2.5 rounded-[12px] bg-[#FAF8F3] border border-[#EAE6DC] text-sm text-[#22231F] font-medium focus:outline-none focus:border-[#2F3B24] focus:bg-white"
                />
              </div>

              {/* Provider */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-semibold tracking-wider uppercase text-[#686963]">
                  Provider <span className="text-[#C25745]">*</span>
                </label>
                <select
                  value={formProvider}
                  onChange={(e) => setFormProvider(e.target.value as ApiProvider)}
                  className="w-full px-3.5 py-2.5 rounded-[12px] bg-[#FAF8F3] border border-[#EAE6DC] text-sm text-[#22231F] font-medium focus:outline-none focus:border-[#2F3B24] focus:bg-white"
                >
                  <option value="gemini">Google Gemini (Recommended for MFS Verification)</option>
                  <option value="openai">OpenAI</option>
                  <option value="custom">Custom Provider</option>
                </select>
              </div>

              {/* API Key */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <label className="block text-[11px] font-semibold tracking-wider uppercase text-[#686963]">
                    API Key {modalMode === 'create' ? <span className="text-[#C25745]">*</span> : '(Leave blank to keep existing)'}
                  </label>
                  {formApiKey.trim() && (
                    <button
                      type="button"
                      onClick={handleTestRawKey}
                      disabled={rawTestState.testing}
                      className="text-[11px] text-[#2F3B24] font-semibold hover:underline flex items-center gap-1 cursor-pointer"
                    >
                      <Activity className="w-3 h-3" />
                      {rawTestState.testing ? 'Validating...' : 'Validate Key'}
                    </button>
                  )}
                </div>

                <div className="relative">
                  <input
                    type={showKeyText ? 'text' : 'password'}
                    value={formApiKey}
                    onChange={(e) => setFormApiKey(e.target.value)}
                    placeholder={modalMode === 'edit' ? `Current: ${editingConfig?.masked_key}` : 'AIzaSy...'}
                    required={modalMode === 'create'}
                    className="w-full px-3.5 py-2.5 pr-10 rounded-[12px] bg-[#FAF8F3] border border-[#EAE6DC] text-sm text-[#22231F] font-mono focus:outline-none focus:border-[#2F3B24] focus:bg-white"
                  />
                  <button
                    type="button"
                    onClick={() => setShowKeyText(!showKeyText)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#686963] hover:text-[#22231F] cursor-pointer"
                  >
                    {showKeyText ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                  </button>
                </div>

                {/* Raw test result */}
                {rawTestState.result && (
                  <div className={`p-2.5 rounded-[10px] border text-xs mt-1.5 ${
                    rawTestState.result.success
                      ? 'bg-[#EFF4ED] border-[#D8E4D5] text-[#2F3B24]'
                      : 'bg-[#FCF0EE] border-[#F3CDC7] text-[#C25745]'
                  }`}>
                    {rawTestState.result.success
                      ? `Key Validated (${rawTestState.result.latencyMs}ms)`
                      : `Validation Error: ${rawTestState.result.error}`}
                  </div>
                )}
              </div>

              {/* Endpoint URL (Optional) */}
              <div className="space-y-1.5">
                <label className="block text-[11px] font-semibold tracking-wider uppercase text-[#686963]">
                  Endpoint URL (Optional)
                </label>
                <input
                  type="text"
                  value={formEndpoint}
                  onChange={(e) => setFormEndpoint(e.target.value)}
                  placeholder="https://... (leave blank for standard)"
                  className="w-full px-3.5 py-2.5 rounded-[12px] bg-[#FAF8F3] border border-[#EAE6DC] text-sm text-[#22231F] font-mono focus:outline-none focus:border-[#2F3B24] focus:bg-white"
                />
              </div>

              {/* Enabled toggle */}
              <div className="flex items-center gap-2 pt-1">
                <input
                  type="checkbox"
                  id="formEnabledToggle"
                  checked={formEnabled}
                  onChange={(e) => setFormEnabled(e.target.checked)}
                  className="w-4 h-4 rounded text-[#2F3B24] accent-[#2F3B24]"
                />
                <label htmlFor="formEnabledToggle" className="text-xs font-semibold text-[#22231F] cursor-pointer">
                  Set as active & enabled integration
                </label>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[#EAE6DC]">
                <button
                  type="button"
                  onClick={() => setModalMode(null)}
                  className="px-4 py-2.5 rounded-[12px] border border-[#EAE6DC] bg-transparent hover:bg-[#FAF8F3] text-[#686963] font-semibold text-xs transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2.5 rounded-[12px] bg-[#2F3B24] hover:bg-[#242E1C] text-white font-semibold text-xs transition-all shadow-xs flex items-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isSaving ? (
                    <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin" />
                  Saving...
                </>
                  ) : (
                    <>
                  <Check className="w-3.5 h-3.5" />
                  {modalMode === 'create' ? 'Save Integration' : 'Apply Changes'}
                </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ==========================================
          MODAL: DELETE CONFIRMATION
      ========================================== */}
      {deletingConfig && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white border border-[#EAE6DC] rounded-[16px] shadow-[0_8px_32px_rgba(34,35,31,0.12)] max-w-sm w-full p-6 space-y-4">
            <div className="w-12 h-12 rounded-[12px] bg-[#FCF0EE] text-[#C25745] flex items-center justify-center mx-auto border border-[#F3CDC7]">
              <Trash2 className="w-6 h-6" />
            </div>
            <div className="text-center space-y-1">
              <h3 className="text-base font-semibold text-[#22231F]">Delete API Integration?</h3>
              <p className="text-xs text-[#686963]">
                Are you sure you want to delete <strong>"{deletingConfig.name}"</strong> ({deletingConfig.masked_key})? Automated verification services relying on this key will stop working.
              </p>
            </div>

            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => setDeletingConfig(null)}
                className="flex-1 py-2.5 rounded-[12px] border border-[#EAE6DC] text-[#686963] font-semibold text-xs hover:bg-[#FAF8F3] cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={isDeleting}
                className="flex-1 py-2.5 rounded-[12px] bg-[#C25745] text-white font-semibold text-xs hover:bg-[#963E2E] transition-colors cursor-pointer flex items-center justify-center gap-1.5"
              >
                {isDeleting ? 'Deleting...' : 'Delete'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
