import AsyncStorage from '@react-native-async-storage/async-storage';
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

import {
  BASE_DAILY_RATE,
  MOCK_USERS,
  generateEarnings,
  generateTransactions,
  tierBonusFor,
} from '@/data/mock';
import type { BankAccount, EarningEntry, Role, Transaction, User } from '@/data/types';
import { todayISO } from '@/lib/format';

const SESSION_KEY = 'forexapp.session-user-id';

export interface UserAggregates {
  totalEarnings: number;
  todayEarnings: number;
  monthEarnings: number;
  avgDaily: number;
  portfolio: number;
  activeReferrals: number;
  totalReferrals: number;
  bonusRate: number;
  dailyRate: number;
  referralEarnings: number;
}

interface SignUpInput {
  name: string;
  email: string;
  phone: string;
  password: string;
  referralCode: string;
}

type AuthResult = { ok: true } | { ok: false; error: string };

interface AppContextValue {
  ready: boolean;
  users: User[];
  currentUser: User | null;
  isSuperAdmin: boolean;
  signIn: (email: string, password: string) => AuthResult;
  signUp: (input: SignUpInput) => AuthResult;
  signOut: () => void;
  updateRole: (userId: string, role: Role) => void;
  updateProfile: (patch: Partial<Pick<User, 'name' | 'phone'>>) => void;
  setBankAccount: (bank: BankAccount) => void;
  addFunds: (amount: number) => void;
  earningsFor: (userId: string) => EarningEntry[];
  transactionsFor: (userId: string) => Transaction[];
  aggregatesFor: (userId: string) => UserAggregates;
  referralsOf: (userId: string) => User[];
  userByReferralCode: (code: string) => User | undefined;
  userById: (id: string) => User | undefined;
}

const AppContext = createContext<AppContextValue | null>(null);

export function AppProvider({ children }: { children: ReactNode }) {
  const [users, setUsers] = useState<User[]>(MOCK_USERS);
  const [earnings] = useState<EarningEntry[]>(() => generateEarnings(MOCK_USERS));
  const [transactions, setTransactions] = useState<Transaction[]>(() =>
    generateTransactions(MOCK_USERS),
  );
  const [sessionUserId, setSessionUserId] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    AsyncStorage.getItem(SESSION_KEY)
      .then((stored) => {
        if (stored && MOCK_USERS.some((u) => u.id === stored)) {
          setSessionUserId(stored);
        }
      })
      .finally(() => setReady(true));
  }, []);

  const persistSession = (id: string | null) => {
    setSessionUserId(id);
    if (id) AsyncStorage.setItem(SESSION_KEY, id).catch(() => {});
    else AsyncStorage.removeItem(SESSION_KEY).catch(() => {});
  };

  const currentUser = useMemo(
    () => users.find((u) => u.id === sessionUserId) ?? null,
    [users, sessionUserId],
  );

  const signIn = useCallback(
    (email: string, password: string): AuthResult => {
      const user = users.find((u) => u.email.toLowerCase() === email.trim().toLowerCase());
      if (!user) return { ok: false, error: 'No account found with this email.' };
      if (password.length < 6) return { ok: false, error: 'Password must be at least 6 characters.' };
      persistSession(user.id);
      return { ok: true };
    },
    [users],
  );

  const signUp = useCallback(
    (input: SignUpInput): AuthResult => {
      const code = input.referralCode.trim().toUpperCase();
      const referrer = users.find((u) => u.referralCode.toUpperCase() === code);
      if (!referrer) return { ok: false, error: 'Invalid referral code. Ask your referrer for their code.' };
      if (!input.name.trim()) return { ok: false, error: 'Please enter your full name.' };
      if (!/^\S+@\S+\.\S+$/.test(input.email.trim())) {
        return { ok: false, error: 'Please enter a valid email address.' };
      }
      if (users.some((u) => u.email.toLowerCase() === input.email.trim().toLowerCase())) {
        return { ok: false, error: 'An account with this email already exists.' };
      }
      if (input.password.length < 6) {
        return { ok: false, error: 'Password must be at least 6 characters.' };
      }
      const id = `u-${Date.now()}`;
      const namePart = input.name.replace(/[^a-zA-Z]/g, '').slice(0, 3).toUpperCase() || 'USR';
      const suffix = Math.random().toString(36).slice(2, 4).toUpperCase();
      const newUser: User = {
        id,
        name: input.name.trim(),
        email: input.email.trim(),
        phone: input.phone.trim(),
        role: 'member',
        status: 'active',
        referralCode: `FX-${namePart}${suffix}`,
        referredBy: referrer.id,
        joinedAt: todayISO(),
        deployedAt: null,
        deployed: 0,
        walletBalance: 0,
        bank: null,
      };
      setUsers((prev) => [...prev, newUser]);
      persistSession(id);
      return { ok: true };
    },
    [users],
  );

  const signOut = useCallback(() => persistSession(null), []);

  const updateRole = useCallback((userId: string, role: Role) => {
    setUsers((prev) => prev.map((u) => (u.id === userId ? { ...u, role } : u)));
  }, []);

  const updateProfile = useCallback(
    (patch: Partial<Pick<User, 'name' | 'phone'>>) => {
      if (!sessionUserId) return;
      setUsers((prev) => prev.map((u) => (u.id === sessionUserId ? { ...u, ...patch } : u)));
    },
    [sessionUserId],
  );

  const setBankAccount = useCallback(
    (bank: BankAccount) => {
      if (!sessionUserId) return;
      setUsers((prev) => prev.map((u) => (u.id === sessionUserId ? { ...u, bank } : u)));
    },
    [sessionUserId],
  );

  const addFunds = useCallback(
    (amount: number) => {
      if (!sessionUserId || amount <= 0) return;
      const date = todayISO();
      setUsers((prev) =>
        prev.map((u) =>
          u.id === sessionUserId
            ? { ...u, deployed: u.deployed + amount, deployedAt: u.deployedAt ?? date }
            : u,
        ),
      );
      setTransactions((prev) => [
        ...prev,
        {
          id: `tx-${Date.now()}`,
          userId: sessionUserId,
          date,
          amount,
          type: 'deposit',
          status: 'completed',
          note: 'Funds deployed',
        },
      ]);
    },
    [sessionUserId],
  );

  const earningsFor = useCallback(
    (userId: string) =>
      earnings
        .filter((e) => e.userId === userId)
        .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)),
    [earnings],
  );

  const transactionsFor = useCallback(
    (userId: string) =>
      transactions
        .filter((t) => t.userId === userId)
        .sort((a, b) => (a.date < b.date ? 1 : a.date > b.date ? -1 : 0)),
    [transactions],
  );

  const referralsOf = useCallback(
    (userId: string) => users.filter((u) => u.referredBy === userId),
    [users],
  );

  const aggregatesFor = useCallback(
    (userId: string): UserAggregates => {
      const user = users.find((u) => u.id === userId);
      const list = earnings.filter((e) => e.userId === userId);
      const today = todayISO();
      const monthPrefix = today.slice(0, 7);
      let total = 0;
      let todaySum = 0;
      let monthSum = 0;
      let referralSum = 0;
      const days = new Set<string>();
      for (const e of list) {
        total += e.amount;
        days.add(e.date);
        if (e.date === today) todaySum += e.amount;
        if (e.date.startsWith(monthPrefix)) monthSum += e.amount;
        if (e.type === 'referral_bonus') referralSum += e.amount;
      }
      const referred = users.filter((u) => u.referredBy === userId);
      const active = referred.filter((u) => u.status === 'active').length;
      const bonus = tierBonusFor(active);
      const deployed = user?.deployed ?? 0;
      const wallet = user?.walletBalance ?? 0;
      return {
        totalEarnings: total,
        todayEarnings: todaySum,
        monthEarnings: monthSum,
        avgDaily: days.size > 0 ? Math.round(total / days.size) : 0,
        portfolio: deployed + wallet + total,
        activeReferrals: active,
        totalReferrals: referred.length,
        bonusRate: bonus,
        dailyRate: BASE_DAILY_RATE + bonus,
        referralEarnings: referralSum,
      };
    },
    [users, earnings],
  );

  const userByReferralCode = useCallback(
    (code: string) =>
      users.find((u) => u.referralCode.toUpperCase() === code.trim().toUpperCase()),
    [users],
  );

  const userById = useCallback((id: string) => users.find((u) => u.id === id), [users]);

  const value = useMemo<AppContextValue>(
    () => ({
      ready,
      users,
      currentUser,
      isSuperAdmin: currentUser?.role === 'super_admin',
      signIn,
      signUp,
      signOut,
      updateRole,
      updateProfile,
      setBankAccount,
      addFunds,
      earningsFor,
      transactionsFor,
      aggregatesFor,
      referralsOf,
      userByReferralCode,
      userById,
    }),
    [
      ready,
      users,
      currentUser,
      signIn,
      signUp,
      signOut,
      updateRole,
      updateProfile,
      setBankAccount,
      addFunds,
      earningsFor,
      transactionsFor,
      aggregatesFor,
      referralsOf,
      userByReferralCode,
      userById,
    ],
  );

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp(): AppContextValue {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
