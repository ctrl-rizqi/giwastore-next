"use client";

import { MantineProvider } from "@mantine/core";
import { SessionProvider } from "next-auth/react";

type AppProvidersProps = {
  children: React.ReactNode;
};

export function AppProviders({ children }: AppProvidersProps) {
  return (
    <SessionProvider>
      <MantineProvider defaultColorScheme="light">{children}</MantineProvider>
    </SessionProvider>
  );
}
