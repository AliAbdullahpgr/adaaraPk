"use client";

import { SessionProvider, useSession } from "next-auth/react";
import { usePathname, redirect } from "next/navigation";
import { AdminSidebar } from "~/components/layout/AdminSidebar";

function AdminLayoutContent({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { status } = useSession();

  // Don't check auth for login page
  const isLoginPage = pathname === "/admin/login";

  if (isLoginPage) {
    return <>{children}</>;
  }

  if (status === "loading") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-cream to-white">
        <div className="flex flex-col items-center gap-4">
          <div className="w-16 h-16 bg-gradient-to-br from-emerald to-emerald-600 rounded-2xl flex items-center justify-center shadow-xl shadow-emerald/25 animate-pulse">
            <span className="text-white font-bold text-2xl font-serif">A</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 bg-emerald rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
            <div className="w-2 h-2 bg-emerald rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
            <div className="w-2 h-2 bg-emerald rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
          </div>
          <p className="text-charcoal-500 text-sm">Loading AdaaraPk Admin...</p>
        </div>
      </div>
    );
  }

  if (status === "unauthenticated") {
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-cream via-white to-cream/50">
      <AdminSidebar />
      <main className="lg:ml-72 min-h-screen">
        <div className="p-4 lg:p-8 max-w-7xl">{children}</div>
      </main>
    </div>
  );
}

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SessionProvider refetchInterval={0} refetchOnWindowFocus={false}>
      <AdminLayoutContent>{children}</AdminLayoutContent>
    </SessionProvider>
  );
}
