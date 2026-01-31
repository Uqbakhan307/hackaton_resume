import { Plus, FolderOpen, Sparkles, FileText, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCurrentUser, getUserResumes } from "@/lib/auth";

interface DashboardHomeProps {
  onNavigate: (view: string) => void;
}

const DashboardHome = ({ onNavigate }: DashboardHomeProps) => {
  const user = getCurrentUser();
  const resumes = user ? getUserResumes(user.id) : [];

  const stats = [
    { label: "Total Resumes", value: resumes.length, icon: FileText, color: "from-pink-500 to-purple-500" },
    { label: "Last Updated", value: resumes.length > 0 ? "Today" : "N/A", icon: TrendingUp, color: "from-cyan-500 to-blue-500" },
  ];

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Welcome Section */}
        <div className="text-center mb-12 animate-fade-in">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 text-muted-foreground text-sm mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            Welcome back to your dashboard
          </div>
          <h1 className="text-4xl md:text-5xl font-bold mb-4">
            Hello, <span className="gradient-text">{user?.name || "User"}</span>!
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Create professional resumes that stand out. Start building your career story today.
          </p>
        </div>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-12 animate-slide-up" style={{ animationDelay: "0.1s" }}>
          {stats.map((stat, index) => (
            <div 
              key={index}
              className="gradient-border card-glow p-6 rounded-xl bg-card"
            >
              <div className="flex items-center gap-4">
                <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${stat.color} flex items-center justify-center`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-foreground">{stat.value}</p>
                  <p className="text-sm text-muted-foreground">{stat.label}</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Action Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-slide-up" style={{ animationDelay: "0.2s" }}>
          {/* Create Resume Card */}
          <div 
            className="gradient-border card-glow p-8 rounded-2xl bg-card cursor-pointer group"
            onClick={() => onNavigate("create")}
          >
            <div className="w-16 h-16 rounded-2xl btn-gradient flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <Plus className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-3 text-foreground">Create Resume</h2>
            <p className="text-muted-foreground mb-6">
              Build a new professional resume with our easy-to-use form. Add your skills, experience, and make it shine.
            </p>
            <Button className="btn-gradient w-full py-6 text-lg font-semibold">
              <Plus className="w-5 h-5 mr-2" />
              Start Creating
            </Button>
          </div>

          {/* View Resumes Card */}
          <div 
            className="gradient-border card-glow p-8 rounded-2xl bg-card cursor-pointer group"
            onClick={() => onNavigate("view")}
          >
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
              <FolderOpen className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-2xl font-bold mb-3 text-foreground">View My Resumes</h2>
            <p className="text-muted-foreground mb-6">
              Access, edit, or delete your saved resumes. Manage your professional documents all in one place.
            </p>
            <Button variant="outline" className="w-full py-6 text-lg font-semibold border-accent text-accent hover:bg-accent hover:text-accent-foreground">
              <FolderOpen className="w-5 h-5 mr-2" />
              View {resumes.length} Resume{resumes.length !== 1 ? "s" : ""}
            </Button>
          </div>
        </div>

        {/* Quick Tips */}
        <div className="mt-12 p-6 rounded-xl bg-secondary/30 border border-border animate-slide-up" style={{ animationDelay: "0.3s" }}>
          <h3 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-primary" />
            Quick Tips
          </h3>
          <ul className="space-y-2 text-muted-foreground">
            <li>• Keep your resume concise and focused on relevant experience</li>
            <li>• Use action verbs to describe your achievements</li>
            <li>• Customize each resume for the specific job you're applying for</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
