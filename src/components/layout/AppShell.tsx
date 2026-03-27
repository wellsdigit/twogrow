import type { ReactNode } from "react";
import Link from "next/link";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col bg-gray-50">
      <header className="border-b border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link href="/" className="text-lg font-semibold text-gray-900">
            WeLove
          </Link>
          <nav className="flex items-center gap-4 text-sm text-gray-600">
            <Link href="/" className="hover:text-gray-900">
              Home
            </Link>
            <Link href="/" className="hover:text-gray-900">
              Dashboard
            </Link>
            <Link href="/" className="hover:text-gray-900">
              Account
            </Link>
          </nav>
        </div>
      </header>
      <main className="mx-auto flex w-full max-w-6xl flex-1 px-6 py-10">
        {children}
      </main>
      <footer className="border-t border-gray-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4 text-sm text-gray-600">
          <span>© {new Date().getFullYear()} WeLove</span>
          <div className="flex items-center gap-4">
            <Link href="/" className="hover:text-gray-900">
              Privacy
            </Link>
            <Link href="/" className="hover:text-gray-900">
              Terms
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
