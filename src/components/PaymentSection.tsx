import React, { useState, useEffect, useRef } from 'react';
import {
  ChevronDown,
  Copy,
  Check,
  Upload,
  Lock,
  ArrowRight,
  Clock,
  CheckCircle,
  AlertCircle,
  Loader2,
  FileSearch,
} from 'lucide-react';
import { Language, translations } from '../utils/translations';
import { motion } from 'motion/react';
import { verifyWithGemini, GeminiVerificationResult } from '../utils/geminiVerification';
import { compressScreenshot } from '../utils/imageCompressor';

interface PaymentSectionProps {
  language: Language;
  onPaymentSuccess: () => void;
}

export const PaymentSection: React.FC<PaymentSectionProps> = ({
  language,
  onPaymentSuccess,
}) => {
  const t = translations[language];

  // Official payment number
  const OFFICIAL_PAYMENT_NUMBER_DISPLAY = '01920-199280';
  const OFFICIAL_PAYMENT_NUMBER_RAW = '01920199280';

  // Accordion state
  const [selectedMethod, setSelectedMethod] = useState<'bkash' | 'nagad' | null>('bkash');
  
  // Copy state
  const [copiedMethod, setCopiedMethod] = useState<'bkash' | 'nagad' | null>(null);

  // Form fields
  const [senderNumber, setSenderNumber] = useState<string>('');
  const [transactionId, setTransactionId] = useState<string>('');
  
  // Screenshot upload
  const [screenshotFile, setScreenshotFile] = useState<File | null>(null);
  const [screenshotPreview, setScreenshotPreview] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Errors & OCR state
  const [errors, setErrors] = useState<{
    method?: boolean;
    sender?: boolean;
    txn?: boolean;
    file?: boolean;
  }>({});

  const [ocrErrorMsg, setOcrErrorMsg] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [extractionResult, setExtractionResult] = useState<GeminiVerificationResult | null>(null);

  // Status view: 'form' | 'pending' | 'verified'
  const [status, setStatus] = useState<'form' | 'pending' | 'verified'>('form');

  const handleCopy = (e: React.MouseEvent, num: string, method: 'bkash' | 'nagad') => {
    e.stopPropagation();
    navigator.clipboard.writeText(num).then(() => {
      setCopiedMethod(method);
      setTimeout(() => setCopiedMethod(null), 1800);
    });
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setScreenshotFile(file);
    setErrors((prev) => ({ ...prev, file: false }));
    setOcrErrorMsg(null);

    try {
      // Compress client-side to max 1280px and JPEG quality 0.8 to optimize OCR speed and bandwidth
      const { dataUrl } = await compressScreenshot(file, 1280, 0.8);
      setScreenshotPreview(dataUrl);
    } catch (err) {
      console.warn('Screenshot compression fallback to direct FileReader:', err);
      const reader = new FileReader();
      reader.onload = (ev) => {
        setScreenshotPreview(ev.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setOcrErrorMsg(null);

    const cleanSender = senderNumber.replace(/\s/g, '');
    const cleanTxn = transactionId.trim();

    const methodOk = !!selectedMethod;
    const senderOk = /^01[3-9]\d{8}$/.test(cleanSender);
    const txnOk = cleanTxn.length > 0;
    const fileOk = !!screenshotFile;

    const newErrors = {
      method: !methodOk,
      sender: !senderOk,
      txn: !txnOk,
      file: !fileOk,
    };

    setErrors(newErrors);

    if (methodOk && senderOk && txnOk && fileOk && screenshotPreview) {
      setIsAnalyzing(true);

      try {
        const result = await verifyWithGemini(
          screenshotPreview,
          cleanSender,
          cleanTxn,
          selectedMethod || 'bkash',
          screenshotFile?.type || 'image/png'
        );

        console.log('[Gemini Screenshot Verification Output]:', result);
        setExtractionResult(result);

        if (result.isVerified) {
          // PROCEED TO PENDING VERIFICATION ONLY WHEN MATCHED
          setStatus('pending');
          setTimeout(() => {
            setStatus('verified');
          }, 2200);
        } else {
          // STAY ON FORM — DO NOT SUBMIT OR ADVANCE
          setStatus('form');
          setOcrErrorMsg(
            result.errorMessage ||
            "We couldn't match your screenshot to the details you entered. Check your sender number, transaction ID, and screenshot, then try again."
          );
        }
      } catch (err) {
        console.error('Gemini Verification error:', err);
        setStatus('form');
        setOcrErrorMsg(
          "We couldn't match your screenshot to the details you entered. Check your sender number, transaction ID, and screenshot, then try again."
        );
      } finally {
        setIsAnalyzing(false);
      }
    }
  };

  return (
    <div className="w-full py-8 bg-[#FAF8F3] text-[#0F172A]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-center">
        <div className="max-w-[600px] w-full font-sans">
        {/* VIEW 1: PAYMENT FORM CARD */}
        {status === 'form' && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white border border-slate-200 rounded-[20px] p-6 sm:p-9 shadow-xs space-y-6"
          >
            {/* Header */}
            <div>
              <div className="flex items-center gap-3 mb-5">
                <div className="w-6 h-6 rounded-full bg-[#1E3A2F] text-white text-xs font-semibold flex items-center justify-center shrink-0">
                  03
                </div>
                <h2 className="font-serif-brand font-semibold text-xl sm:text-[21px] tracking-tight text-[#0F172A] flex-1">
                  Payment information
                </h2>
                <span className="text-xs text-slate-500">All fields required</span>
              </div>
              <div className="h-px bg-slate-200 mb-6" />
            </div>

            {/* Payment Method Accordion */}
            <div>
              <span className="block text-[11.5px] font-semibold tracking-wider uppercase text-slate-500 mb-2.5">
                Payment method
              </span>

              <div className="space-y-2.5">
                {/* bKash Option */}
                <div
                  className={`border-1.5 rounded-[14px] overflow-hidden transition-colors ${
                    selectedMethod === 'bkash'
                      ? 'border-[#F3B9D2] bg-[#FCEEF4]/40'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedMethod((prev) => (prev === 'bkash' ? null : 'bkash'))
                    }
                    className="w-full flex items-center gap-3 p-4 sm:px-4.5 text-left cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`w-[19px] h-[19px] rounded-full border-1.5 flex items-center justify-center transition-colors ${
                        selectedMethod === 'bkash'
                          ? 'border-[#E2136E]'
                          : 'border-slate-300'
                      }`}
                    >
                      {selectedMethod === 'bkash' && (
                        <span className="w-2.5 h-2.5 rounded-full bg-[#E2136E]" />
                      )}
                    </span>
                    <span className="font-semibold text-base text-[#E2136E] flex-1">
                      bKash
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        selectedMethod === 'bkash' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {selectedMethod === 'bkash' && (
                    <div className="bg-[#FCEEF4] px-4 sm:px-4.5 pb-5 pt-1 rounded-b-[12px] space-y-3">
                      <div className="flex justify-between items-center pt-2">
                        <span className="text-xs text-slate-600">Amount to send</span>
                        <span className="font-serif-brand font-semibold text-lg text-[#0F172A]">
                          ৳99
                        </span>
                      </div>

                      <div>
                        <span className="text-[11.5px] font-semibold tracking-wider uppercase text-slate-600 block mb-1.5">
                          Send money to
                        </span>
                        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-[11px] p-2.5 pl-3.5">
                          <span className="font-mono text-base tracking-wide flex-1 text-[#0F172A]">
                            {OFFICIAL_PAYMENT_NUMBER_DISPLAY}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => handleCopy(e, OFFICIAL_PAYMENT_NUMBER_RAW, 'bkash')}
                            className={`flex items-center gap-1.5 font-semibold text-xs border rounded-lg px-3 py-1.5 cursor-pointer transition-colors ${
                              copiedMethod === 'bkash'
                                ? 'text-[#1E3A2F] border-[#1E3A2F] bg-emerald-50'
                                : 'border-slate-300 bg-white text-[#0F172A] hover:bg-slate-50'
                            }`}
                          >
                            {copiedMethod === 'bkash' ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#1E3A2F]" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-slate-500" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed pt-1">
                        Send the exact amount using bKash, then enter your transaction details below.
                      </p>
                    </div>
                  )}
                </div>

                {/* Nagad Option */}
                <div
                  className={`border-1.5 rounded-[14px] overflow-hidden transition-colors ${
                    selectedMethod === 'nagad'
                      ? 'border-[#F6C79B] bg-[#FDF0E6]/40'
                      : 'border-slate-200 hover:border-slate-300'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedMethod((prev) => (prev === 'nagad' ? null : 'nagad'))
                    }
                    className="w-full flex items-center gap-3 p-4 sm:px-4.5 text-left cursor-pointer focus:outline-none"
                  >
                    <span
                      className={`w-[19px] h-[19px] rounded-full border-1.5 flex items-center justify-center transition-colors ${
                        selectedMethod === 'nagad'
                          ? 'border-[#EE7623]'
                          : 'border-slate-300'
                      }`}
                    >
                      {selectedMethod === 'nagad' && (
                        <span className="w-2.5 h-2.5 rounded-full bg-[#EE7623]" />
                      )}
                    </span>
                    <span className="font-semibold text-base text-[#EE7623] flex-1">
                      Nagad
                    </span>
                    <ChevronDown
                      className={`w-4 h-4 text-slate-400 transition-transform duration-200 ${
                        selectedMethod === 'nagad' ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {selectedMethod === 'nagad' && (
                    <div className="bg-[#FDF0E6] px-4 sm:px-4.5 pb-5 pt-1 rounded-b-[12px] space-y-3">
                      <div className="flex justify-between items-center pt-2">
                        <span className="text-xs text-slate-600">Amount to send</span>
                        <span className="font-serif-brand font-semibold text-lg text-[#0F172A]">
                          ৳99
                        </span>
                      </div>

                      <div>
                        <span className="text-[11.5px] font-semibold tracking-wider uppercase text-slate-600 block mb-1.5">
                          Send money to
                        </span>
                        <div className="flex items-center gap-2 bg-white border border-slate-200 rounded-[11px] p-2.5 pl-3.5">
                          <span className="font-mono text-base tracking-wide flex-1 text-[#0F172A]">
                            {OFFICIAL_PAYMENT_NUMBER_DISPLAY}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => handleCopy(e, OFFICIAL_PAYMENT_NUMBER_RAW, 'nagad')}
                            className={`flex items-center gap-1.5 font-semibold text-xs border rounded-lg px-3 py-1.5 cursor-pointer transition-colors ${
                              copiedMethod === 'nagad'
                                ? 'text-[#1E3A2F] border-[#1E3A2F] bg-emerald-50'
                                : 'border-slate-300 bg-white text-[#0F172A] hover:bg-slate-50'
                            }`}
                          >
                            {copiedMethod === 'nagad' ? (
                              <>
                                <Check className="w-3.5 h-3.5 text-[#1E3A2F]" />
                                <span>Copied</span>
                              </>
                            ) : (
                              <>
                                <Copy className="w-3.5 h-3.5 text-slate-500" />
                                <span>Copy</span>
                              </>
                            )}
                          </button>
                        </div>
                      </div>

                      <p className="text-xs text-slate-600 leading-relaxed pt-1">
                        Send the exact amount using Nagad, then enter your transaction details below.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              {errors.method && (
                <div className="text-xs text-rose-600 mt-2 font-medium">
                  Please choose a payment method.
                </div>
              )}
            </div>

            {/* Inputs Grid 1 */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              <div className="space-y-1.5">
                <label className="block text-[11.5px] font-semibold tracking-wider uppercase text-slate-500">
                  Sender number <span className="text-[#E2136E]">*</span>
                </label>
                <input
                  type="text"
                  value={senderNumber}
                  onChange={(e) => {
                    setSenderNumber(e.target.value);
                    setErrors((prev) => ({ ...prev, sender: false }));
                  }}
                  placeholder="01XXXXXXXXX"
                  className={`w-full font-mono text-sm text-[#0F172A] bg-slate-50 border rounded-xl p-3 focus:outline-none focus:border-[#1E3A2F] transition-colors placeholder:text-slate-400 placeholder:uppercase ${
                    errors.sender ? 'border-rose-300 bg-rose-50' : 'border-slate-200'
                  }`}
                />
                {errors.sender && (
                  <div className="text-xs text-rose-600 font-medium pt-0.5">
                    Please enter a valid Bangladeshi mobile number.
                  </div>
                )}
              </div>

              <div className="space-y-1.5">
                <label className="block text-[11.5px] font-semibold tracking-wider uppercase text-slate-500">
                  Transaction ID <span className="text-[#E2136E]">*</span>
                </label>
                <input
                  type="text"
                  value={transactionId}
                  onChange={(e) => {
                    setTransactionId(e.target.value);
                    setErrors((prev) => ({ ...prev, txn: false }));
                  }}
                  placeholder="ENTER YOUR TRANSACTION ID"
                  className={`w-full font-mono text-sm text-[#0F172A] bg-slate-50 border rounded-xl p-3 focus:outline-none focus:border-[#1E3A2F] transition-colors placeholder:text-slate-400 placeholder:uppercase ${
                    errors.txn ? 'border-rose-300 bg-rose-50' : 'border-slate-200'
                  }`}
                />
                {errors.txn && (
                  <div className="text-xs text-rose-600 font-medium pt-0.5">
                    Please enter the transaction ID from your payment confirmation.
                  </div>
                )}
              </div>
            </div>

            {/* Screenshot Upload Field */}
            <div className="space-y-1.5">
              <label className="block text-[11.5px] font-semibold tracking-wider uppercase text-slate-500">
                Payment screenshot <span className="text-[#E2136E]">*</span>
              </label>

              <div
                onClick={() => fileInputRef.current?.click()}
                className={`border-1.5 border-dashed rounded-[14px] p-6 text-center cursor-pointer transition-colors ${
                  errors.file
                    ? 'border-rose-300 bg-rose-50'
                    : 'border-slate-300 hover:border-[#1E3A2F] bg-white'
                }`}
              >
                <input
                  type="file"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  accept="image/png,image/jpeg,image/webp"
                  className="hidden"
                />

                {!screenshotPreview ? (
                  <div className="space-y-2">
                    <div className="w-9 h-9 rounded-full bg-slate-100 flex items-center justify-center mx-auto text-slate-500">
                      <Upload className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="font-semibold text-sm text-[#0F172A]">
                        Upload payment screenshot
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        PNG, JPG or WEBP · Max 5MB
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex items-center gap-3 text-left">
                    <img
                      src={screenshotPreview}
                      alt="Payment Screenshot Preview"
                      className="w-13 h-13 object-cover rounded-lg border border-slate-200"
                    />
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-semibold text-[#0F172A] truncate">
                        {screenshotFile?.name}
                      </div>
                      <div className="text-xs font-semibold text-[#1E3A2F] underline mt-0.5">
                        Change screenshot
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {errors.file && (
                <div className="text-xs text-rose-600 font-medium pt-0.5">
                  Please upload your payment screenshot.
                </div>
              )}
            </div>

            {/* OCR Error Alert Banner */}
            {ocrErrorMsg && (
              <div className="bg-rose-50 border border-rose-200 rounded-[14px] p-4 text-left space-y-2">
                <div className="flex items-start gap-2.5">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="text-xs font-semibold text-rose-700">
                      {ocrErrorMsg}
                    </p>
                    {extractionResult && (
                      <div className="text-[11px] font-mono text-slate-700 bg-white/80 p-2 rounded-md space-y-0.5 border border-rose-200 mt-1">
                        <div>Screenshot Type: {extractionResult.is_payment_screenshot ? 'Payment Confirmation' : 'Unrelated Image'}</div>
                        <div>Extracted Phone: {extractionResult.phone_number || 'Not found'}</div>
                        <div>Extracted TrxID: {extractionResult.transaction_id || 'Not found'}</div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {/* Security Notice */}
            <div className="flex items-start gap-3 bg-slate-50 rounded-[12px] p-3.5 border border-slate-200/80">
              <Lock className="w-4 h-4 text-[#1E3A2F] shrink-0 mt-0.5" />
              <div className="space-y-0.5">
                <div className="text-xs font-semibold text-[#0F172A]">
                  Secure payment verification
                </div>
                <div className="text-xs text-slate-500 leading-relaxed">
                  We verify your transaction details against your screenshot before unlocking your report.
                </div>
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="button"
                disabled={isAnalyzing}
                onClick={handleVerify}
                className={`w-full bg-[#1E3A2F] hover:bg-[#142720] text-white rounded-2xl py-4 px-4 font-semibold text-sm tracking-wider uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs ${
                  isAnalyzing ? 'opacity-80 cursor-wait' : ''
                }`}
              >
                {isAnalyzing ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    <span>Analyzing screenshot with Gemini...</span>
                  </>
                ) : (
                  <>
                    <span>Verify payment</span>
                    <ArrowRight className="w-4 h-4" />
                  </>
                )}
              </button>
            </div>
          </motion.div>
        )}

        {/* VIEW 2: PENDING VERIFICATION CARD */}
        {status === 'pending' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border border-slate-200 rounded-[20px] p-8 text-center space-y-6 shadow-xs"
          >
            <div className="w-14 h-14 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto border border-amber-200">
              <Clock className="w-7 h-7 animate-spin" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif-brand font-semibold text-xl text-[#0F172A]">
                Payment submitted
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-md mx-auto">
                Your payment details match your uploaded screenshot and are being verified.
              </p>
            </div>

            <div className="space-y-2 max-w-sm mx-auto">
              <div className="flex justify-between items-center bg-slate-50 rounded-[11px] p-3 text-xs border border-slate-200">
                <span className="text-slate-500">Transaction ID</span>
                <span className="font-mono font-medium text-[#0F172A]">
                  {transactionId}
                </span>
              </div>

              <div className="flex justify-between items-center bg-slate-50 rounded-[11px] p-3 text-xs border border-slate-200">
                <span className="text-slate-500">Status</span>
                <span className="px-2.5 py-0.5 rounded-full text-[11.5px] font-semibold bg-emerald-50 text-[#1E3A2F] border border-emerald-200">
                  Instant Match Verified
                </span>
              </div>
            </div>
          </motion.div>
        )}

        {/* VIEW 4: VERIFIED CARD */}
        {status === 'verified' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border border-slate-200 rounded-[20px] p-8 text-center space-y-6 shadow-xs"
          >
            <div className="w-14 h-14 rounded-full bg-emerald-50 text-[#1E3A2F] flex items-center justify-center mx-auto border border-emerald-200">
              <CheckCircle className="w-7 h-7" />
            </div>

            <div className="space-y-2">
              <h3 className="font-serif-brand font-semibold text-xl text-[#0F172A]">
                Payment verified
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 leading-relaxed max-w-md mx-auto">
                Your personalized report is now unlocked and ready.
              </p>
            </div>

            <div className="max-w-sm mx-auto pt-2">
              <button
                type="button"
                onClick={onPaymentSuccess}
                className="w-full bg-[#1E3A2F] hover:bg-[#142720] text-white rounded-2xl py-4 px-4 font-semibold text-sm tracking-wider uppercase flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-xs"
              >
                <span>View my report</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  </div>
);
};
