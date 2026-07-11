import { Redirect, Stack } from 'expo-router';

import { useApp } from '@/context/app-context';

export default function AppLayout() {
  const { currentUser } = useApp();
  if (!currentUser) return <Redirect href="/sign-in" />;

  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="(tabs)" />
      <Stack.Screen name="add-funds" options={{ presentation: 'modal' }} />
    </Stack>
  );
}
