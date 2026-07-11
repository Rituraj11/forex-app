export type Role = 'member' | 'super_admin';

export type UserStatus = 'active' | 'pending';

export interface BankAccount {
  holderName: string;
  bankName: string;
  accountNumber: string;
  ifsc: string;
}

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: Role;
  status: UserStatus;
  referralCode: string;
  /** id of the user whose code was used at sign-up (null only for the root account) */
  referredBy: string | null;
  joinedAt: string;
  /** date funds were first deployed; null when nothing is deployed yet */
  deployedAt: string | null;
  deployed: number;
  walletBalance: number;
  bank: BankAccount | null;
}

export type EarningType = 'daily_return' | 'referral_bonus';

export interface EarningEntry {
  id: string;
  userId: string;
  date: string;
  amount: number;
  type: EarningType;
}

export type TransactionType = 'deposit' | 'withdrawal';

export interface Transaction {
  id: string;
  userId: string;
  date: string;
  amount: number;
  type: TransactionType;
  status: 'completed' | 'pending';
  note: string;
}

export interface ReferralTier {
  count: number;
  /** absolute bonus (percentage points) added to the base daily rate */
  bonus: number;
}
