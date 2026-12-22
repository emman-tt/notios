export interface ProviderResult {
  status: 'accepted' | 'invalid' | 'retryable' | 'fatal';
  providerId?: string;   // vendor's message ID (Resend id, Twilio sid)
  reason?: string;       // human-readable, for logs
  errorCode?: string;    // vendor's raw error code, for classification/debug
}