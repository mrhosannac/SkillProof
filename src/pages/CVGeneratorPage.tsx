import { useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useAppContext } from "@/context/AppContext";
import { Button } from "@/components/ui/button";
import { Download, Copy, ArrowRight, CheckCircle2, FileText } from "lucide-react";
import { toast } from "sonner";
import PageTransition from "@/components/PageTransition";
import CVForm from "@/components/cv/CVForm";
import CVPreview from "@/components/cv/CVPreview";
import { createEmptyCVData } from "@/types/cv";
import type { CVData } from "@/types/cv";

const CVGeneratorPage = () => {
  const navigate = useNavigate();
  const { user, setUser } = useAppContext();
  const cvRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const [activeTab, setActiveTab] = useState<"form" | "preview">("form");
  const [cvData, setCvData] = useState<CVData>(() =>
    createEmptyCVData(user?.fullName || "", user?.topSkills || [])
  );

  if (!user) {
    navigate("/onboarding");
    return null;
  }

  const handleCopy = () => {
    const text = cvRef.current?.innerText || "";
    navigator.clipboard.writeText(text);
    setCopied(true);
    toast.success("CV copied to clipboard!");
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = async () => {
    setUser((prev) => (prev ? { ...prev, cvGenerated: true } : prev));
    const element = cvRef.current;
    if (!element) return;

    const html2pdf = (await import("html2pdf.js")).default;
    html2pdf()
      .set({
        margin: [0.394, 0.394, 0.394, 0.394],
        filename: `${user.fullName.replace(/\s+/g, "_")}_CV.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true },
        jsPDF: { unit: "in", format: "a4", orientation: "portrait" },
      })
      .from(element)
      .save();
    toast.success("CV downloading as PDF!");
  };

  return (
    <PageTransition>
      <div className="min-h-screen px-4 py-6">
        <div className="container max-w-7xl">
          {/* Header */}
          <div className="text-center mb-8">
            <div className="inline-flex items-center gap-2 mb-2">
              <FileText className="h-6 w-6 text-primary" />
              <h1 className="text-2xl font-bold text-foreground">CV Builder</h1>
            </div>
            <p className="text-sm text-muted-foreground">
              Tailored for <span className="font-semibold text-primary">{user.fieldOfInterest}</span> professionals
            </p>
          </div>

          {/* Mobile tab toggle */}
          <div className="flex lg:hidden mb-4 bg-muted rounded-xl p-1">
            <button
              className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                activeTab === "form" ? "bg-card text-foreground" : "text-muted-foreground"
              }`}
              style={activeTab === "form" ? { boxShadow: '0 1px 4px rgba(0,0,0,0.06)' } : {}}
              onClick={() => setActiveTab("form")}
            >
              Edit
            </button>
            <button
              className={`flex-1 py-2.5 text-sm font-medium rounded-lg transition-all duration-200 ${
                activeTab === "preview" ? "bg-card text-foreground" : "text-muted-foreground"
              }`}
              style={activeTab === "preview" ? { boxShadow: '0 1px 4px rgba(0,0,0,0.06)' } : {}}
              onClick={() => setActiveTab("preview")}
            >
              Preview
            </button>
          </div>

          {/* Desktop: side-by-side / Mobile: tabbed */}
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr] gap-6">
            {/* Form */}
            <div className={`${activeTab === "form" ? "block" : "hidden"} lg:block min-w-0`}>
              <CVForm data={cvData} field={user.fieldOfInterest} onChange={setCvData} />
            </div>

            {/* Preview – scaled to fit column */}
            <div className={`${activeTab === "preview" ? "block" : "hidden"} lg:block min-w-0 overflow-hidden`}>
              <div className="sticky top-20">
                <div className="origin-top-left" style={{ transform: 'scale(0.68)', width: 794, marginBottom: 'calc(-1123px * (1 - 0.68))' }}>
                  <CVPreview data={cvData} field={user.fieldOfInterest} previewRef={cvRef} />
                </div>

                {/* Action buttons */}
                <div className="flex gap-3 mt-4">
                  <Button className="flex-1 gradient-primary text-primary-foreground" onClick={handleDownload}>
                    <Download className="mr-2 h-4 w-4" /> Download PDF
                  </Button>
                  <Button variant="outline" className="flex-1" onClick={handleCopy}>
                    {copied ? <CheckCircle2 className="mr-2 h-4 w-4" /> : <Copy className="mr-2 h-4 w-4" />}
                    {copied ? "Copied!" : "Copy Text"}
                  </Button>
                </div>

                <Button variant="outline" className="w-full mt-3" onClick={() => navigate("/interview")}>
                  Continue to Mock Interview <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default CVGeneratorPage;
