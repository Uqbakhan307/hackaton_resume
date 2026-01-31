import { FileText, LogOut, Layout } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCurrentUser, logoutUser } from "@/lib/auth";
import { useNavigate } from "react-router-dom";

interface NavbarProps {
  onNavigate?: (view: string) => void;
}

const Navbar = ({ onNavigate }: NavbarProps) => {
  const navigate = useNavigate();
  const user = getCurrentUser();

  const handleLogout = () => {
    logoutUser();
    navigate("/login");
  };

  return (
    <nav className="nav-glass fixed top-0 left-0 right-0 z-50 px-4 py-3">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo */}
        <div 
          className="flex items-center gap-2 cursor-pointer"
          onClick={() => onNavigate?.("home")}
        >
          <div className="w-10 h-10 rounded-xl btn-gradient flex items-center justify-center">
            <FileText className="w-5 h-5 text-white" />
          </div>
          <span className="text-xl font-bold gradient-text hidden sm:block">
            ResumeBuilder
          </span>
        </div>

        {/* Center Actions */}
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            className="text-muted-foreground hover:text-foreground hover:bg-secondary/50"
            onClick={() => onNavigate?.("templates")}
          >
            <Layout className="w-4 h-4 mr-2" />
            <span className="hidden sm:inline">Explore Templates</span>
            <span className="sm:hidden">Templates</span>
          </Button>
        </div>

        {/* Right Side */}
        <div className="flex items-center gap-4">
          {user && (
            <span className="text-sm text-muted-foreground hidden md:block">
              Welcome, <span className="text-foreground font-medium">{user.name}</span>
            </span>
          )}
          <Button
            variant="outline"
            size="sm"
            onClick={handleLogout}
            className="border-destructive/50 text-destructive hover:bg-destructive hover:text-destructive-foreground"
          >
            <LogOut className="w-4 h-4 mr-2" />
            Logout
          </Button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
