export type VerificationVerdict =
  | 'VERIFIED'
  | 'NOT_PAYMENT_SCREENSHOT'
  | 'PROVIDER_MISMATCH'
  | 'TRANSACTION_ID_MISMATCH'
  | 'SENDER_NUMBER_MISMATCH'
  | 'UNREADABLE';

export interface GeminiVerificationResult {
  is_payment_screenshot: boolean;
  provider: string;
  phone_number: string | null;
  transaction_id: string | null;
  amount: number | null;
  phoneMatches: boolean;
  txnMatches: boolean;
  providerMatches: boolean;
  isVerified: boolean;
  verdict: VerificationVerdict;
  errorMessage?: string;
}

export async function verifyWithGemini(
  imageBase64: string,
  typedSenderNumber: string,
  typedTxnId: string,
  selectedProvider: 'bkash' | 'nagad' | string = 'bkash',
  mimeType: string = 'image/png'
): Promise<GeminiVerificationResult> {
  const response = await fetch('/api/verify-screenshot', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      imageBase64,
      mimeType,
      typedSenderNumber,
      typedTxnId,
      selectedProvider,
    }),
  });

  if (!response.ok) {
    throw new Error(`Server returned status ${response.status}`);
  }

  const data = await response.json();
  console.log('[Gemini Verification Server Response]:', data);

  return {
    is_payment_screenshot: Boolean(data.is_payment_screenshot),
    provider: data.provider || 'none',
    phone_number: data.phone_number || null,
    transaction_id: data.transaction_id || null,
    amount: typeof data.amount === 'number' ? data.amount : null,
    phoneMatches: Boolean(data.phoneMatches),
    txnMatches: Boolean(data.txnMatches),
    providerMatches: Boolean(data.providerMatches),
    isVerified: Boolean(data.isVerified),
    verdict: data.verdict || (data.isVerified ? 'VERIFIED' : 'NOT_PAYMENT_SCREENSHOT'),
    errorMessage: data.errorMessage || undefined,
  };
}
