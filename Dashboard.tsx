import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import Navbar from "@/components/Navbar";
import DashboardHome from "@/components/DashboardHome";
import CreateResume from "@/components/CreateResume";
import ViewResumes from "@/components/ViewResumes";
import TemplatesPage from "@/components/TemplatesPage";
import { isAuthenticated } from "@/lib/auth";

type View = "home" | "create" | "view" | "templates";

const Dashboard = () => {
  const navigate = useNavigate();
  const [currentView, setCurrentView] = useState<View>("home");
  const [editId, setEditId] = useState<string | null>(null);

  useEffect(() => {
    if (!isAuthenticated()) {
      navigate("/login");
    }
  }, [navigate]);

  const handleNavigate = (view: string) => {
    setCurrentView(view as View);
    if (view !== "create") {
      setEditId(null);
    }
  };

  const handleEdit = (id: string) => {
    setEditId(id);
    setCurrentView("create");
  };

  const handleClearEdit = () => {
    setEditId(null);
  };

  const renderView = () => {
    switch (currentView) {
      case "home":
        return <DashboardHome onNavigate={handleNavigate} />;
      case "create":
        return (
          <CreateResume 
            onNavigate={handleNavigate} 
            editId={editId}
            onClearEdit={handleClearEdit}
          />
        );
      case "view":
        return <ViewResumes onNavigate={handleNavigate} onEdit={handleEdit} />;
      case "templates":
        return <TemplatesPage onNavigate={handleNavigate} />;
      default:
        return <DashboardHome onNavigate={handleNavigate} />;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar onNavigate={handleNavigate} />
      {renderView()}
    </div>
  );
};

export default Dashboard;
