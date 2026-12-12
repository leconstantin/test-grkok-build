import { ConvexQueryCacheProvider } from "convex-helpers/react/cache/provider";
import type React from "react";
import { ConvexClientProvider } from "./ConvexClientProvider";
import { ThemeProvider } from "./theme-provider";
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      disableTransitionOnChange
      enableSystem
    >
      <ConvexClientProvider>
        <ConvexQueryCacheProvider>{children}</ConvexQueryCacheProvider>
      </ConvexClientProvider>
    </ThemeProvider>
  );
}
