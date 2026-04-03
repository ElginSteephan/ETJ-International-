"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuth } from "@/app/context/AuthContext";
import { Button } from "./ui/button";

export function Navbar() {
  const pathname = usePathname();
  const { user, isLoading } = useAuth();

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center px-4 max-w-7xl justify-between">
        <div className="flex items-center gap-6 md:gap-10">
          <Link href="/" className="flex items-center space-x-2">
            <span className="font-bold text-xl tracking-tight text-blue-900 dark:text-white">
              ETJ Int.
            </span>
          </Link>

          <div className="hidden md:flex gap-6">
            <Link
              href="/track"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              Track Order
            </Link>
            <Link
              href="/#solutions"
              className="text-sm font-medium text-muted-foreground transition-colors hover:text-primary"
            >
              Solutions
            </Link>
          </div>
        </div>

        <div className="flex items-center gap-4">
          {!isLoading && (
            <>
              {user ? (
                <div className="flex items-center gap-4">
                  <span className="text-sm font-medium hidden md:inline-flex">
                    Welcome, {user.company_name}
                  </span>
                  <Link href={user.role?.toUpperCase() === "ADMIN" ? "/admin" : "/dashboard"}>
                    <Button variant="outline" size="sm">Dashboard</Button>
                  </Link>
                </div>
              ) : (
                <div className="flex items-center gap-2">
                  {pathname !== "/login" && (
                    <Link href="/login">
                      <Button variant="ghost" size="sm">Log in</Button>
                    </Link>
                  )}
                  {pathname !== "/register" && (
                    <Link href="/register">
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">Join Platform</Button>
                    </Link>
                  )}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </nav>
  );
}
