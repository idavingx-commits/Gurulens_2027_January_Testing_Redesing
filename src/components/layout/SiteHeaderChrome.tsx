"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useId, useState } from "react";

import { Logo } from "@/components/layout/Logo";
import { SearchBar } from "@/components/layout/SearchBar";
import { UserMenu } from "@/components/layout/UserMenu";
import { LinkButton } from "@/components/ui/button";
import { Icon } from "@/components/ui/icons";
import { cn } from "@/lib/format";

type NavItem = { href: string; label: string; icon: string; auth?: boolean };

const NAV: NavItem[] = [
  { href: "/explore", label: "Explore", icon: "users" },
  { href: "/map", label: "Map", icon: "location" },
  { href: "/classes", label: "Classes", icon: "school" },
  { href: "/channels", label: "Channels", icon: "radio" },
  { href: "/lms", label: "Learn", icon: "book-open" },
  { href: "/lens", label: "Lens AI", icon: "sparkles" },
  { href: "/reels", label: "Reels", icon: "film" },
];

const MENU: NavItem[] = [
  { href: "/", label: "Home", icon: "home" },
  { href: "/explore", label: "Explore", icon: "search" },
  { href: "/map", label: "Districts", icon: "location" },
  { href: "/classes", label: "Classes", icon: "school" },
  { href: "/channels", label: "Channels", icon: "radio" },
  { href: "/lms", label: "Learn", icon: "book-open" },
  { href: "/lens", label: "Lens AI", icon: "sparkles" },
  { href: "/reels", label: "Reels", icon: "film" },
  { href: "/about", label: "About", icon: "compass" },
];

export function SiteHeaderChrome({
  user,
}: {
  user: { id: string; name: string; role: string; avatarKey: string | null } | null;
}) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const menuId = useId();

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [open]);

  const isActive = (href: string) =>
    href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header className="pointer-events-none fixed inset-x-0 top-0 z-50 pt-[max(0.75rem,env(safe-area-inset-top))]">
        <div className="mx-auto flex w-full max-w-7xl items-center gap-2 px-3 sm:px-6">
          <div className="pointer-events-auto float-pill flex h-12 min-w-0 items-center rounded-full px-2.5 sm:px-3">
            <Logo className="min-w-0" />
          </div>

          <nav
            className="pointer-events-auto float-pill mx-auto hidden h-12 items-center rounded-full p-1 lg:flex"
            aria-label="Primary"
          >
            {NAV.filter((item) => !item.auth || user).map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "flex h-10 items-center rounded-full px-3.5 text-[13px] font-semibold transition-colors",
                  isActive(item.href)
                    ? "bg-brand-600 text-white"
                    : "text-ink-700 hover:bg-brand-50 hover:text-brand-700",
                )}
                aria-current={isActive(item.href) ? "page" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>

          <div className="pointer-events-auto ml-auto flex shrink-0 items-center gap-2">
            <div className="float-pill hidden h-12 items-center rounded-full px-1 xl:flex">
              <SearchBar className="w-64" tone="plain" placeholder="Search teachers" />
            </div>
            {user ? (
              <div className="float-pill flex h-12 items-center rounded-full px-1.5">
                <UserMenu user={user} />
              </div>
            ) : (
              <>
                <span className="hidden sm:inline-flex">
                  <LinkButton href="/login" variant="secondary" size="sm" className="float-pill h-12 px-5">
                    Log in
                  </LinkButton>
                </span>
                <span className="hidden md:inline-flex">
                  <LinkButton href="/register" size="sm" className="h-12 px-5">
                    Get started
                  </LinkButton>
                </span>
              </>
            )}
            <button
              type="button"
              className="float-pill flex size-12 shrink-0 items-center justify-center rounded-full text-ink-800 lg:hidden"
              aria-expanded={open}
              aria-controls={menuId}
              aria-label={open ? "Close menu" : "Open menu"}
              onClick={() => setOpen((value) => !value)}
            >
              <Icon name={open ? "x" : "menu"} size={20} />
            </button>
          </div>
        </div>
      </header>

      {open ? (
        <div className="fixed inset-0 z-[60] lg:hidden">
          <button
            type="button"
            className="absolute inset-0 bg-ink-900/35 backdrop-blur-sm"
            aria-label="Close menu"
            onClick={() => setOpen(false)}
          />
          <div
            id={menuId}
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            className="absolute inset-x-3 top-3 rounded-[28px] bg-white p-4 shadow-2xl"
          >
            <div className="mb-4 flex items-center justify-between">
              <Logo />
              <button
                type="button"
                className="flex size-11 items-center justify-center rounded-full bg-ink-50 text-ink-700"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
              >
                <Icon name="x" size={18} />
              </button>
            </div>
            <nav aria-label="Mobile destinations" className="grid grid-cols-3 gap-2">
              {MENU.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className={cn(
                    "flex flex-col items-center gap-2 rounded-[22px] px-1 py-3 text-center text-[13px] font-semibold",
                    isActive(item.href) ? "bg-brand-50 text-brand-700" : "text-ink-700",
                  )}
                >
                  <span className="flex size-14 items-center justify-center rounded-2xl bg-gradient-to-br from-brand-500 to-brand-700 text-white">
                    <Icon name={item.icon} size={22} />
                  </span>
                  {item.label}
                </Link>
              ))}
            </nav>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link
                href="/about"
                onClick={() => setOpen(false)}
                className="rounded-full bg-ink-50 px-4 py-3 text-center text-[13px] font-bold text-ink-700"
              >
                How it works
              </Link>
              <Link
                href="/#faq"
                onClick={() => setOpen(false)}
                className="rounded-full bg-ink-50 px-4 py-3 text-center text-[13px] font-bold text-ink-700"
              >
                FAQ
              </Link>
            </div>
            <LinkButton
              href={user ? "/dashboard" : "/register"}
              className="mt-3 w-full"
              onClick={() => setOpen(false)}
            >
              {user ? "Open dashboard" : "Create account"}
            </LinkButton>
          </div>
        </div>
      ) : null}
    </>
  );
}
