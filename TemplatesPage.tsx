import { ArrowLeft, Layout, Star, Download } from "lucide-react";
import { Button } from "@/components/ui/button";

interface TemplatesPageProps {
  onNavigate: (view: string) => void;
}

const templates = [
  {
    id: 1,
    name: "Professional Classic",
    description: "Clean and traditional design perfect for corporate roles",
    color: "from-blue-500 to-indigo-600",
    popular: true
  },
  {
    id: 2,
    name: "Creative Modern",
    description: "Bold and eye-catching for creative professionals",
    color: "from-pink-500 to-purple-600",
    popular: false
  },
  {
    id: 3,
    name: "Minimalist",
    description: "Simple and elegant design that focuses on content",
    color: "from-gray-600 to-gray-800",
    popular: true
  },
  {
    id: 4,
    name: "Tech Forward",
    description: "Modern design for developers and tech professionals",
    color: "from-cyan-500 to-blue-600",
    popular: false
  },
  {
    id: 5,
    name: "Executive",
    description: "Sophisticated template for senior positions",
    color: "from-amber-500 to-orange-600",
    popular: false
  },
  {
    id: 6,
    name: "Fresh Graduate",
    description: "Perfect for entry-level positions and students",
    color: "from-green-500 to-emerald-600",
    popular: true
  }
];

const TemplatesPage = ({ onNavigate }: TemplatesPageProps) => {
  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <Button
            variant="ghost"
            onClick={() => onNavigate("home")}
            className="mb-4 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold mb-2">
              Explore <span className="gradient-text">Templates</span>
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose from our collection of professionally designed resume templates.
              More templates coming soon!
            </p>
          </div>
        </div>

        {/* Template Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {templates.map((template, index) => (
            <div
              key={template.id}
              className="gradient-border card-glow rounded-2xl bg-card overflow-hidden animate-slide-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              {/* Template Preview */}
              <div className={`h-40 bg-gradient-to-br ${template.color} relative flex items-center justify-center`}>
                <Layout className="w-16 h-16 text-white/30" />
                {template.popular && (
                  <div className="absolute top-3 right-3 flex items-center gap-1 px-2 py-1 rounded-full bg-black/30 text-white text-xs">
                    <Star className="w-3 h-3 fill-current" />
                    Popular
                  </div>
                )}
              </div>

              {/* Template Info */}
              <div className="p-6">
                <h3 className="text-lg font-semibold text-foreground mb-2">
                  {template.name}
                </h3>
                <p className="text-sm text-muted-foreground mb-4">
                  {template.description}
                </p>
                <Button
                  variant="outline"
                  className="w-full border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                  disabled
                >
                  <Download className="w-4 h-4 mr-2" />
                  Coming Soon
                </Button>
              </div>
            </div>
          ))}
        </div>

        {/* Info Banner */}
        <div className="mt-12 p-6 rounded-xl bg-secondary/30 border border-border text-center animate-fade-in">
          <h3 className="text-lg font-semibold mb-2">Template Feature Coming Soon!</h3>
          <p className="text-muted-foreground">
            We're working on bringing you beautiful, professional resume templates.
            Stay tuned for updates!
          </p>
        </div>
      </div>
    </div>
  );
};

export default TemplatesPage;
