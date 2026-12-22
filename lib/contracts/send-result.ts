export type SendResult =
  | { status: 'accepted'; providerId: string } // provider took it
  | { status: 'invalid'; reason: string } // endpoint is dead → cleanup
  | { status: 'retryable'; reason: string } // try again later
  | { status: 'fatal'; reason: string }; // give up, dead-letter


