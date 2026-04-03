import { useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "@/context/AuthContext";
import { useAppContext } from "@/context/AppContext";
import { Menu, X, Shield, Home, ClipboardList, Brain, BarChart3, FileText, MessageSquare, LayoutDashboard, LogIn, LogOut, UserPlus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { toast } from "sonner";

const navItems = [
  { path: "/", label: "Home", icon: Home },
  { path: "/onboarding", label: "Onboarding", icon: ClipboardList, auth: true },
  { path: "/quiz", label: "Quiz", icon: Brain, auth: true },
  { path: "/results", label: "Results", icon: BarChart3, auth: true },
  { path: "/cv", label: "CV", icon: FileText, auth: true },
  { path: "/interview", label: "Interview", icon: MessageSquare, auth: true },
  { path: "/dashboard", label: "Dashboard", icon: LayoutDashboard, auth: true },
];

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user: authUser, signOut } = useAuth();
  const { user } = useAppContext();

  const handleLogout = async () => {
    await signOut();
    toast.success("Logged out successfully");
    navigate("/");
    setOpen(false);
  };

  const visibleItems = navItems.filter((item) => !item.auth || authUser);

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-14 items-center justify-between">
        <Link to="/" className="flex items-center gap-2 font-bold text-lg text-primary" onClick={() => setOpen(false)}>
          <Shield className="h-6 w-6" />
          <span>SkillProof</span>
        </Link>

        <div className="hidden md:flex items-center gap-1">
          {visibleItems.map(({ path, label, icon: Icon }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-md text-sm font-medium transition-transform duration-200 ease-out hover:scale-105 ${
                  active ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            );
          })}
        </div>

        <div className="hidden md:flex items-center gap-2">
          {authUser ? (
            <>
              <span className="text-xs font-medium text-muted-foreground truncate max-w-[120px]">
                {user?.fullName || authUser.email}
              </span>
              <Button variant="ghost" size="sm" onClick={handleLogout} className="text-muted-foreground">
                <LogOut className="h-4 w-4 mr-1" />
                Logout
              </Button>
            </>
          ) : (
            <>
              <Link to="/login">
                <Button variant="ghost" size="sm"><LogIn className="h-4 w-4 mr-1" />Login</Button>
              </Link>
              <Link to="/signup">
                <Button size="sm" className="gradient-primary text-primary-foreground"><UserPlus className="h-4 w-4 mr-1" />Sign Up</Button>
              </Link>
            </>
          )}
        </div>

        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(!open)}>
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {open && (
        <div className="md:hidden border-t border-border bg-background px-4 pb-4 pt-2 space-y-1 animate-fade-up">
          {visibleItems.map(({ path, label, icon: Icon }) => {
            const active = location.pathname === path;
            return (
              <Link
                key={path}
                to={path}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-2 px-3 py-2.5 rounded-md text-sm font-medium transition-transform duration-200 ease-out hover:scale-105 ${
                  active ? "text-primary" : "text-muted-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            );
          })}
          <div className="pt-2 border-t border-border">
            {authUser ? (
              <>
                <p className="text-xs text-muted-foreground px-3 mb-2">
                  Signed in as <strong>{user?.fullName || authUser.email}</strong>
                </p>
                <Button variant="ghost" size="sm" className="w-full justify-start text-muted-foreground" onClick={handleLogout}>
                  <LogOut className="h-4 w-4 mr-2" />Logout
                </Button>
              </>
            ) : (
              <div className="flex gap-2">
                <Link to="/login" className="flex-1" onClick={() => setOpen(false)}>
                  <Button variant="outline" size="sm" className="w-full">Login</Button>
                </Link>
                <Link to="/signup" className="flex-1" onClick={() => setOpen(false)}>
                  <Button size="sm" className="w-full gradient-primary text-primary-foreground">Sign Up</Button>
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
