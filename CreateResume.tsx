import { useState, useEffect } from "react";
import { ArrowLeft, Save, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { getCurrentUser, createResume, updateResume, getResumeById, Resume } from "@/lib/auth";
import { toast } from "sonner";

interface CreateResumeProps {
  onNavigate: (view: string) => void;
  editId?: string | null;
  onClearEdit?: () => void;
}

interface FormData {
  title: string;
  jobTitle: string;
  skills: string;
  summary: string;
}

interface FormErrors {
  title?: string;
  jobTitle?: string;
  skills?: string;
  summary?: string;
}

const CreateResume = ({ onNavigate, editId, onClearEdit }: CreateResumeProps) => {
  const [formData, setFormData] = useState<FormData>({
    title: "",
    jobTitle: "",
    skills: "",
    summary: ""
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);

  useEffect(() => {
    if (editId) {
      const resume = getResumeById(editId);
      if (resume) {
        setFormData({
          title: resume.title,
          jobTitle: resume.jobTitle,
          skills: resume.skills,
          summary: resume.summary
        });
        setIsEditing(true);
      }
    } else {
      setFormData({ title: "", jobTitle: "", skills: "", summary: "" });
      setIsEditing(false);
    }
  }, [editId]);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.title.trim()) {
      newErrors.title = "Resume title is required";
    } else if (formData.title.length > 100) {
      newErrors.title = "Title must be less than 100 characters";
    }

    if (!formData.jobTitle.trim()) {
      newErrors.jobTitle = "Job title is required";
    } else if (formData.jobTitle.length > 100) {
      newErrors.jobTitle = "Job title must be less than 100 characters";
    }

    if (!formData.skills.trim()) {
      newErrors.skills = "Skills are required";
    } else if (formData.skills.length > 500) {
      newErrors.skills = "Skills must be less than 500 characters";
    }

    if (!formData.summary.trim()) {
      newErrors.summary = "Summary is required";
    } else if (formData.summary.length > 1000) {
      newErrors.summary = "Summary must be less than 1000 characters";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (field: keyof FormData, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!validateForm()) return;

    const user = getCurrentUser();
    if (!user) {
      toast.error("Please login to continue");
      return;
    }

    setIsSubmitting(true);

    // Simulate a slight delay for better UX
    await new Promise(resolve => setTimeout(resolve, 500));

    try {
      if (isEditing && editId) {
        updateResume(editId, {
          title: formData.title.trim(),
          jobTitle: formData.jobTitle.trim(),
          skills: formData.skills.trim(),
          summary: formData.summary.trim()
        });
        toast.success("Resume updated successfully!");
      } else {
        createResume(
          user.id,
          formData.title.trim(),
          formData.jobTitle.trim(),
          formData.skills.trim(),
          formData.summary.trim()
        );
        toast.success("Resume created successfully!");
      }

      setFormData({ title: "", jobTitle: "", skills: "", summary: "" });
      onClearEdit?.();
      onNavigate("view");
    } catch {
      toast.error("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleBack = () => {
    onClearEdit?.();
    onNavigate("home");
  };

  return (
    <div className="min-h-screen pt-20 pb-12 px-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8 animate-fade-in">
          <Button
            variant="ghost"
            onClick={handleBack}
            className="mb-4 text-muted-foreground hover:text-foreground"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Dashboard
          </Button>
          <h1 className="text-3xl md:text-4xl font-bold mb-2">
            {isEditing ? "Edit Resume" : "Create New Resume"}
          </h1>
          <p className="text-muted-foreground">
            {isEditing 
              ? "Update your resume details below"
              : "Fill in the details below to create your professional resume"
            }
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-6 animate-slide-up">
          <div className="gradient-border card-glow p-6 md:p-8 rounded-2xl bg-card space-y-6">
            {/* Resume Title */}
            <div className="space-y-2">
              <Label htmlFor="title" className="text-foreground font-medium">
                Resume Title <span className="text-destructive">*</span>
              </Label>
              <Input
                id="title"
                placeholder="e.g., Software Developer Resume"
                value={formData.title}
                onChange={(e) => handleChange("title", e.target.value)}
                className={`bg-input border-border input-glow ${errors.title ? "border-destructive" : ""}`}
              />
              {errors.title && (
                <p className="text-sm text-destructive">{errors.title}</p>
              )}
            </div>

            {/* Job Title */}
            <div className="space-y-2">
              <Label htmlFor="jobTitle" className="text-foreground font-medium">
                Job Title <span className="text-destructive">*</span>
              </Label>
              <Input
                id="jobTitle"
                placeholder="e.g., Full Stack Developer"
                value={formData.jobTitle}
                onChange={(e) => handleChange("jobTitle", e.target.value)}
                className={`bg-input border-border input-glow ${errors.jobTitle ? "border-destructive" : ""}`}
              />
              {errors.jobTitle && (
                <p className="text-sm text-destructive">{errors.jobTitle}</p>
              )}
            </div>

            {/* Skills */}
            <div className="space-y-2">
              <Label htmlFor="skills" className="text-foreground font-medium">
                Skills <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="skills"
                placeholder="e.g., JavaScript, React, Node.js, Python, SQL..."
                value={formData.skills}
                onChange={(e) => handleChange("skills", e.target.value)}
                rows={3}
                className={`bg-input border-border input-glow resize-none ${errors.skills ? "border-destructive" : ""}`}
              />
              <p className="text-xs text-muted-foreground">Separate skills with commas</p>
              {errors.skills && (
                <p className="text-sm text-destructive">{errors.skills}</p>
              )}
            </div>

            {/* Summary */}
            <div className="space-y-2">
              <Label htmlFor="summary" className="text-foreground font-medium">
                About Me / Summary <span className="text-destructive">*</span>
              </Label>
              <Textarea
                id="summary"
                placeholder="Write a brief summary about yourself, your experience, and career goals..."
                value={formData.summary}
                onChange={(e) => handleChange("summary", e.target.value)}
                rows={5}
                className={`bg-input border-border input-glow resize-none ${errors.summary ? "border-destructive" : ""}`}
              />
              {errors.summary && (
                <p className="text-sm text-destructive">{errors.summary}</p>
              )}
            </div>
          </div>

          {/* Submit Button */}
          <Button
            type="submit"
            disabled={isSubmitting}
            className="btn-gradient w-full py-6 text-lg font-semibold"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                {isEditing ? "Updating..." : "Creating..."}
              </>
            ) : (
              <>
                <Save className="w-5 h-5 mr-2" />
                {isEditing ? "Update Resume" : "Save Resume"}
              </>
            )}
          </Button>
        </form>
      </div>
    </div>
  );
};

export default CreateResume;
