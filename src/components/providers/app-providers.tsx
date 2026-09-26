"use client";

import { NuqsAdapter } from "nuqs/adapters/next/app";
import type { ReactNode } from "react";
import { PageSectionsProvider } from "@/components/chrome/page-sections";
import { SmoothScrollProvider } from "@/components/providers/smooth-scroll";
import { ThemeProvider } from "@/components/providers/theme-provider";
import { PageTransitionProvider } from "@/components/transition/page-transition";

export function AppProviders({
  children,
  nonce,
}: {
  children: ReactNode;
  nonce?: string;
}) {
  return (
    <ThemeProvider nonce={nonce}>
      <NuqsAdapter>
        <SmoothScrollProvider>
          <PageTransitionProvider>
            <PageSectionsProvider>{children}</PageSectionsProvider>
          </PageTransitionProvider>
        </SmoothScrollProvider>
      </NuqsAdapter>
    </ThemeProvider>
  );
}
