import { useState } from "react";
import { ArrowLeft, Edit2, Trash2, FileText, Plus, AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { getCurrentUser, getUserResumes, deleteResume, Resume } from "@/lib/auth";
import { toast } from "sonner";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

interface ViewResumesProps {
  onNavigate: (view: string) => void;
  onEdit: (id: string) => void;
}

const ViewResumes = ({ onNavigate, onEdit }: ViewResumesProps) => {
  const user = getCurrentUser();
  const [resumes, setResumes] = useState<Resume[]>(user ? getUserResumes(user.id) : []);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const handleDelete = (id: string) => {
    const success = deleteResume(id);
    if (success) {
      setResumes(prev => prev.filter(r => r.id !== id));
      toast.success("Resume deleted successfully");
    } else {
      toast.error("Failed to delete resume");
    }
    setDeleteId(null);
  };

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString("en-US", {
      month: "short",
      day: "numeric",
      year: "numeric"
    });
  };

  const truncateText = (text: string, maxLength: number) => {
    if (text.length <= maxLength) return text;
    return text.slice(0, maxLength) + "...";
  };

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
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold mb-2">My Resumes</h1>
              <p className="text-muted-foreground">
                {resumes.length} resume{resumes.length !== 1 ? "s" : ""} saved
              </p>
            </div>
            <Button
              className="btn-gradient"
              onClick={() => onNavigate("create")}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create New
            </Button>
          </div>
        </div>

        {/* Resume Grid */}
        {resumes.length === 0 ? (
          <div className="text-center py-16 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-secondary/50 flex items-center justify-center mx-auto mb-6">
              <FileText className="w-10 h-10 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-semibold mb-3">No Resumes Yet</h2>
            <p className="text-muted-foreground mb-6 max-w-md mx-auto">
              You haven't created any resumes yet. Start building your professional resume now!
            </p>
            <Button
              className="btn-gradient"
              onClick={() => onNavigate("create")}
            >
              <Plus className="w-4 h-4 mr-2" />
              Create Your First Resume
            </Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {resumes.map((resume, index) => (
              <div
                key={resume.id}
                className="gradient-border card-glow p-6 rounded-2xl bg-card animate-slide-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                {/* Card Header */}
                <div className="flex items-start gap-4 mb-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-pink-500 to-purple-500 flex items-center justify-center flex-shrink-0">
                    <FileText className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-foreground truncate">
                      {resume.title}
                    </h3>
                    <p className="text-sm text-accent font-medium">
                      {resume.jobTitle}
                    </p>
                  </div>
                </div>

                {/* Skills Preview */}
                <div className="mb-4">
                  <p className="text-xs text-muted-foreground uppercase tracking-wider mb-2">Skills</p>
                  <div className="flex flex-wrap gap-2">
                    {resume.skills.split(",").slice(0, 3).map((skill, i) => (
                      <span
                        key={i}
                        className="px-2 py-1 text-xs rounded-full bg-secondary text-muted-foreground"
                      >
                        {skill.trim()}
                      </span>
                    ))}
                    {resume.skills.split(",").length > 3 && (
                      <span className="px-2 py-1 text-xs rounded-full bg-secondary text-muted-foreground">
                        +{resume.skills.split(",").length - 3} more
                      </span>
                    )}
                  </div>
                </div>

                {/* Summary Preview */}
                <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                  {truncateText(resume.summary, 100)}
                </p>

                {/* Date */}
                <p className="text-xs text-muted-foreground mb-4">
                  Updated: {formatDate(resume.updatedAt)}
                </p>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-accent text-accent hover:bg-accent hover:text-accent-foreground"
                    onClick={() => onEdit(resume.id)}
                  >
                    <Edit2 className="w-4 h-4 mr-2" />
                    Edit
                  </Button>
                  <Button
                    variant="outline"
                    size="sm"
                    className="flex-1 border-destructive text-destructive hover:bg-destructive hover:text-destructive-foreground"
                    onClick={() => setDeleteId(resume.id)}
                  >
                    <Trash2 className="w-4 h-4 mr-2" />
                    Delete
                  </Button>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Delete Confirmation Dialog */}
        <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
          <AlertDialogContent className="bg-card border-border">
            <AlertDialogHeader>
              <AlertDialogTitle className="flex items-center gap-2">
                <AlertTriangle className="w-5 h-5 text-destructive" />
                Delete Resume?
              </AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. This will permanently delete your resume from storage.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="border-border">Cancel</AlertDialogCancel>
              <AlertDialogAction
                className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                onClick={() => deleteId && handleDelete(deleteId)}
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>
    </div>
  );
};

export default ViewResumes;
