import { format } from 'date-fns';

type TimeToken = {
  formattedTime: string;
  minutes: string;
  seconds: string;
  timeToken: string;
  timestamp: number;
};

type OTPVerificationResult = {
  valid: boolean;
  message: string;
  currentTime: string;
  remainingTime: string;
};
// crete OTP expire time in milliseconds
export function createOtpExpireTime(durationInSeconds = 120): number {
  return Date.now() + durationInSeconds * 1000;
}
// get remaining time in mm:ss format
export function getRemainingOtpTime(expireAt: number): string {
  const diff = expireAt - Date.now();

  if (diff <= 0) return "00:00";

  const minutes = Math.floor(diff / 1000 / 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
}

// More comprehensive OTP time utility functions
const otpTimeUtils = {
  // Get current time in mm:ss format
  getCurrentTime: (): string => {
    return format(new Date(), 'mm:ss');
  },

  // Get current timestamp (seconds since epoch)
  getCurrentTimestamp: (): number => {
    return Math.floor(Date.now() / 1000);
  },

  // Check if OTP is still valid based on creation time and expiry duration
  isOTPValid: (otpCreationTime: string | number | Date, expiryMinutes: number = 5): boolean => {
    const now = new Date();
    const creationTime = new Date(otpCreationTime);
    const expiryTime = new Date(creationTime.getTime() + expiryMinutes * 60000);
    
    return now <= expiryTime;
  },

  // Get remaining time in mm:ss format
  getRemainingTime: (otpCreationTime: string | number | Date, expiryMinutes: number = 5): string => {
    const now = new Date();
    const creationTime = new Date(otpCreationTime);
    const expiryTime = new Date(creationTime.getTime() + expiryMinutes * 60000);
    
    if (now >= expiryTime) {
      return '00:00'; // Expired
    }
    
    const remainingMs = expiryTime.getTime() - now.getTime();
    const minutes = Math.floor(remainingMs / 60000);
    const seconds = Math.floor((remainingMs % 60000) / 1000);
    
    return `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
  },

  // Get time difference in seconds between two timestamps
  getTimeDifferenceInSeconds: (timestamp1: number, timestamp2: number): number => {
    return Math.abs(Math.floor((timestamp1 - timestamp2) / 1000));
  }
};

export function verifyOTP(otp: string, userEnteredOTP: string, otpCreationTime: string | number | Date): OTPVerificationResult {
  const otpExpiryMinutes = 5; // OTP valid for 5 minutes
  
  // Check if OTP is expired
  if (!otpTimeUtils.isOTPValid(otpCreationTime, otpExpiryMinutes)) {
    return {
      valid: false,
      message: 'OTP has expired',
      currentTime: otpTimeUtils.getCurrentTime(),
      remainingTime: '00:00'
    };
  }
  
  // Check if OTP matches
  if (otp !== userEnteredOTP) {
    return {
      valid: false,
      message: 'Invalid OTP',
      currentTime: otpTimeUtils.getCurrentTime(),
      remainingTime: otpTimeUtils.getRemainingTime(otpCreationTime, otpExpiryMinutes)
    };
  }
  
  return {
    valid: true,
    message: 'OTP verified successfully',
    currentTime: otpTimeUtils.getCurrentTime(),
    remainingTime: otpTimeUtils.getRemainingTime(otpCreationTime, otpExpiryMinutes)
  };
}

export function getOTPTimeToken(): TimeToken {
  const now = new Date();
  const minutes = format(now, 'mm');
  const seconds = format(now, 'ss');
  
  // Create a time-based token (useful for time-based OTP)
  const timeToken = `${minutes}${seconds}`;
  
  return {
    formattedTime: `${minutes}:${seconds}`,
    minutes,
    seconds,
    timeToken,
    timestamp: Math.floor(now.getTime() / 1000)
  };
}

