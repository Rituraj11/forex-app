import { Redirect, Stack } from 'expo-router';

import { useApp } from '@/context/app-context';

export default function AuthLayout() {
  const { currentUser } = useApp();
  if (currentUser) return <Redirect href="/" />;
  return <Stack screenOptions={{ headerShown: false }} />;
}
