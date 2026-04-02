import { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import { Menu, X, Shield, Home, Brain, BarChart3, FileText, MessageSquare, LayoutDashboard, ClipboardList, User } from "lucide-react";
import { Button } from "@/components/ui/button";

const navItems = [
  { path: "/", label: "Home", icon: Home },
  { path: "/onboarding", label: "Onboarding", icon: ClipboardList },
  { path: "/quiz", label: "Quiz", icon: Brain },
  { path: "/results", label: "Results", icon: BarChart3 },
  { path: "/cv", label: "CV", icon: FileText },
  { path: "/interview", label: "Interview", icon: MessageSquare },
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
];

const mobileTabItems = [
  { path: "/", label: "Home", icon: Home },
  { path: "/quiz", label: "Quiz", icon: Brain },
  { path: "/results", label: "Results", icon: BarChart3 },
  { path: "/cv", label: "CV", icon: FileText },
  { path: "/dashboard", label: "Profile", icon: User },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const { user } = useAppContext();

  return (
    <>
      {/* Desktop top navbar */}
      <nav className="sticky top-0 z-50 w-full bg-card border-b border-border hidden md:block" style={{ boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
        <div className="container flex h-16 items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2 font-bold text-lg text-primary">
            <Shield className="h-6 w-6" />
            <span>SkillProof</span>
          </Link>

          {/* Center nav links */}
          <div className="flex items-center gap-1">
            {navItems.map(({ path, label }) => {
              const active = location.pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`relative px-4 py-2 text-sm font-medium transition-colors duration-200 ${
                    active ? "text-primary" : "text-muted-foreground hover:text-foreground"
                  }`}
                >
                  {label}
                  {active && (
                    <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-6 h-0.5 bg-primary rounded-full" />
                  )}
                </Link>
              );
            })}
          </div>

          {/* User avatar */}
          {user ? (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                <User className="h-4 w-4 text-primary" />
              </div>
              <span className="text-sm font-medium text-foreground truncate max-w-[120px]">
                {user.fullName}
              </span>
            </div>
          ) : (
            <div className="w-8" />
          )}
        </div>
      </nav>

      {/* Mobile top bar (minimal) */}
      <nav className="sticky top-0 z-50 w-full bg-card border-b border-border md:hidden" style={{ boxShadow: '0 1px 8px rgba(0,0,0,0.04)' }}>
        <div className="flex h-14 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2 font-bold text-lg text-primary">
            <Shield className="h-5 w-5" />
            <span>SkillProof</span>
          </Link>
          <Button variant="ghost" size="icon" className="h-10 w-10" onClick={() => setOpen(!open)}>
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </Button>
        </div>

        {/* Mobile slide-down menu */}
        {open && (
          <div className="border-t border-border bg-card px-4 pb-4 pt-2 space-y-1 animate-fade-up">
            {navItems.map(({ path, label, icon: Icon }) => {
              const active = location.pathname === path;
              return (
                <Link
                  key={path}
                  to={path}
                  onClick={() => setOpen(false)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-colors duration-200 ${
                    active ? "text-primary bg-primary/5" : "text-muted-foreground"
                  }`}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              );
            })}
            {user && (
              <div className="pt-3 border-t border-border text-sm text-muted-foreground px-4 flex items-center gap-2">
                <div className="w-6 h-6 rounded-full bg-primary/10 flex items-center justify-center">
                  <User className="h-3 w-3 text-primary" />
                </div>
                {user.fullName}
              </div>
            )}
          </div>
        )}
      </nav>

      {/* Mobile bottom tab bar */}
      <div className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-border md:hidden" style={{ boxShadow: '0 -1px 8px rgba(0,0,0,0.04)' }}>
        <div className="flex items-center justify-around h-16 px-2">
          {mobileTabItems.map(({ path, label, icon: Icon }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`flex flex-col items-center gap-0.5 px-2 py-1 text-[10px] font-medium transition-colors duration-200 ${
                  active ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <Icon className={`h-5 w-5 ${active ? "text-primary" : ""}`} />
                {label}
              </Link>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default Navbar;
