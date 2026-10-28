import type { ReactNode } from "react";
import { Arrow } from "./Icons";

export function Button({ children, href }: { children: ReactNode; href: string }) {
  return (
    <a href={href} className="inline-flex items-center gap-4 rounded-full bg-green px-8 py-4 text-sm font-medium text-cream transition-opacity hover:opacity-90">
      {children}
      <Arrow />
    </a>
  );
}
