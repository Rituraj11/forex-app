import { daysAgoISO, parseISODate } from '@/lib/format';
import type { EarningEntry, ReferralTier, Transaction, User } from '@/data/types';

export const BASE_DAILY_RATE = 0.25;

export const REFERRAL_TIERS: ReferralTier[] = [
  { count: 5, bonus: 0.01 },
  { count: 10, bonus: 0.02 },
  { count: 20, bonus: 0.04 },
];

/** Highest tier bonus unlocked for a given number of active referrals. */
export function tierBonusFor(activeReferrals: number): number {
  let bonus = 0;
  for (const tier of REFERRAL_TIERS) {
    if (activeReferrals >= tier.count) bonus = tier.bonus;
  }
  return bonus;
}

export const DEMO_MEMBER_EMAIL = 'arjun@forexapp.com';
export const DEMO_ADMIN_EMAIL = 'admin@forexapp.com';
export const DEMO_PASSWORD = 'demo1234';

const u = (
  id: string,
  name: string,
  email: string,
  phone: string,
  role: User['role'],
  status: User['status'],
  referralCode: string,
  referredBy: string | null,
  joinedDaysAgo: number,
  deployedDaysAgo: number | null,
  deployed: number,
  walletBalance: number,
  bank: User['bank'] = null,
): User => ({
  id,
  name,
  email,
  phone,
  role,
  status,
  referralCode,
  referredBy,
  joinedAt: daysAgoISO(joinedDaysAgo),
  deployedAt: deployedDaysAgo === null ? null : daysAgoISO(deployedDaysAgo),
  deployed,
  walletBalance,
  bank,
});

export const MOCK_USERS: User[] = [
  u('u-admin', 'Rajat Kapoor', DEMO_ADMIN_EMAIL, '+91 98100 11223', 'super_admin', 'active', 'FX-ROOT1', null, 320, 300, 750000, 52400, {
    holderName: 'Rajat Kapoor',
    bankName: 'HDFC Bank',
    accountNumber: '50100234598821',
    ifsc: 'HDFC0001204',
  }),
  u('u-arjun', 'Arjun Mehta', DEMO_MEMBER_EMAIL, '+91 98331 47765', 'member', 'active', 'FX-ARJ7K', 'u-admin', 34, 18, 220000, 18320),
  u('u-priya', 'Priya Sharma', 'priya.sharma@example.com', '+91 99202 55810', 'member', 'active', 'FX-PRI4M', 'u-admin', 150, 141, 340000, 21050, {
    holderName: 'Priya Sharma',
    bankName: 'ICICI Bank',
    accountNumber: '062301508912',
    ifsc: 'ICIC0000623',
  }),
  // Arjun's referrals
  u('u-rohan', 'Rohan Gupta', 'rohan.gupta@example.com', '+91 98450 33217', 'member', 'active', 'FX-ROH2P', 'u-arjun', 30, 26, 150000, 8200),
  u('u-neha', 'Neha Verma', 'neha.verma@example.com', '+91 97119 84520', 'member', 'active', 'FX-NEH9C', 'u-arjun', 29, 24, 80000, 3100),
  u('u-vikram', 'Vikram Singh', 'vikram.singh@example.com', '+91 98118 20465', 'member', 'active', 'FX-VIK5T', 'u-arjun', 27, 21, 500000, 26800),
  u('u-ananya', 'Ananya Iyer', 'ananya.iyer@example.com', '+91 98860 91143', 'member', 'active', 'FX-ANA3R', 'u-arjun', 25, 20, 120000, 5400),
  u('u-karan', 'Karan Malhotra', 'karan.malhotra@example.com', '+91 98991 37754', 'member', 'active', 'FX-KAR8B', 'u-arjun', 24, 19, 60000, 1800),
  u('u-sneha', 'Sneha Patil', 'sneha.patil@example.com', '+91 98220 66931', 'member', 'active', 'FX-SNE6D', 'u-arjun', 21, 16, 95000, 4700),
  u('u-aditya', 'Aditya Rao', 'aditya.rao@example.com', '+91 96323 18874', 'member', 'active', 'FX-ADI1V', 'u-arjun', 18, 13, 200000, 9900),
  u('u-ishita', 'Ishita Bose', 'ishita.bose@example.com', '+91 98307 45529', 'member', 'active', 'FX-ISH7G', 'u-arjun', 15, 11, 45000, 1250),
  u('u-farhan', 'Farhan Khan', 'farhan.khan@example.com', '+91 99870 23386', 'member', 'active', 'FX-FAR4Q', 'u-arjun', 12, 8, 175000, 6300),
  u('u-meera', 'Meera Nair', 'meera.nair@example.com', '+91 98471 90218', 'member', 'active', 'FX-MEE2S', 'u-arjun', 9, 6, 130000, 3900),
  u('u-dev', 'Dev Joshi', 'dev.joshi@example.com', '+91 97025 61147', 'member', 'pending', 'FX-DEV5N', 'u-arjun', 3, null, 0, 0),
  // Priya's referrals
  u('u-tanvi', 'Tanvi Kulkarni', 'tanvi.kulkarni@example.com', '+91 98901 74463', 'member', 'active', 'FX-TAN8H', 'u-priya', 88, 80, 110000, 4100),
  u('u-nikhil', 'Nikhil Menon', 'nikhil.menon@example.com', '+91 98950 28679', 'member', 'active', 'FX-NIK3W', 'u-priya', 60, 52, 70000, 2600),
];

/** Deterministic PRNG so mock data is stable across renders/reloads. */
function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function seedFrom(str: string): number {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

const MAX_HISTORY_DAYS = 90;

function activeReferralCount(userId: string, users: User[]): number {
  return users.filter((x) => x.referredBy === userId && x.status === 'active').length;
}

/**
 * Generates the full earnings ledger for every mock user: one daily-return
 * entry per day since funds were deployed, plus a weekly referral-bonus lump
 * for users with an unlocked tier.
 */
export function generateEarnings(users: User[]): EarningEntry[] {
  const entries: EarningEntry[] = [];
  for (const user of users) {
    if (!user.deployedAt || user.deployed <= 0) continue;
    const rand = mulberry32(seedFrom(user.id));
    const start = parseISODate(user.deployedAt);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const bonus = tierBonusFor(activeReferralCount(user.id, users));

    const cursor = new Date(today);
    cursor.setDate(cursor.getDate() - (MAX_HISTORY_DAYS - 1));
    if (cursor < start) cursor.setTime(start.getTime());

    let i = 0;
    while (cursor <= today) {
      const iso = `${cursor.getFullYear()}-${`${cursor.getMonth() + 1}`.padStart(2, '0')}-${`${cursor.getDate()}`.padStart(2, '0')}`;
      const jitter = 0.85 + rand() * 0.3;
      const daily = Math.round((user.deployed * BASE_DAILY_RATE * jitter) / 100);
      entries.push({ id: `${user.id}-d-${i}`, userId: user.id, date: iso, amount: daily, type: 'daily_return' });
      if (bonus > 0 && cursor.getDay() === 0) {
        const lump = Math.round((user.deployed * bonus * 7) / 100);
        entries.push({ id: `${user.id}-r-${i}`, userId: user.id, date: iso, amount: lump, type: 'referral_bonus' });
      }
      cursor.setDate(cursor.getDate() + 1);
      i++;
    }
  }
  return entries;
}

export function generateTransactions(users: User[]): Transaction[] {
  const txs: Transaction[] = [];
  for (const user of users) {
    if (!user.deployedAt || user.deployed <= 0) continue;
    const rand = mulberry32(seedFrom(`${user.id}-tx`));
    const deployedDate = parseISODate(user.deployedAt);
    const today = new Date();
    const daysSince = Math.max(0, Math.round((today.getTime() - deployedDate.getTime()) / 86400000));

    if (user.deployed >= 100000 && daysSince > 6) {
      const first = Math.round((user.deployed * (0.55 + rand() * 0.2)) / 1000) * 1000;
      txs.push({
        id: `${user.id}-tx-1`,
        userId: user.id,
        date: user.deployedAt,
        amount: first,
        type: 'deposit',
        status: 'completed',
        note: 'Funds deployed',
      });
      const laterDays = Math.max(1, daysSince - 5);
      const d = new Date(deployedDate);
      d.setDate(d.getDate() + Math.min(5, laterDays));
      txs.push({
        id: `${user.id}-tx-2`,
        userId: user.id,
        date: `${d.getFullYear()}-${`${d.getMonth() + 1}`.padStart(2, '0')}-${`${d.getDate()}`.padStart(2, '0')}`,
        amount: user.deployed - first,
        type: 'deposit',
        status: 'completed',
        note: 'Top-up deposit',
      });
    } else {
      txs.push({
        id: `${user.id}-tx-1`,
        userId: user.id,
        date: user.deployedAt,
        amount: user.deployed,
        type: 'deposit',
        status: 'completed',
        note: 'Funds deployed',
      });
    }
  }
  txs.push({
    id: 'u-vikram-tx-w1',
    userId: 'u-vikram',
    date: daysAgoISO(2),
    amount: 12000,
    type: 'withdrawal',
    status: 'pending',
    note: 'Withdrawal to ICICI ••4410',
  });
  return txs;
}
