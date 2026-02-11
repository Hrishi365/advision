"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Menu, X, Briefcase, Contact, LayoutGrid, Home, Info, Map } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "HOME", href: "#home", icon: <Home className="w-4 h-4 mr-2" /> },
  { name: "ABOUT US", href: "#about", icon: <Info className="w-4 h-4 mr-2" /> },
  { name: "SOLUTIONS", href: "#solutions", icon: <Briefcase className="w-4 h-4 mr-2" /> },
  { name: "GALLERY", href: "#media", icon: <LayoutGrid className="w-4 h-4 mr-2" /> },
  { name: "COVERAGE", href: "#coverage", icon: <Map className="w-4 h-4 mr-2" /> },
  { name: "CONTACT US", href: "#contact", icon: <Contact className="w-4 h-4 mr-2" /> },
];

export default function Header() {
  const [isSheetOpen, setIsSheetOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("HOME");

  useEffect(() => {
    const sections = navItems.map(item => document.querySelector(item.href));

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const navItem = navItems.find(item => item.href === `#${entry.target.id}`);
          if (navItem) {
            setActiveLink(navItem.name);
          }
        }
      });
    }, { rootMargin: "-50% 0px -50% 0px" });

    sections.forEach(section => {
      if (section) {
        observer.observe(section);
      }
    });

    return () => {
      sections.forEach(section => {
        if (section) {
          observer.unobserve(section);
        }
      });
    };
  }, []);

  return (
    <header className="w-full border-b bg-card shadow-md sticky top-0 z-40">
      <div className="container flex h-20 max-w-screen-2xl items-center px-4 sm:px-6 lg:px-8">
        <div className="mr-4 flex">
          <Link href="/" className="mr-6 flex items-center space-x-2">
            <span className="font-bold whitespace-nowrap text-2xl font-headline">
              AM Communication
            </span>
          </Link>
        </div>

        <nav className="hidden lg:flex items-center space-x-1 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "px-3 py-2 rounded-md transition-colors text-base whitespace-nowrap",
                activeLink === item.name
                  ? "bg-accent text-accent-foreground"
                  : "hover:bg-accent/10 text-foreground/80"
              )}
            >
              {item.name}
            </Link>
          ))}
        </nav>

        <div className="flex flex-1 items-center justify-end lg:hidden">
          <Sheet open={isSheetOpen} onOpenChange={setIsSheetOpen}>
            <SheetTrigger asChild>
              <Button variant="ghost" size="icon">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Toggle Menu</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-[300px] sm:w-[400px]">
              <div className="flex flex-col h-full">
                <div className="flex justify-between items-center border-b pb-4">
                  <Link href="/" className="flex items-center" onClick={() => setIsSheetOpen(false)}>
                    <span className="font-bold font-headline text-lg">AM Communication</span>
                  </Link>
                  <Button variant="ghost" size="icon" onClick={() => setIsSheetOpen(false)}>
                     <X className="h-6 w-6" />
                  </Button>
                </div>
                <nav className="flex flex-col gap-4 mt-8">
                  {navItems.map((item) => (
                    <Link
                      key={item.name}
                      href={item.href}
                      onClick={() => {
                        setIsSheetOpen(false)
                        setActiveLink(item.name);
                      }}
                      className={cn(
                        "text-lg font-medium flex items-center p-2 rounded-md transition-colors",
                         activeLink === item.name
                          ? "bg-accent text-accent-foreground"
                          : "hover:bg-accent/10"
                      )}
                    >
                      {item.icon}
                      {item.name}
                    </Link>
                  ))}
                </nav>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
