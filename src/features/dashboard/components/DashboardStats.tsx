"use client"; // Layout uses interactive client components

import { ReactNode } from "react";
import Link from "next/link";

interface DashboardLayoutProps {
  children: ReactNode;
}

export default function DashboardLayout({ children }: DashboardLayoutProps) {
  return (
    <div className="flex min-h-screen bg-gray-100">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-md p-6 hidden md:block">
        <h2 className="text-xl font-bold mb-6">E-Learn Dashboard</h2>
        <nav className="flex flex-col gap-3">
          <Link href="/dashboard" className="text-gray-700 hover:text-blue-600">
            Overview
          </Link>
          <Link href="/dashboard/settings" className="text-gray-700 hover:text-blue-600">
            Settings
          </Link>
          <Link href="/courses" className="text-gray-700 hover:text-blue-600">
            Courses
          </Link>
          <Link href="/auth/login" className="text-red-600 hover:underline">
            Logout
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-6">
        {/* Optional Top Navbar */}
        <header className="flex justify-between items-center mb-6">
          <h1 className="text-2xl font-bold">Dashboard</h1>
          <div className="space-x-4">
            {/* Placeholder for user avatar / notifications */}
            <button className="bg-blue-600 text-white px-3 py-1 rounded">Profile</button>
          </div>
        </header>

        {/* Dashboard Page Content */}
        <div>{children}</div>
      </main>
    </div>
  );
}
