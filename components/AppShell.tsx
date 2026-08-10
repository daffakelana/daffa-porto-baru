"use client";

import type { ReactNode } from "react";
import { usePathname } from "next/navigation";

export function AppShell({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  if (pathname.startsWith("/admin")) return <>{children}</>;
  return (
    <div className="min-h-screen w-full">
      <div
        className="mx-auto flex min-h-screen w-full  flex-col md:px-0 
                   bg-[var(--background-color-white)]
                   "
      >
        {children}
      </div>
    </div>
  );
}

export default AppShell;