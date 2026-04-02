"use client";

import * as React from "react";
import { ThemeProvider as NextThemesProvider } from "next-themes";
import { type ThemeProviderProps } from "next-themes/dist/types";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { useState } from "react";
import { LanguageProvider } from "@/src/contexts/LanguageContext";
import { PluginProvider } from "@/src/contexts/PluginContext";

export function ThemeProvider({ children, ...props }: ThemeProviderProps) {
  const [queryClient] = useState(() => new QueryClient());

  return (
    <QueryClientProvider client={queryClient}>
      <NextThemesProvider {...props}>
        <LanguageProvider>
          <PluginProvider>
            {children}
          </PluginProvider>
        </LanguageProvider>
      </NextThemesProvider>
    </QueryClientProvider>
  );
}
