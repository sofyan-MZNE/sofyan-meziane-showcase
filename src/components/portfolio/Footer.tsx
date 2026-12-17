import { ArrowUp } from "lucide-react";

import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="relative border-t border-line">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-4 px-5 py-8 font-mono text-xs text-dim sm:flex-row sm:px-8">
        <p>
          © {new Date().getFullYear()} {profile.name} · {profile.title}
        </p>
        <a href="#top" className="group flex items-center gap-2 transition-colors hover:text-foreground">
          Back to top
          <ArrowUp className="size-3.5 transition-transform duration-300 group-hover:-translate-y-0.5" />
        </a>
      </div>
    </footer>
  );
}
