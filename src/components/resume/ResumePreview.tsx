import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ResumeTemplate } from "./ResumeTemplate";
import { Eye, Download, Printer, Share2 } from "lucide-react";
import { useState } from "react";
import { Dialog, DialogContent, DialogTrigger } from "@/components/ui/dialog";

interface ResumeData {
  personalInfo: {
    name: string;
    email: string;
    phone: string;
    address: string;
    summary: string;
  };
  experiences: Array<{
    id: string;
    title: string;
    company: string;
    duration: string;
    description: string;
  }>;
  education: Array<{
    id: string;
    degree: string;
    institution: string;
    year: string;
  }>;
  skills: string[];
  achievements: string[];
}

interface ResumePreviewProps {
  data: ResumeData;
  selectedTemplate: 'modern' | 'classic' | 'creative';
  onTemplateChange: (template: 'modern' | 'classic' | 'creative') => void;
}

const templates = [
  { id: 'modern', name: 'Modern', description: 'Clean and professional', color: 'bg-primary' },
  { id: 'classic', name: 'Classic', description: 'Traditional and formal', color: 'bg-secondary' },
  { id: 'creative', name: 'Creative', description: 'Colorful and unique', color: 'bg-success' }
] as const;

export function ResumePreview({ data, selectedTemplate, onTemplateChange }: ResumePreviewProps) {
  const [isFullscreen, setIsFullscreen] = useState(false);

  const handleDownloadPDF = () => {
    // In a real app, this would generate and download a PDF
    const element = document.getElementById('resume-template');
    if (element) {
      window.print();
    }
  };

  const getProgress = () => {
    let total = 0;
    let completed = 0;

    // Personal info (5 fields)
    if (data.personalInfo.name) completed++;
    if (data.personalInfo.email) completed++;
    if (data.personalInfo.phone) completed++;
    if (data.personalInfo.address) completed++;
    if (data.personalInfo.summary) completed++;
    total += 5;

    // Experience
    if (data.experiences.length > 0) {
      completed += 2;
      total += 2;
      data.experiences.forEach(exp => {
        if (exp.title && exp.company && exp.duration && exp.description) {
          completed += 1;
          total += 1;
        } else {
          total += 1;
        }
      });
    } else {
      total += 2;
    }

    // Education
    if (data.education.length > 0) {
      completed += 1;
      total += 1;
      data.education.forEach(edu => {
        if (edu.degree && edu.institution && edu.year) {
          completed += 1;
          total += 1;
        } else {
          total += 1;
        }
      });
    } else {
      total += 1;
    }

    // Skills and achievements
    if (data.skills.length > 0) completed++;
    if (data.achievements.length > 0) completed++;
    total += 2;

    return Math.round((completed / total) * 100);
  };

  return (
    <div className="space-y-6">
      {/* Template Selection */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Choose Template</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {templates.map((template) => (
              <div
                key={template.id}
                className={`p-4 border-2 rounded-lg cursor-pointer transition-all hover:shadow-md ${
                  selectedTemplate === template.id
                    ? 'border-primary bg-primary/5'
                    : 'border-border hover:border-primary/50'
                }`}
                onClick={() => onTemplateChange(template.id)}
              >
                <div className={`w-full h-20 ${template.color} rounded mb-3 opacity-20`} />
                <h3 className="font-semibold">{template.name}</h3>
                <p className="text-sm text-muted-foreground">{template.description}</p>
                {selectedTemplate === template.id && (
                  <Badge className="mt-2">Selected</Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Progress & Actions */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="font-medium">Resume Progress</span>
                <Badge variant="secondary">{getProgress()}% Complete</Badge>
              </div>
              <div className="w-full sm:w-64 bg-muted rounded-full h-2">
                <div 
                  className="bg-primary h-2 rounded-full transition-all duration-500"
                  style={{ width: `${getProgress()}%` }}
                />
              </div>
            </div>
            
            <div className="flex gap-2 flex-wrap">
              <Dialog open={isFullscreen} onOpenChange={setIsFullscreen}>
                <DialogTrigger asChild>
                  <Button variant="outline" size="sm">
                    <Eye className="w-4 h-4 mr-2" />
                    Preview
                  </Button>
                </DialogTrigger>
                <DialogContent className="max-w-6xl max-h-[90vh] overflow-y-auto">
                  <div id="resume-template-fullscreen">
                    <ResumeTemplate data={data} template={selectedTemplate} />
                  </div>
                </DialogContent>
              </Dialog>
              
              <Button variant="outline" size="sm" onClick={handleDownloadPDF}>
                <Download className="w-4 h-4 mr-2" />
                Download PDF
              </Button>
              
              <Button variant="outline" size="sm">
                <Share2 className="w-4 h-4 mr-2" />
                Share
              </Button>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Live Preview */}
      <Card>
        <CardHeader>
          <CardTitle className="text-lg">Live Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-muted/50 p-4 rounded-lg">
            <div 
              id="resume-template" 
              className="transform scale-50 origin-top-left w-[200%] h-[200%] overflow-hidden border border-border rounded-lg"
              style={{ 
                transformOrigin: 'top left',
                transform: 'scale(0.5)'
              }}
            >
              <ResumeTemplate data={data} template={selectedTemplate} />
            </div>
          </div>
          
          <div className="mt-4 text-center">
            <p className="text-sm text-muted-foreground">
              This is a live preview of your resume. Changes appear instantly as you edit.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}