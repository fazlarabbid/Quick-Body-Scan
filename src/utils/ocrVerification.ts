import { createWorker } from 'tesseract.js';

export interface VerificationResult {
  status: 'matched' | 'manual_review' | 'mismatch';
  senderMatched: boolean;
  txnMatched: boolean;
  extractedText: string;
  errorMessage?: string;
  noticeMessage?: string;
}

// Common OCR character replacements for fuzzy matching TrxIDs
function generateFuzzyRegex(input: string): RegExp {
  const clean = input.trim().toUpperCase().replace(/[\s-]/g, '');
  if (!clean) return new RegExp('a^'); // Never match empty

  let pattern = '';
  for (const char of clean) {
    if (char === '0' || char === 'O') {
      pattern += '[0O]';
    } else if (char === '1' || char === 'I' || char === 'L' || char === 'l') {
      pattern += '[1ILl|]';
    } else if (char === '5' || char === 'S') {
      pattern += '[5S]';
    } else if (char === '8' || char === 'B') {
      pattern += '[8B]';
    } else if (char === '2' || char === 'Z') {
      pattern += '[2Z]';
    } else {
      pattern += char.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
  }
  return new RegExp(pattern, 'i');
}

export async function verifyScreenshotDetails(
  imageFile: File | string,
  userSenderNumber: string,
  userTxnId: string
): Promise<VerificationResult> {
  let extractedText = '';

  try {
    const worker = await createWorker('eng');
    const imageSource = typeof imageFile === 'string' ? imageFile : URL.createObjectURL(imageFile);
    
    const ret = await worker.recognize(imageSource);
    extractedText = ret.data.text || '';
    await worker.terminate();

    if (typeof imageFile !== 'string') {
      URL.revokeObjectURL(imageSource);
    }
  } catch (err) {
    console.warn('OCR processing warning:', err);
    // If OCR engine fails to initialize or process image, gracefully route to manual review
    return {
      status: 'manual_review',
      senderMatched: false,
      txnMatched: false,
      extractedText: '',
      noticeMessage: "We couldn't automatically confirm these details from your screenshot — we'll verify it manually, which may take a little longer.",
    };
  }

  const normalizedOcrText = extractedText.replace(/\s+/g, ' ').toUpperCase();
  const digitsOnlyOcrText = extractedText.replace(/[^\d]/g, '');

  // 1. Normalize Sender Number
  const cleanUserSender = userSenderNumber.replace(/[^\d]/g, '');
  const senderSuffix = cleanUserSender.length >= 8 ? cleanUserSender.slice(-8) : cleanUserSender;

  const senderMatched =
    digitsOnlyOcrText.includes(cleanUserSender) ||
    digitsOnlyOcrText.includes(senderSuffix) ||
    normalizedOcrText.includes(cleanUserSender);

  // 2. Normalize Transaction ID
  const cleanUserTxn = userTxnId.trim().toUpperCase().replace(/[\s-]/g, '');
  const fuzzyTxnRegex = generateFuzzyRegex(cleanUserTxn);

  const txnMatched =
    normalizedOcrText.includes(cleanUserTxn) ||
    fuzzyTxnRegex.test(normalizedOcrText);

  // Unreadable or empty text -> Route to Manual Review
  if (!extractedText.trim() || extractedText.length < 5) {
    return {
      status: 'manual_review',
      senderMatched: false,
      txnMatched: false,
      extractedText,
      noticeMessage: "We couldn't automatically confirm these details from your screenshot — we'll verify it manually, which may take a little longer.",
    };
  }

  // Both match -> Verified / Matched
  if (senderMatched && txnMatched) {
    return {
      status: 'matched',
      senderMatched: true,
      txnMatched: true,
      extractedText,
    };
  }

  // Only sender matched or only txn matched or neither matched
  if (!senderMatched && txnMatched) {
    return {
      status: 'mismatch',
      senderMatched: false,
      txnMatched: true,
      extractedText,
      errorMessage: "The number you entered doesn't match your screenshot. Please double check and try again.",
      noticeMessage: "We couldn't automatically confirm these details from your screenshot — we'll verify it manually, which may take a little longer.",
    };
  }

  if (senderMatched && !txnMatched) {
    return {
      status: 'mismatch',
      senderMatched: true,
      txnMatched: false,
      extractedText,
      errorMessage: "The transaction ID you entered doesn't match your screenshot. Please double check and try again.",
      noticeMessage: "We couldn't automatically confirm these details from your screenshot — we'll verify it manually, which may take a little longer.",
    };
  }

  // Neither matched in extracted text -> Route to manual review with soft notice
  return {
    status: 'manual_review',
    senderMatched: false,
    txnMatched: false,
    extractedText,
    noticeMessage: "We couldn't automatically confirm these details from your screenshot — we'll verify it manually, which may take a little longer.",
  };
}
