import React from "react";
import Link from "next/link";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen flex bg-gray-50">
      {/* Sidebar */}
      <aside className="w-64 bg-white shadow-lg p-6 space-y-4">
        <h1 className="text-xl font-bold">Admin Panel</h1>
        <nav className="flex flex-col space-y-2">
          <Link href="/admin/category-creation" className="hover:underline">
            Category Creation
          </Link>
          <Link href="/admin/product-creation" className="hover:underline">
            Product Creation
          </Link>
          <Link href="/admin/settings" className="hover:underline">
            Settings
          </Link>
        </nav>
      </aside>

      {/* Main content */}
      <main className="flex-1 p-8">{children}</main>
    </div>
  );
}
