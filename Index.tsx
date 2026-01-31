import { useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import { FileText, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { isAuthenticated } from "@/lib/auth";

const features = [
  "Create professional resumes in minutes",
  "Save and manage multiple resumes",
  "Easy-to-use form interface",
  "Secure local storage",
  "Edit and update anytime"
];

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    if (isAuthenticated()) {
      navigate("/dashboard");
    }
  }, [navigate]);

  return (
    <div className="min-h-screen flex flex-col">
      {/* Navbar */}
      <nav className="nav-glass fixed top-0 left-0 right-0 z-50 px-4 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl btn-gradient flex items-center justify-center">
              <FileText className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-bold gradient-text">ResumeBuilder</span>
          </div>
          <div className="flex items-center gap-3">
            <Link to="/login">
              <Button variant="ghost" className="text-muted-foreground hover:text-foreground">
                Sign In
              </Button>
            </Link>
            <Link to="/signup">
              <Button className="btn-gradient">
                Get Started
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center px-4 pt-20 pb-12">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/50 text-muted-foreground text-sm mb-8 animate-fade-in">
            <Sparkles className="w-4 h-4 text-primary" />
            Build your career with confidence
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6 animate-slide-up">
            Create <span className="gradient-text">Professional</span>
            <br />
            Resumes in Minutes
          </h1>

          {/* Subheading */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-slide-up" style={{ animationDelay: "0.1s" }}>
            Build, manage, and perfect your resume with our intuitive dashboard.
            Stand out from the crowd and land your dream job.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16 animate-slide-up" style={{ animationDelay: "0.2s" }}>
            <Link to="/signup">
              <Button className="btn-gradient px-8 py-6 text-lg font-semibold">
                Start Building Free
                <ArrowRight className="w-5 h-5 ml-2" />
              </Button>
            </Link>
            <Link to="/login">
              <Button variant="outline" className="px-8 py-6 text-lg font-semibold border-accent text-accent hover:bg-accent hover:text-accent-foreground">
                Sign In
              </Button>
            </Link>
          </div>

          {/* Features List */}
          <div className="gradient-border card-glow p-8 rounded-2xl bg-card inline-block animate-slide-up" style={{ animationDelay: "0.3s" }}>
            <h3 className="text-lg font-semibold mb-4 text-foreground">Why Choose ResumeBuilder?</h3>
            <ul className="space-y-3 text-left">
              {features.map((feature, index) => (
                <li key={index} className="flex items-center gap-3 text-muted-foreground">
                  <CheckCircle2 className="w-5 h-5 text-accent flex-shrink-0" />
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-6 px-4">
        <div className="max-w-7xl mx-auto text-center text-sm text-muted-foreground">
          <p>© 2026 ResumeBuilder. Built with ❤️ for your career success.</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
