"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const isLogin = pathname === "/auth/login";

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50">
      <div className="w-full max-w-md bg-white p-8 rounded-2xl shadow-lg">
        {/* Tabs */}
        <div className="flex justify-center mb-6 border-b">
          <Link
            href="/auth/login"
            className={`px-4 py-2 text-sm font-medium ${
              isLogin
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Login
          </Link>
          <Link
            href="/auth/register"
            className={`px-4 py-2 text-sm font-medium ${
              !isLogin
                ? "text-blue-600 border-b-2 border-blue-600"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Register
          </Link>
        </div>

        {/* Page content (LoginForm / RegisterForm) */}
        {children}
      </div>
    </div>
  );
}
