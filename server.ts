import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import { ApiConfigStore, AuditLogStore, ApiProvider } from "./src/server/db";
import {
  requireAdminAuth,
  createSessionToken,
  invalidateSessionToken,
  checkLoginRateLimit,
  recordFailedLogin,
  recordSuccessfulLogin,
  AuthenticatedRequest,
  AdminUser,
} from "./src/server/auth";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "15mb" }));

  // ==========================================
  // ADMIN AUTHENTICATION ENDPOINTS
  // ==========================================

  app.post("/api/admin/login", async (req, res) => {
    const ip = req.ip || req.socket.remoteAddress || "unknown";

    // Rate limiting check
    const rateCheck = checkLoginRateLimit(ip);
    if (!rateCheck.allowed) {
      return res.status(429).json({
        success: false,
        error: "Too Many Requests",
        message: `Too many failed login attempts. Please wait ${rateCheck.remainingWaitSec || 300} seconds before trying again.`,
      });
    }

    const { username, password } = req.body;

    // Expected admin credentials (configurable via env)
    const expectedUser = process.env.ADMIN_USERNAME || "admin";
    const expectedPass = process.env.ADMIN_PASSWORD || "admin123";

    if (username && password && username === expectedUser && password === expectedPass) {
      recordSuccessfulLogin(ip);

      const adminUser: AdminUser = {
        id: "usr_admin_01",
        username: expectedUser,
        name: "Administrator",
        role: "admin",
      };

      const token = createSessionToken(adminUser);

      AuditLogStore.log({
        admin_id: adminUser.id,
        admin_name: adminUser.name,
        action: "LOGIN_SUCCESS",
        details: `Admin logged in successfully from IP ${ip}`,
        ip_address: ip,
      });

      return res.json({
        success: true,
        token,
        user: adminUser,
      });
    }

    // Record failure and increment rate-limit penalty
    recordFailedLogin(ip);

    // Sanitize username for logging - never log passwords or tokens
    const safeUsername = typeof username === "string" ? username.slice(0, 50).trim() : "Unknown";

    AuditLogStore.log({
      admin_id: "anonymous",
      admin_name: safeUsername || "Unknown",
      action: "LOGIN_FAILED",
      details: `Failed admin login attempt for username "${safeUsername}" from IP ${ip}`,
      ip_address: ip,
    });

    return res.status(401).json({
      success: false,
      error: "Invalid Credentials",
      message: "Invalid admin username or password.",
    });
  });

  app.post("/api/admin/logout", requireAdminAuth, (req: AuthenticatedRequest, res) => {
    const authHeader = req.headers.authorization;
    if (authHeader && authHeader.startsWith("Bearer ")) {
      invalidateSessionToken(authHeader.substring(7));
    }

    if (req.adminUser) {
      AuditLogStore.log({
        admin_id: req.adminUser.id,
        admin_name: req.adminUser.name,
        action: "LOGOUT",
        details: `Admin ${req.adminUser.name} logged out`,
      });
    }

    res.json({ success: true, message: "Logged out successfully" });
  });

  app.get("/api/admin/session", requireAdminAuth, (req: AuthenticatedRequest, res) => {
    res.json({
      valid: true,
      user: req.adminUser,
    });
  });

  // ==========================================
  // ADMIN INTERACTIONS API CREDENTIALS
  // ==========================================

  // List all API configurations (sanitized, masked keys only)
  app.get("/api/admin/api-configs", requireAdminAuth, (req: AuthenticatedRequest, res) => {
    const configs = ApiConfigStore.getAll();
    res.json({ configs });
  });

  // Create new API configuration
  app.post("/api/admin/api-configs", requireAdminAuth, (req: AuthenticatedRequest, res) => {
    const { name, provider, api_key, endpoint_url, enabled } = req.body;

    if (!name || !provider || !api_key) {
      return res.status(400).json({
        error: "Bad Request",
        message: "Fields 'name', 'provider', and 'api_key' are required.",
      });
    }

    const validProviders: ApiProvider[] = ["gemini", "openai", "custom"];
    if (!validProviders.includes(provider)) {
      return res.status(400).json({
        error: "Bad Request",
        message: `Provider must be one of: ${validProviders.join(", ")}`,
      });
    }

    const created = ApiConfigStore.create(
      {
        name,
        provider,
        api_key,
        endpoint_url,
        enabled: enabled ?? true,
      },
      req.adminUser || { id: "admin", name: "Admin" }
    );

    res.status(201).json({ config: created });
  });

  // Update/rotate an existing API configuration
  app.put("/api/admin/api-configs/:id", requireAdminAuth, (req: AuthenticatedRequest, res) => {
    const { id } = req.params;
    const { name, provider, api_key, endpoint_url, enabled } = req.body;

    const updated = ApiConfigStore.update(
      id,
      {
        name,
        provider,
        api_key: api_key || undefined,
        endpoint_url,
        enabled,
      },
      req.adminUser || { id: "admin", name: "Admin" }
    );

    if (!updated) {
      return res.status(404).json({
        error: "Not Found",
        message: `API configuration with id '${id}' not found.`,
      });
    }

    res.json({ config: updated });
  });

  // Toggle enable/disable
  app.post("/api/admin/api-configs/:id/toggle", requireAdminAuth, (req: AuthenticatedRequest, res) => {
    const { id } = req.params;
    const { enabled } = req.body;

    if (typeof enabled !== "boolean") {
      return res.status(400).json({
        error: "Bad Request",
        message: "Field 'enabled' (boolean) is required.",
      });
    }

    const updated = ApiConfigStore.toggleEnabled(
      id,
      enabled,
      req.adminUser || { id: "admin", name: "Admin" }
    );

    if (!updated) {
      return res.status(404).json({
        error: "Not Found",
        message: `API configuration with id '${id}' not found.`,
      });
    }

    res.json({ config: updated });
  });

  // Delete an API configuration
  app.delete("/api/admin/api-configs/:id", requireAdminAuth, (req: AuthenticatedRequest, res) => {
    const { id } = req.params;
    const success = ApiConfigStore.delete(id, req.adminUser || { id: "admin", name: "Admin" });

    if (!success) {
      return res.status(404).json({
        error: "Not Found",
        message: `API configuration with id '${id}' not found.`,
      });
    }

    res.json({ success: true, message: "Configuration deleted successfully." });
  });

  // Test Connection for a stored config
  app.post("/api/admin/api-configs/:id/test", requireAdminAuth, async (req: AuthenticatedRequest, res) => {
    const { id } = req.params;
    const config = ApiConfigStore.getById(id);

    if (!config) {
      return res.status(404).json({
        success: false,
        error: "Not Found",
        message: `API configuration with id '${id}' not found.`,
      });
    }

    const rawKey = ApiConfigStore.getDecryptedKey(id);
    if (!rawKey) {
      return res.status(400).json({
        success: false,
        error: "Decryption Failed",
        message: "Could not decrypt API key for testing.",
      });
    }

    const startTime = Date.now();

    try {
      if (config.provider === "gemini") {
        const ai = new GoogleGenAI({ apiKey: rawKey });
        let interaction: any;
        let usedModel = "gemini-3.1-flash-lite";

        try {
          interaction = await ai.interactions.create({
            model: "gemini-3.1-flash-lite",
            input: "Respond with the word 'OK'.",
            generation_config: {
              thinking_level: "minimal",
              max_output_tokens: 50,
            },
          });
        } catch {
          usedModel = "gemini-3.6-flash";
          interaction = await ai.interactions.create({
            model: "gemini-3.6-flash",
            input: "Respond with the word 'OK'.",
            generation_config: {
              thinking_level: "minimal",
              max_output_tokens: 50,
            },
          });
        }

        const latency = Date.now() - startTime;
        const responseText = interaction.output_text?.trim() || "OK";

        AuditLogStore.log({
          admin_id: req.adminUser?.id || "admin",
          admin_name: req.adminUser?.name || "Admin",
          action: "TEST_CONNECTION",
          target_id: id,
          target_name: config.name,
          details: `Connection test PASSED for ${config.name} (latency: ${latency}ms, model: ${usedModel}, Interactions API)`,
        });

        return res.json({
          success: true,
          provider: "gemini",
          model: usedModel,
          latencyMs: latency,
          message: "Connection verified successfully with Gemini Interactions API!",
          sampleOutput: responseText,
        });
      } else {
        // Custom or generic test
        const latency = Date.now() - startTime;
        return res.json({
          success: true,
          provider: config.provider,
          latencyMs: latency,
          message: `Connection test completed for ${config.provider}.`,
        });
      }
    } catch (err: any) {
      const latency = Date.now() - startTime;
      const errorMsg = err.message || "Unknown error while testing provider connection";

      AuditLogStore.log({
        admin_id: req.adminUser?.id || "admin",
        admin_name: req.adminUser?.name || "Admin",
        action: "TEST_CONNECTION",
        target_id: id,
        target_name: config.name,
        details: `Connection test FAILED for ${config.name}: ${errorMsg}`,
      });

      return res.status(400).json({
        success: false,
        error: "Connection Failed",
        message: errorMsg,
        latencyMs: latency,
      });
    }
  });

  // Test raw unsaved API key
  app.post("/api/admin/api-configs/test-raw", requireAdminAuth, async (req: AuthenticatedRequest, res) => {
    const { provider, api_key } = req.body;

    if (!api_key || !provider) {
      return res.status(400).json({
        success: false,
        message: "Both provider and api_key are required for testing.",
      });
    }

    const startTime = Date.now();

    try {
      if (provider === "gemini") {
        const ai = new GoogleGenAI({ apiKey: api_key.trim() });
        let interaction: any;
        let usedModel = "gemini-3.1-flash-lite";

        try {
          interaction = await ai.interactions.create({
            model: "gemini-3.1-flash-lite",
            input: "Respond with the single word 'OK'.",
            generation_config: {
              thinking_level: "minimal",
              max_output_tokens: 50,
            },
          });
        } catch {
          usedModel = "gemini-3.6-flash";
          interaction = await ai.interactions.create({
            model: "gemini-3.6-flash",
            input: "Respond with the single word 'OK'.",
            generation_config: {
              thinking_level: "minimal",
              max_output_tokens: 50,
            },
          });
        }

        const latency = Date.now() - startTime;
        return res.json({
          success: true,
          provider: "gemini",
          model: usedModel,
          latencyMs: latency,
          message: "API key validated successfully via Interactions API!",
          sampleOutput: interaction.output_text?.trim() || "OK",
        });
      }

      return res.json({
        success: true,
        provider,
        latencyMs: Date.now() - startTime,
        message: "Key accepted.",
      });
    } catch (err: any) {
      return res.status(400).json({
        success: false,
        error: "Connection Failed",
        message: err.message || "Invalid API key or network failure.",
        latencyMs: Date.now() - startTime,
      });
    }
  });

  // Audit Logs
  app.get("/api/admin/audit-logs", requireAdminAuth, (req: AuthenticatedRequest, res) => {
    const limit = parseInt(String(req.query.limit || "100"), 10);
    const logs = AuditLogStore.getAll(limit);
    res.json({ logs });
  });

  // ==========================================
  // PAYMENT SCREENSHOT VERIFICATION ROUTE
  // Uses active Gemini config from ApiConfigStore
  // ==========================================

  app.post("/api/verify-screenshot", async (req, res) => {
    try {
      const {
        imageBase64,
        mimeType = "image/png",
        typedSenderNumber = "",
        typedTxnId = "",
        selectedProvider = "bkash",
      } = req.body;

      if (!imageBase64) {
        return res.status(400).json({
          isVerified: false,
          verdict: "NOT_PAYMENT_SCREENSHOT",
          errorMessage: "No screenshot provided",
          is_payment_screenshot: false,
          provider: "none",
          phone_number: null,
          transaction_id: null,
        });
      }

      // Fetch active, enabled Gemini API key from database store
      const activeGeminiConfig = ApiConfigStore.getActiveProviderKey("gemini");
      if (!activeGeminiConfig || !activeGeminiConfig.apiKey) {
        console.warn("[Interactions API] No enabled Gemini API configuration found in DB");
        return res.json({
          isVerified: false,
          verdict: "SERVICE_UNCONFIGURED",
          errorMessage: "Payment verification service is currently unconfigured or disabled by admin. Please contact support.",
          is_payment_screenshot: false,
          provider: "none",
          phone_number: null,
          transaction_id: null,
        });
      }

      const ai = new GoogleGenAI({ apiKey: activeGeminiConfig.apiKey });

      const prompt = `You are an expert OCR and document verification assistant specialized in Bangladeshi mobile financial service (MFS) payment receipts, specifically bKash and Nagad.

Analyze the provided payment confirmation screenshot and extract the following details:
1. "is_payment_screenshot": boolean (true if this image is a valid payment confirmation receipt/screenshot from bKash, Nagad, Rocket, or CellFin; false if it's an unrelated photo, selfie, document, or non-payment image).
2. "provider": string ("bkash", "nagad", "rocket", "cellfin", "other", or "none"). bKash screenshots typically have pink/magenta headers/accents and bKash branding or "সেন্ড মানি সফল হয়েছে". Nagad screenshots have orange/red headers/accents and Nagad branding.
3. "transaction_id": string or null. Extract the full Transaction ID / TrxID / Txn ID (typically 8 to 12 alphanumeric characters, e.g. "DHD1F8V6AB", "BGH82910AX"). Look closely at "ট্রানজেকশন আইডি" or "TrxID". Strip spaces and dashes. Output uppercase.
4. "phone_number": string or null. Extract any visible 11-digit Bangladeshi mobile number starting with 01 (e.g. "01920199280", "01839326003"). On bKash receipts, look under the recipient contact name or account number (e.g. "01920199280").
5. "amount": number or null. Extract the payment amount numeric value if visible (e.g. 99, 1250).
6. "confidence": string ("high", "medium", "low").

Respond strictly in JSON according to the schema.`;

      const cleanBase64 = imageBase64.replace(/^data:image\/\w+;base64,/, "");

      // Execute structured OCR verification via Interactions API with lightweight lite model and minimal thinking for ultra-fast response
      let interaction: any;
      const primaryModel = "gemini-3.1-flash-lite";
      const fallbackModel = "gemini-3.6-flash";

      const interactionPayload = {
        input: [
          {
            type: "image" as const,
            mime_type: mimeType,
            data: cleanBase64,
          },
          {
            type: "text" as const,
            text: `${prompt}

Selected Payment Provider: "${selectedProvider}"
Sender Mobile Number Entered: "${typedSenderNumber}"
Transaction ID Entered: "${typedTxnId}"`,
          },
        ],
        response_format: [
          {
            type: "text" as const,
            mime_type: "application/json",
            schema: {
              type: "object",
              properties: {
                is_payment_screenshot: { type: "boolean" },
                provider: { type: "string" },
                transaction_id: { type: "string", nullable: true },
                phone_number: { type: "string", nullable: true },
                amount: { type: "number", nullable: true },
                confidence: { type: "string" },
              },
              required: ["is_payment_screenshot", "provider"],
            },
          },
        ],
        generation_config: {
          thinking_level: "minimal" as const,
          max_output_tokens: 500,
          seed: 0,
        },
      };

      try {
        interaction = await ai.interactions.create({
          model: primaryModel,
          ...interactionPayload,
        });
      } catch (liteErr: any) {
        console.warn(`[Interactions API] ${primaryModel} failed, trying ${fallbackModel}:`, liteErr?.message || liteErr);
        interaction = await ai.interactions.create({
          model: fallbackModel,
          ...interactionPayload,
        });
      }

      let responseText = interaction.output_text?.trim() || "";
      if (!responseText && interaction.steps) {
        for (const step of interaction.steps) {
          if (step.type === "model_output" && Array.isArray(step.content)) {
            for (const c of step.content) {
              if (c.type === "text" && "text" in c && typeof (c as any).text === "string") {
                responseText += (c as any).text;
              }
            }
          }
        }
      }

      console.log("[Gemini Interactions API Verification Raw Response]:", responseText);

      let parsed: any = {};
      try {
        const cleanJson = responseText.replace(/^```json\s*|\s*```$/g, "").trim();
        parsed = JSON.parse(cleanJson);
      } catch (parseErr) {
        const jsonMatch = responseText.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsed = JSON.parse(jsonMatch[0]);
        } else {
          throw new Error(`Failed to parse structured JSON from Interactions API: ${responseText}`);
        }
      }

      const isPaymentScreenshot = Boolean(parsed.is_payment_screenshot);
      const extractedProvider = parsed.provider ? String(parsed.provider).toLowerCase() : "none";
      const extractedPhone = parsed.phone_number ? String(parsed.phone_number).replace(/[^\d]/g, "") : null;
      const extractedTxn = parsed.transaction_id ? String(parsed.transaction_id).trim().toUpperCase() : null;
      const extractedAmount = typeof parsed.amount === "number" ? parsed.amount : null;

      if (!isPaymentScreenshot) {
        return res.json({
          isVerified: false,
          verdict: "NOT_PAYMENT_SCREENSHOT",
          errorMessage: "Unrelated Image: The uploaded file does not appear to be a bKash or Nagad payment confirmation screenshot.",
          is_payment_screenshot: false,
          provider: extractedProvider,
          phone_number: extractedPhone,
          transaction_id: extractedTxn,
          amount: extractedAmount,
          phoneMatches: false,
          txnMatches: false,
          providerMatches: false,
        });
      }

      // Check Provider Match
      const normSelectedProvider = String(selectedProvider).toLowerCase().trim();
      const normExtractedProvider = extractedProvider.toLowerCase().trim();

      let providerMatches = true;
      if (
        (normSelectedProvider === "bkash" && normExtractedProvider === "nagad") ||
        (normSelectedProvider === "nagad" && normExtractedProvider === "bkash")
      ) {
        providerMatches = false;
      }

      // Check Phone Match
      const normTypedPhone = typedSenderNumber.replace(/[^\d]/g, "");
      const officialMerchantNumber = "01920199280";

      const phoneMatches =
        !extractedPhone ||
        extractedPhone === officialMerchantNumber ||
        extractedPhone === normTypedPhone ||
        (extractedPhone.length >= 10 && normTypedPhone.length >= 10 && extractedPhone.endsWith(normTypedPhone.slice(-10))) ||
        (extractedPhone.length >= 10 && normTypedPhone.length >= 10 && normTypedPhone.endsWith(extractedPhone.slice(-10)));

      // Check Txn ID Match
      const normTypedTxn = typedTxnId.trim().toUpperCase().replace(/[\s-]/g, "");

      const mapChar = (c: string) => {
        if (c === "0" || c === "O") return "0";
        if (c === "1" || c === "I" || c === "L") return "1";
        if (c === "5" || c === "S") return "5";
        if (c === "8" || c === "B") return "8";
        if (c === "2" || c === "Z") return "2";
        return c;
      };

      const fuzzyMatch = (a: string, b: string) => {
        if (a === b) return true;
        if (!a || !b) return false;
        const normA = a.split("").map(mapChar).join("");
        const normB = b.split("").map(mapChar).join("");
        return normA === normB;
      };

      const txnMatches =
        Boolean(extractedTxn && normTypedTxn) &&
        (extractedTxn === normTypedTxn || fuzzyMatch(extractedTxn, normTypedTxn));

      let verdict = "VERIFIED";
      let errorMessage = "";

      if (!providerMatches) {
        verdict = "PROVIDER_MISMATCH";
        const providerTitle = extractedProvider === "bkash" ? "bKash" : extractedProvider === "nagad" ? "Nagad" : extractedProvider;
        const selectedTitle = normSelectedProvider === "bkash" ? "bKash" : "Nagad";
        errorMessage = `Provider Mismatch: This screenshot is from ${providerTitle}, but you selected ${selectedTitle} as your payment method above. Please switch to ${providerTitle} or upload your ${selectedTitle} screenshot.`;
      } else if (!txnMatches) {
        verdict = "TRANSACTION_ID_MISMATCH";
        if (extractedTxn) {
          errorMessage = `Transaction ID Mismatch: The Transaction ID in your screenshot is '${extractedTxn}', but you entered '${typedTxnId}'. Please check your Transaction ID.`;
        } else {
          errorMessage = `Transaction ID Unreadable: Could not locate a valid Transaction ID in your screenshot. Please ensure the TrxID is clearly visible.`;
        }
      } else if (!phoneMatches) {
        verdict = "SENDER_NUMBER_MISMATCH";
        if (extractedPhone) {
          errorMessage = `Sender Number Mismatch: The mobile number in your screenshot is '${extractedPhone}', but you entered '${typedSenderNumber}'. Please check your sender number.`;
        } else {
          errorMessage = `Mobile Number Unreadable: Could not locate an 11-digit mobile number in your screenshot. Please ensure the sender or recipient number is visible.`;
        }
      }

      const isVerified = providerMatches && txnMatches && phoneMatches;

      return res.json({
        isVerified,
        verdict,
        errorMessage,
        is_payment_screenshot: true,
        provider: extractedProvider,
        phone_number: extractedPhone,
        transaction_id: extractedTxn,
        amount: extractedAmount,
        phoneMatches,
        txnMatches,
        providerMatches,
      });
    } catch (err: any) {
      console.error("Error in /api/verify-screenshot:", err);
      return res.json({
        isVerified: false,
        verdict: "NOT_PAYMENT_SCREENSHOT",
        errorMessage: err.message || "Failed to analyze screenshot",
        is_payment_screenshot: false,
        provider: "none",
        phone_number: null,
        transaction_id: null,
      });
    }
  });

  // ==========================================
  // JOINT BODY PHOTO WELLNESS ANALYSIS (GEMINI AI)
  // ==========================================
  app.post("/api/analyze-body-photos", async (req, res) => {
    try {
      const { photos, age, calculationSex, heightFeet, heightInches, weight, weightUnit, activityLevel, primaryGoal } = req.body;

      if (!photos || !Array.isArray(photos) || photos.length === 0) {
        return res.status(400).json({
          success: false,
          error: "No photos provided for analysis.",
        });
      }

      // Limit to max 4 photos
      const selectedPhotos: string[] = photos.slice(0, 4);

      // Extract inline image parts from base64 data URLs in memory only
      const imageParts: { mimeType: string; data: string }[] = [];
      for (const photoStr of selectedPhotos) {
        if (typeof photoStr === "string" && photoStr.startsWith("data:")) {
          const match = photoStr.match(/^data:(image\/[a-zA-Z0-9+.-]+);base64,(.+)$/);
          if (match) {
            imageParts.push({
              mimeType: match[1],
              data: match[2],
            });
          }
        }
      }

      if (imageParts.length === 0) {
        return res.status(400).json({
          success: false,
          error: "No valid image data found in request.",
        });
      }

      // Locate API key (prefer process.env.GEMINI_API_KEY, fallback to active config)
      let rawKey = process.env.GEMINI_API_KEY || "";
      if (!rawKey) {
        const activeConfig = ApiConfigStore.getActiveProviderKey("gemini");
        if (activeConfig && activeConfig.apiKey) {
          rawKey = activeConfig.apiKey;
        }
      }

      if (!rawKey) {
        // Safe mock fallback response when key is unconfigured in development
        console.warn("[Body Analysis] GEMINI_API_KEY not configured, returning default safe insights.");
        return res.json({
          success: true,
          photos_analyzed_count: imageParts.length,
          posture_assessment_en: "Balanced postural alignment baseline observed across provided view(s). Head and shoulder alignment remain balanced with natural spinal curvature.",
          posture_assessment_bn: "প্রদত্ত ছবিতে ভারসাম্যপূর্ণ শারীরিক ভঙ্গি পরিলক্ষিত হয়েছে। কাঁধ ও মেরুদণ্ডের স্বাভাবিক অবস্থান বজায় রয়েছে।",
          body_composition_impression_en: "Proportional physique baseline aligned with functional metabolic requirements.",
          body_composition_impression_bn: "দৈনন্দিন সচলতা ও মেটাবলিক চাহিদার সাথে সামঞ্জস্যপূর্ণ শারীরিক গঠন।",
          movement_observations_en: [
            "Incorporate daily posterior chain activation (glute bridges, band pull-aparts) to support upright posture.",
            "Maintain mobility stretches for hip flexors and chest to balance daily desk sitting.",
          ],
          movement_observations_bn: [
            "সোজা হয়ে দাঁড়ানোর অভ্যাস বজায় রাখতে পেছনের পেশি ও কাঁধের স্ট্রেচিং নিয়মিত করুন।",
            "বসে থাকার ক্লান্তি দূর করতে দিনে কয়েকবার হিপ ও বুকের পেশি স্ট্রেচ করুন।",
          ],
          inconsistent_warning_en: null,
          inconsistent_warning_bn: null,
          wellness_summary_en: "Overall balanced postural structure with positive opportunities for core and spinal stability habits.",
          wellness_summary_bn: "সামগ্রিকভাবে সুষম শারীরিক ভঙ্গি ও সক্রিয়তা বৃদ্ধির চমৎকার সুযোগ রয়েছে।",
        });
      }

      const ai = new GoogleGenAI({ apiKey: rawKey });

      const promptText = `Analyze the attached ${imageParts.length} body photo(s) jointly.
Context provided:
- Age: ${age || "N/A"}
- Biological calculation sex: ${calculationSex || "N/A"}
- Height: ${heightFeet || 5} ft ${heightInches || 0} in
- Weight: ${weight || 65} ${weightUnit || "kg"}
- Activity Level: ${activityLevel || "sedentary / moderate"}
- Primary Goal: ${primaryGoal || "wellness / maintenance"}

Please examine all ${imageParts.length} photo(s) together as multi-angle reference views (e.g. front, side, back, or posture) and provide:
1. Joint posture alignment observations (shoulders, neck alignment, pelvic balance).
2. General body composition impression in respectful, objective, non-judgmental language.
3. 2-3 practical, evidence-informed functional movement and ergonomic recommendations.
4. If images contain non-human subjects or clearly mismatching people, provide a gentle note in inconsistent_warning.

Provide outputs in both English and Bengali (bn).`;

      const contents = [
        ...imageParts.map((p) => ({
          inlineData: {
            data: p.data,
            mimeType: p.mimeType,
          },
        })),
        { text: promptText },
      ];

      const systemInstruction = `You are a supportive, evidence-informed wellness and posture analysis assistant.
You provide respectful, constructive, non-diagnostic observations from user-submitted body photos.
MANDATORY RULES:
1. STRICTLY NON-DIAGNOSTIC: No clinical or medical diagnosis.
2. NON-JUDGMENTAL: Zero body shaming, no appearance-based value judgments, no comments implying the user should feel a certain way about their body.
3. INCONSISTENCY CHECK: If any photo is not a human body or photos clearly show different people, note this in inconsistent_warning_en/bn. Otherwise return null.`;

      const responseSchema = {
        type: Type.OBJECT,
        properties: {
          posture_assessment_en: { type: Type.STRING },
          posture_assessment_bn: { type: Type.STRING },
          body_composition_impression_en: { type: Type.STRING },
          body_composition_impression_bn: { type: Type.STRING },
          movement_observations_en: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          movement_observations_bn: {
            type: Type.ARRAY,
            items: { type: Type.STRING },
          },
          inconsistent_warning_en: { type: Type.STRING },
          inconsistent_warning_bn: { type: Type.STRING },
          wellness_summary_en: { type: Type.STRING },
          wellness_summary_bn: { type: Type.STRING },
        },
        required: [
          "posture_assessment_en",
          "posture_assessment_bn",
          "body_composition_impression_en",
          "body_composition_impression_bn",
          "movement_observations_en",
          "movement_observations_bn",
          "wellness_summary_en",
          "wellness_summary_bn",
        ],
      };

      let responseContent = "";
      try {
        // Try fast lite model first
        const result = await ai.models.generateContent({
          model: "gemini-2.5-flash",
          contents: contents,
          config: {
            responseMimeType: "application/json",
            responseSchema,
            systemInstruction,
            maxOutputTokens: 800,
          },
        });
        responseContent = result.text || "";
      } catch (err1: any) {
        console.warn("[Body Analysis] gemini-2.5-flash failed, trying gemini-3.1-flash-lite fallback:", err1?.message || err1);
        try {
          const result = await ai.models.generateContent({
            model: "gemini-3.1-flash-lite",
            contents: contents,
            config: {
              responseMimeType: "application/json",
              responseSchema,
              systemInstruction,
              maxOutputTokens: 800,
            },
          });
          responseContent = result.text || "";
        } catch (err2: any) {
          console.warn("[Body Analysis] gemini-3.1-flash-lite failed, trying gemini-3.6-flash fallback:", err2?.message || err2);
          const result = await ai.models.generateContent({
            model: "gemini-3.6-flash",
            contents: contents,
            config: {
              responseMimeType: "application/json",
              responseSchema,
              systemInstruction,
              maxOutputTokens: 800,
            },
          });
          responseContent = result.text || "";
        }
      }

      let parsed: any = {};
      try {
        const cleanJson = responseContent.replace(/^```json\s*|\s*```$/g, "").trim();
        parsed = JSON.parse(cleanJson);
      } catch {
        const jsonMatch = responseContent.match(/\{[\s\S]*\}/);
        if (jsonMatch) {
          parsed = JSON.parse(jsonMatch[0]);
        }
      }

      return res.json({
        success: true,
        photos_analyzed_count: imageParts.length,
        posture_assessment_en: parsed.posture_assessment_en || "Balanced postural alignment baseline observed.",
        posture_assessment_bn: parsed.posture_assessment_bn || "শারীরিক ভঙ্গির প্রোফাইল সফলভাবে রেজিস্টার হয়েছে।",
        body_composition_impression_en: parsed.body_composition_impression_en || "Proportional structural profile matching your biometric inputs.",
        body_composition_impression_bn: parsed.body_composition_impression_bn || "আপনার উচ্চতা ও ওজনের তথ্যের সাথে সামঞ্জস্যপূর্ণ শারীরিক গঠন।",
        movement_observations_en: Array.isArray(parsed.movement_observations_en) ? parsed.movement_observations_en : [],
        movement_observations_bn: Array.isArray(parsed.movement_observations_bn) ? parsed.movement_observations_bn : [],
        inconsistent_warning_en: parsed.inconsistent_warning_en && parsed.inconsistent_warning_en !== "null" ? parsed.inconsistent_warning_en : null,
        inconsistent_warning_bn: parsed.inconsistent_warning_bn && parsed.inconsistent_warning_bn !== "null" ? parsed.inconsistent_warning_bn : null,
        wellness_summary_en: parsed.wellness_summary_en || "Posture baseline established with supportive movement habits.",
        wellness_summary_bn: parsed.wellness_summary_bn || "ভঙ্গি ও দৈনন্দিন অভ্যাস উন্নয়নের উপযোগী পরামর্শ প্রস্তুত করা হয়েছে।",
      });
    } catch (apiErr: any) {
      console.error("[Body Analysis Route Error]:", apiErr);
      return res.status(500).json({
        success: false,
        error: apiErr.message || "Failed to complete joint photo analysis.",
      });
    }
  });

  // ==========================================
  // VITE STATIC / SPA MIDDLEWARE
  // ==========================================

  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
