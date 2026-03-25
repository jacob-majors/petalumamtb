"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const LOGO_URL = "/logo.jpg";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/photos", label: "Photos & Video" },
  {
    href: "/parents",
    label: "Parents",
    children: [
      { href: "/parents/costs", label: "Team Costs" },
      { href: "/parents/expectations", label: "Expectations" },
      { href: "/parents/gear", label: "Bike & Gear" },
      { href: "/parents/nutrition", label: "Ride Nutrition" },
      { href: "/parents/volunteering", label: "Volunteering" },
      { href: "/parents/calendar", label: "Calendar" },
    ],
  },
  { href: "/coaches", label: "Coaches" },
  { href: "/sponsors", label: "Sponsors" },
];

export default function Nav() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  return (
    <header
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300",
        scrolled
          ? "bg-[#111111]/95 backdrop-blur-md border-b border-white/5 shadow-xl"
          : "bg-transparent"
      )}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 group">
          <div className="relative w-10 h-10 flex-shrink-0">
            <Image
              src={LOGO_URL}
              alt="Petaluma Composite MTB Team"
              fill
              className="object-contain"
              unoptimized
            />
          </div>
          <div className="leading-tight hidden sm:block">
            <div className="text-sm font-bold text-white tracking-wide">PETALUMA COMPOSITE</div>
            <div className="text-[10px] text-[#F5A623] font-semibold tracking-widest uppercase">MTB Team</div>
          </div>
        </Link>

        {/* Desktop links */}
        <ul className="hidden lg:flex items-center gap-1">
          {links.map((link) =>
            link.children ? (
              <li key={link.href} className="relative group">
                <button
                  className={cn(
                    "px-3 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-1",
                    pathname.startsWith("/parents")
                      ? "text-[#F5A623] bg-[#F5A623]/10"
                      : "text-white/70 hover:text-white hover:bg-white/5"
                  )}
                >
                  {link.label}
                  <svg className="w-3 h-3 opacity-60" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                <div className="absolute top-full left-0 mt-1 w-48 bg-[#1a1a1a] border border-white/10 rounded-xl shadow-2xl overflow-hidden opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 translate-y-1 group-hover:translate-y-0">
                  {link.children.map((child) => (
                    <Link
                      key={child.href}
                      href={child.href}
                      className={cn(
                        "block px-4 py-2.5 text-sm transition-colors",
                        pathname === child.href
                          ? "text-[#F5A623] bg-[#F5A623]/10"
                          : "text-white/70 hover:text-white hover:bg-white/5"
                      )}
                    >
                      {child.label}
                    </Link>
                  ))}
                </div>
              </li>
            ) : (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className={cn(
                    "px-3 py-2 rounded-lg text-sm font-medium transition-colors",
                    pathname === link.href
                      ? "text-[#F5A623] bg-[#F5A623]/10"
                      : "text-white/70 hover:text-white hover:bg-white/5"
                  )}
                >
                  {link.label}
                </Link>
              </li>
            )
          )}
          <li>
            <a
              href="https://docs.google.com/forms/d/e/1FAIpQLSdXI7AT6QFgUc59K8WGJBWyjWdfGnuEMqAFFqJB44u9pJ4e7w/viewform"
              target="_blank"
              rel="noopener noreferrer"
              className="ml-2 px-4 py-2 bg-[#D4830A] hover:bg-[#F5A623] text-white text-sm font-semibold rounded-lg transition-colors"
            >
              Register
            </a>
          </li>
        </ul>

        {/* Mobile toggle */}
        <button
          onClick={() => setOpen(!open)}
          className="lg:hidden p-2 text-white/70 hover:text-white"
          aria-label="Toggle menu"
        >
          {open ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </nav>

      {/* Mobile menu */}
      {open && (
        <div className="lg:hidden bg-[#111111]/98 backdrop-blur-md border-t border-white/5 px-4 pb-4">
          {links.map((link) => (
            <div key={link.href}>
              <Link
                href={link.href}
                className={cn(
                  "block py-3 text-sm font-medium border-b border-white/5",
                  pathname === link.href ? "text-[#F5A623]" : "text-white/70"
                )}
              >
                {link.label}
              </Link>
              {link.children?.map((child) => (
                <Link
                  key={child.href}
                  href={child.href}
                  className={cn(
                    "block py-2.5 pl-4 text-sm border-b border-white/5",
                    pathname === child.href ? "text-[#F5A623]" : "text-white/50"
                  )}
                >
                  {child.label}
                </Link>
              ))}
            </div>
          ))}
          <a
            href="https://docs.google.com/forms/d/e/1FAIpQLSdXI7AT6QFgUc59K8WGJBWyjWdfGnuEMqAFFqJB44u9pJ4e7w/viewform"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-4 block w-full text-center py-3 bg-[#D4830A] text-white font-semibold rounded-xl text-sm"
          >
            Register for 2025
          </a>
        </div>
      )}
    </header>
  );
}
