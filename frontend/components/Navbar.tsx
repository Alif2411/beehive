"use client";
import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "./ui/Button";

export const Navbar = () => {
  const navLink =
    "text-sm font-medium text-amber-50 tracking-wider transition duration-200 ease-out hover:text-amber-200 hover:drop-shadow-[0_0_5px_rgba(250,204,21,0.95)]";

  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkAuth = () => {
      const token = localStorage.getItem("token");
      setIsLoggedIn(!!token);

      const userStr = localStorage.getItem("user");
      if (userStr) {
        const user = JSON.parse(userStr);
        setIsAdmin(user.roles && user.roles.includes("admin"));
      } else {
        setIsAdmin(false);
      }
    };

    checkAuth();

    window.addEventListener("storage", checkAuth);
    window.addEventListener("auth-change", checkAuth);

    return () => {
      window.removeEventListener("storage", checkAuth);
      window.removeEventListener("auth-change", checkAuth);
    };
  }, []);

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setIsLoggedIn(false);
    setIsAdmin(false);
    window.dispatchEvent(new Event("auth-change"));
    window.location.href = "/auth/login";
  };

  return (
    <nav className="border-b border-white/10 bg-black/50 backdrop-blur-md sticky top-0 z-50">
      <div className="container mx-auto flex h-20 items-center justify-between px-4">
        <Link href="/" className="text-2xl font-bold text-amber-50">
          BeeHive
        </Link>
        <div className="flex items-center gap-8">
          <Link href="/" className={navLink}>
            Home
          </Link>
          <Link href="/about" className={navLink}>
            About
          </Link>
          <Link href="/how-it-works" className={navLink}>
            How it Works
          </Link>
          {isLoggedIn && (
            <>
              {isAdmin ? (
                <Link href="/admin" className={navLink}>
                  Admin Panel
                </Link>
              ) : (
                <Link href="/dashboard" className={navLink}>
                  Dashboard
                </Link>
              )}
            </>
          )}
          <div className="flex items-center gap-4">
            {isLoggedIn ? (
              <Button
                variant="secondary"
                size="sm"
                className="rounded-full px-6"
                onClick={handleLogout}
              >
                Logout
              </Button>
            ) : (
              <Link href="/auth/login">
                <Button
                  variant="primary"
                  size="sm"
                  className="rounded-full px-6"
                >
                  Login
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};
