import Image from "next/image";
import type { ReactNode } from "react";

export function Photo({ tone, label, src, className = "", children }: { tone: string; label: string; src?: string; className?: string; children?: ReactNode }) {
  return (
    <div role="img" aria-label={label} className={`${className.includes("absolute") ? "" : "relative"} overflow-hidden bg-gradient-to-br ${tone} ${className}`}>
      {src && <Image src={src} alt="" fill sizes="(min-width: 768px) 50vw, 100vw" className="object-cover" />}
      {children}
    </div>
  );
}
