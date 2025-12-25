# Payment Integration Documentation

## Overview
This document describes the complete payment integration system for PlusMed, including multiple payment providers (PAYME, CLICK, UZCARD/VISA, ZOODPAY, COUPON) and all payment-related functionality.

## Architecture

### Services

#### 1. PaymentProvidersService (`src/services/_authenticated/payments/payment-providers.ts`)
Main service for handling payment provider operations:

**Available Methods:**
- `fillBalance(params)` - Initialize payment transaction with provider
- `getProviderDetails()` - Get list of available payment providers and their configurations
- `cancelPayment(params)` - Cancel pending payment transaction
- `getTransactionStatus(transactionId)` - Check status of a transaction
- `cancelPayForChat(sessionId)` - Cancel payment for chat sessions

**Usage Example:**
```typescript
const paymentService = new PaymentProvidersService();
const fillBalanceMutation = paymentService.useFillBalance();

// Initiate payment
await fillBalanceMutation.mutateAsync({
  providerType: "PAYME",
  amount: 50000,
  callbackUrl: "https://yourapp.com/payment-success",
  errorCallbackUrl: "https://yourapp.com/payment-failed"
});
```

#### 2. PaymentService (`src/services/_authenticated/payments/index.ts`)
Service for payment history and withdrawals:

**Available Methods:**
- `getPayments(params)` - Get payment transaction history
- `sendWithdrawalRequest(amount)` - Request withdrawal of funds

### Components

#### 1. TopUpDialog (`src/components/common/transfer-money-modal/index.tsx`)
Main component for initiating balance top-up.

**Features:**
- Payment method selection (PAYME, CLICK, UZCARD, VISA, ZOODPAY, COUPON)
- Amount input with validation (minimum 50,000 UZS)
- Quick amount buttons
- Automatic redirect to payment provider

**Props:**
```typescript
interface TopUpDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
  className?: string;
}
```

**Usage:**
```tsx
import { TopUpDialog } from "@/components/common/transfer-money-modal";

function MyComponent() {
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <TopUpDialog 
      open={isOpen}
      onOpenChange={setIsOpen}
      onSuccess={() => {
        console.log("Payment initiated");
      }}
    />
  );
}
```

#### 2. PaymentCallbackPage (`src/pages/dashboard/payment-callback/index.tsx`)
Handles user return from payment provider.

**Features:**
- Status display (success, failed, pending, cancelled)
- Transaction details
- Auto-refresh for pending transactions (polls every 5 seconds)
- Navigation to payment history or retry

**URL Parameters:**
- `status` - Payment status
- `transactionId` - Transaction identifier

**Route:** `/dashboard/payment-callback`

#### 3. CancelPaymentDialog (`src/components/common/cancel-payment-dialog.tsx`)
Component for cancelling pending payments.

**Usage:**
```tsx
import { CancelPaymentButton } from "@/components/common/cancel-payment-dialog";

<CancelPaymentButton 
  transactionId="12345"
  onSuccess={() => refetchPayments()}
/>
```

#### 4. PaymentProvidersInfo (`src/components/common/payment-providers-info.tsx`)
Displays available payment providers with their status and limits.

**Usage:**
```tsx
import { PaymentProvidersInfo } from "@/components/common/payment-providers-info";

<PaymentProvidersInfo />
```

### Payment Flow

#### Standard Top-Up Flow

1. **User initiates top-up**
   - Opens TopUpDialog from credit cards page or profile
   - Selects payment method (PAYME, CLICK, etc.)
   - Enters amount (minimum 50,000 UZS)

2. **Payment initiation**
   - Frontend calls `/payme/fillBalance` API
   - Backend returns redirect URL
   - User is redirected to payment provider

3. **Payment processing**
   - User completes payment on provider's site
   - Provider processes transaction

4. **Return to application**
   - User redirected to `/dashboard/payment-callback?status=...&transactionId=...`
   - Status displayed with transaction details
   - For pending transactions, auto-polls for status updates

5. **Completion**
   - User can view transaction in payment history
   - Balance updated automatically

#### Withdrawal Flow

1. **User requests withdrawal**
   - From payment history page
   - Enters withdrawal amount
   - Confirms request

2. **Processing**
   - Request sent to `/doctor/createDoctorWithdrawRequest`
   - Admin reviews and processes
   - Status visible in payment history

### API Endpoints

#### Payment Provider APIs

**Fill Balance**
```
POST /payme/fillBalance
Body: {
  providerType: "PAYME" | "CLICK" | "UZCARD" | "VISA" | "ZOODPAY" | "COUPON",
  amount: number,
  callbackUrl: string,
  errorCallbackUrl: string
}
Response: {
  url: string,
  transactionId: string
}
```

**Get Provider Details**
```
GET /common/getProviderDetails
Response: {
  providers: [{
    name: string,
    logo: string,
    minAmount: number,
    maxAmount: number,
    isActive: boolean,
    supportedCurrencies: string[]
  }]
}
```

**Cancel Payment**
```
POST /accountant/cancelPayment
Body: {
  transactionId: string
}
```

**Get Transaction Status**
```
GET /common/getBalanceAndTransactions/{transactionId}
Response: {
  transactionId: string,
  status: "pending" | "success" | "failed" | "cancelled",
  amount: number,
  providerType: string,
  createdAt: string,
  updatedAt: string
}
```

**Cancel Chat Payment**
```
POST /payment/cancelPayForChat
Body: {
  sessionId: string
}
```

#### Payment History APIs

**Get Payment History**
```
GET /common/getBalanceAndTransactions
Params: {
  page: string,
  offset: string,
  type?: string,
  status?: string,
  dateRange?: string
}
```

**Withdrawal Request**
```
GET /doctor/createDoctorWithdrawRequest?amount={amount}
```

### Credit Card Management

The system also includes complete credit card management:

**Available Operations:**
- Add card (`/plasticCard/addCard`)
- Verify card with SMS code (`/plasticCard/verifyCard`)
- Get verification code (`/plasticCard/getCardVerificationCode`)
- Edit card (`/plasticCard/editCard`)
- Remove card (`/plasticCard/removeCard`)
- List cards (`/plasticCard/list`)

**See:** `src/services/credit-cards/index.ts`

### Payment Methods

Currently supported payment providers:

1. **PAYME** - Digital wallet
2. **CLICK** - Uzbekistan's popular payment system
3. **UZCARD** - Local card payment
4. **VISA** - International cards (Visa/Mastercard)
5. **ZOODPAY** - Buy now, pay later service
6. **COUPON** - Promotional/discount coupons

### Validation Rules

- **Minimum Amount:** 50,000 UZS (as per documentation)
- **Payment Method:** Must be selected before submission
- **Card Verification:** Cards must be verified with SMS code before use

### Localization

All payment-related text supports i18n. Key namespaces:

- `payment.*` - Payment general text
- `payment.errors.*` - Error messages
- `payment.status.*` - Status messages
- `payment.providers.*` - Provider information
- `creditCards.*` - Card management
- `dashboard.paymentHistory.*` - Payment history

### Security Considerations

1. **Callback URLs:** Always use HTTPS in production
2. **Transaction Validation:** Backend validates all transactions
3. **Card Data:** Never store full card numbers (always masked)
4. **SMS Verification:** Required for card operations
5. **Amount Limits:** Enforced by backend

### Integration Checklist

✅ Payment providers service created
✅ TopUpDialog with provider selection
✅ Payment callback page with status handling
✅ Cancel payment functionality
✅ Payment history display
✅ Withdrawal request system
✅ Credit card management (add, verify, edit, remove)
✅ Transaction status polling
✅ Provider details display
✅ Amount validation (min 50,000 UZS)
✅ Route configuration
✅ Error handling and user feedback

### Testing

**Test Flow:**
1. Navigate to `/dashboard/credit-cards`
2. Click "Top Up" on any card
3. Select payment method
4. Enter amount (try < 50,000 for validation)
5. Submit and verify redirect
6. Test callback with different statuses
7. View transaction in payment history

### Future Enhancements

- [ ] Add coupon code validation
- [ ] Implement recurring payments
- [ ] Add payment scheduling
- [ ] Enhanced transaction filtering
- [ ] Export payment history
- [ ] Multi-currency support
- [ ] Payment analytics dashboard

## Support

For issues or questions about the payment integration:
- Check API documentation
- Review error logs in browser console
- Verify API endpoints are responding
- Ensure all environment variables are set
