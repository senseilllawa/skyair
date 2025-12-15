import { useState } from "react";
import { Link } from "react-router-dom";
import { Menu, X, LogOut, User, Home, Compass, HelpCircle } from "lucide-react";
import SignInModal from "@/features/auth/components/sign-in.modal";
import SignUpModal from "@/features/auth/components/sign-ip.modal";

import Cart from "@/features/cart/components/cart";
import { useAuth } from "../../features/auth/hooks/use-auth";
import { Button } from "@/shared/ui/button";
import { Avatar, AvatarFallback } from "@/shared/ui/avatar";
import { Separator } from "@/shared/ui/separator";

const Header = () => {
  const [showSignIn, setShowSignIn] = useState(false);
  const [showSignUp, setShowSignUp] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
  };

  const navigationItems = [
    { to: "/", label: "Home", icon: Home },
    { to: "/countries", label: "Explore", icon: Compass },
    { to: "/support", label: "Support", icon: HelpCircle },
  ];

  return (
    <>
      <header className="sticky top-0 z-50 w-full shadow-lg bg-gradient-to-r from-purple-700/95 to-blue-600/95 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            {/* Logo */}
            <Link
              to="/"
              onClick={() => setMenuOpen(false)}
              className="flex items-center space-x-2 group"
            >
              <img
                className="h-12 w-auto transition-transform duration-200 group-hover:scale-105"
                src="/mainlogo.png"
                alt="Logo"
              />
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-2">
              {navigationItems.map(({ to, label, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-white/90 rounded-lg hover:text-white hover:bg-white/10 transition-all duration-200 backdrop-blur-sm"
                >
                  <Icon className="w-4 h-4" />
                  {label}
                </Link>
              ))}
            </nav>

            {/* Desktop Auth & Cart */}
            <div className="hidden md:flex items-center space-x-3">
              {!user ? (
                <>
                  <Button
                    variant="ghost"
                    onClick={() => setShowSignIn(true)}
                    className="text-white/90 hover:text-white hover:bg-white/10 backdrop-blur-sm"
                  >
                    Sign in
                  </Button>
                  <Button
                    onClick={() => setShowSignUp(true)}
                    className="bg-white text-purple-700 hover:bg-white/90 shadow-lg font-medium transition-all duration-200 hover:shadow-xl"
                  >
                    Create Account
                  </Button>
                </>
              ) : (
                <>
                  <div className="flex items-center gap-3 px-4 py-2">
                    <Avatar className="h-8 w-8 ring-2 ring-white/30">
                      <AvatarFallback className="bg-white text-purple-700 text-sm font-semibold">
                        {user.username?.charAt(0)?.toUpperCase() || "U"}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm font-medium text-white">
                      {user.username}
                    </span>
                  </div>
                  <Cart /> {/* тут рендеримо Cart */}
                  <Button
                    variant="ghost"
                    onClick={handleLogout}
                    className="text-white/90 hover:text-white hover:bg-red-500/50 backdrop-blur-sm border border-white/20 hover:border-red-500/50"
                    size="sm"
                  >
                    <LogOut className="w-4 h-4" />
                  </Button>
                </>
              )}
            </div>

            {/* Mobile Menu & Cart */}
            <div className="md:hidden flex items-center space-x-2">
              <Cart isMobile /> {/* той самий Cart, але з прапорцем isMobile */}
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMenuOpen(!menuOpen)}
                className="p-2 text-white hover:bg-white/10 backdrop-blur-sm"
                aria-label="Toggle menu"
              >
                {menuOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" />
                )}
              </Button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Menu */}
        <div
          className={`md:hidden border-t border-white/20 bg-white/95 backdrop-blur-sm transition-all duration-300 ease-in-out ${
            menuOpen
              ? "max-h-96 opacity-100"
              : "max-h-0 opacity-0 overflow-hidden"
          }`}
        >
          <div className="px-4 py-4 space-y-2">
            {navigationItems.map(({ to, label, icon: Icon }) => (
              <Link
                key={to}
                to={to}
                onClick={() => setMenuOpen(false)}
                className="flex items-center gap-3 px-3 py-3 text-gray-700 hover:text-purple-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50 rounded-lg transition-all duration-200"
              >
                <Icon className="w-4 h-4" />
                <span className="font-medium">{label}</span>
              </Link>
            ))}

            <Separator className="my-3" />

            {!user ? (
              <div className="space-y-2">
                <Button
                  variant="ghost"
                  onClick={() => {
                    setMenuOpen(false);
                    setShowSignIn(true);
                  }}
                  className="w-full justify-start text-gray-700 hover:text-purple-700 hover:bg-gradient-to-r hover:from-purple-50 hover:to-blue-50"
                >
                  <User className="w-4 h-4 mr-3" />
                  Sign in
                </Button>
                <Button
                  onClick={() => {
                    setMenuOpen(false);
                    setShowSignUp(true);
                  }}
                  className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white font-medium"
                >
                  Create Account
                </Button>
              </div>
            ) : (
              <div className="space-y-2">
                <div className="flex items-center gap-3 px-3 py-3 bg-gradient-to-r from-purple-50 to-blue-50 rounded-lg border border-purple-200">
                  <Avatar className="h-8 w-8 ring-2 ring-purple-300">
                    <AvatarFallback className="bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold">
                      {user.username?.charAt(0)?.toUpperCase() || "U"}
                    </AvatarFallback>
                  </Avatar>
                  <span className="font-medium text-gray-900">
                    {user.username}
                  </span>
                </div>
                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="w-full justify-start text-red-600 hover:text-red-700 hover:bg-red-50"
                >
                  <LogOut className="w-4 h-4 mr-3" />
                  Logout
                </Button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Modals */}
      <SignInModal isOpen={showSignIn} onClose={() => setShowSignIn(false)} />
      <SignUpModal isOpen={showSignUp} onClose={() => setShowSignUp(false)} />
    </>
  );
};

export default Header;
