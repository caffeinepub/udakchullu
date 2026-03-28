import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { LogIn, LogOut, Menu, Search, Settings, User, X } from "lucide-react";
import { useState } from "react";
import { useInternetIdentity } from "../hooks/useInternetIdentity";

interface HeaderProps {
  onAdminClick?: () => void;
  isAdmin?: boolean;
  activeCategory?: string;
  onCategoryChange?: (cat: string) => void;
}

const NAV_LINKS = [
  { label: "Home", category: "home" },
  { label: "Politics", category: "Politics" },
  { label: "Sports", category: "Sports" },
  { label: "Entertainment", category: "Entertainment" },
  { label: "Technology", category: "Technology" },
  { label: "Video News", category: "Video" },
];

export function Header({
  onAdminClick,
  isAdmin,
  activeCategory = "home",
  onCategoryChange,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const { login, clear, loginStatus, identity } = useInternetIdentity();

  const isLoggedIn = loginStatus === "success" && !!identity;
  const isLoggingIn = loginStatus === "logging-in";

  return (
    <header className="bg-news-navy text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-[1200px] mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <button
            type="button"
            className="flex items-center gap-0 cursor-pointer"
            onClick={() => onCategoryChange?.("home")}
            data-ocid="header.link"
          >
            <span className="text-2xl font-black tracking-tight text-white">
              UDAK
            </span>
            <span className="text-2xl font-black tracking-tight text-[oklch(var(--news-red))]">
              CHULLU
            </span>
          </button>

          {/* Desktop Nav */}
          <nav
            className="hidden md:flex items-center gap-1"
            aria-label="Main navigation"
          >
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.category}
                onClick={() => onCategoryChange?.(link.category)}
                data-ocid="header.link"
                className={`px-3 py-2 text-sm font-medium rounded transition-colors ${
                  activeCategory === link.category
                    ? "text-[oklch(var(--news-red))] border-b-2 border-[oklch(var(--news-red))]"
                    : "text-gray-300 hover:text-white"
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            {searchOpen ? (
              <div className="flex items-center gap-2">
                <Input
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search news..."
                  className="h-8 w-48 bg-white/10 border-white/20 text-white placeholder:text-white/50 text-sm"
                  data-ocid="header.search_input"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setSearchOpen(false)}
                  className="text-white/70 hover:text-white"
                >
                  <X size={18} />
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setSearchOpen(true)}
                className="p-2 text-gray-300 hover:text-white transition-colors"
                aria-label="Search"
                data-ocid="header.button"
              >
                <Search size={18} />
              </button>
            )}

            {isLoggedIn ? (
              <div className="hidden md:flex items-center gap-2">
                {isAdmin && (
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={onAdminClick}
                    className="border-white/30 text-white hover:bg-white/10 h-8 text-xs"
                    data-ocid="header.button"
                  >
                    <Settings size={14} className="mr-1" />
                    Admin
                  </Button>
                )}
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={() => clear()}
                  className="text-gray-300 hover:text-white hover:bg-white/10 h-8 text-xs"
                  data-ocid="header.button"
                >
                  <LogOut size={14} className="mr-1" />
                  Logout
                </Button>
              </div>
            ) : (
              <Button
                size="sm"
                onClick={() => login()}
                disabled={isLoggingIn}
                className="hidden md:flex bg-[oklch(var(--news-red))] hover:bg-[oklch(0.4_0.195_27)] text-white h-8 text-xs"
                data-ocid="header.button"
              >
                <LogIn size={14} className="mr-1" />
                {isLoggingIn ? "Signing in..." : "Login"}
              </Button>
            )}

            {/* Mobile menu toggle */}
            <button
              type="button"
              className="md:hidden p-2 text-gray-300 hover:text-white"
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label="Toggle menu"
              data-ocid="header.button"
            >
              {menuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="md:hidden bg-[oklch(0.15_0.04_233)] border-t border-white/10">
          <nav className="max-w-[1200px] mx-auto px-4 py-3 flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <button
                type="button"
                key={link.category}
                onClick={() => {
                  onCategoryChange?.(link.category);
                  setMenuOpen(false);
                }}
                className={`px-3 py-2.5 text-sm font-medium rounded text-left transition-colors ${
                  activeCategory === link.category
                    ? "bg-[oklch(var(--news-red))]/20 text-[oklch(var(--news-red))]"
                    : "text-gray-300 hover:text-white hover:bg-white/5"
                }`}
              >
                {link.label}
              </button>
            ))}
            <div className="pt-2 border-t border-white/10 flex gap-2">
              {isLoggedIn ? (
                <>
                  {isAdmin && (
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        onAdminClick?.();
                        setMenuOpen(false);
                      }}
                      className="border-white/30 text-white hover:bg-white/10 text-xs"
                    >
                      <Settings size={13} className="mr-1" /> Admin
                    </Button>
                  )}
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => clear()}
                    className="text-gray-300 hover:text-white text-xs"
                  >
                    <LogOut size={13} className="mr-1" /> Logout
                  </Button>
                </>
              ) : (
                <Button
                  size="sm"
                  onClick={() => login()}
                  className="bg-[oklch(var(--news-red))] text-white text-xs"
                >
                  <User size={13} className="mr-1" /> Login
                </Button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
