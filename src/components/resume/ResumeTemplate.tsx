import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Mail, Phone, MapPin, Calendar } from "lucide-react";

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

interface ResumeTemplateProps {
  data: ResumeData;
  template: 'modern' | 'classic' | 'creative';
}

export function ResumeTemplate({ data, template }: ResumeTemplateProps) {
  if (template === 'modern') {
    return <ModernTemplate data={data} />;
  }
  if (template === 'creative') {
    return <CreativeTemplate data={data} />;
  }
  return <ClassicTemplate data={data} />;
}

function ModernTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="bg-card text-card-foreground p-8 max-w-4xl mx-auto shadow-lg min-h-[1123px]" style={{ aspectRatio: '8.5/11' }}>
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-primary mb-2">{data.personalInfo.name || 'Your Name'}</h1>
        <div className="flex flex-wrap gap-4 text-sm text-muted-foreground mb-4">
          {data.personalInfo.email && (
            <div className="flex items-center gap-1">
              <Mail className="w-4 h-4" />
              {data.personalInfo.email}
            </div>
          )}
          {data.personalInfo.phone && (
            <div className="flex items-center gap-1">
              <Phone className="w-4 h-4" />
              {data.personalInfo.phone}
            </div>
          )}
          {data.personalInfo.address && (
            <div className="flex items-center gap-1">
              <MapPin className="w-4 h-4" />
              {data.personalInfo.address}
            </div>
          )}
        </div>
        {data.personalInfo.summary && (
          <p className="text-muted-foreground leading-relaxed">{data.personalInfo.summary}</p>
        )}
      </div>

      <div className="grid grid-cols-3 gap-8">
        <div className="col-span-2 space-y-6">
          {/* Experience */}
          {data.experiences.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold text-primary mb-4 border-b border-border pb-2">
                Professional Experience
              </h2>
              <div className="space-y-4">
                {data.experiences.map((exp) => (
                  <div key={exp.id}>
                    <h3 className="font-semibold text-lg">{exp.title}</h3>
                    <div className="flex justify-between items-center text-sm text-muted-foreground mb-2">
                      <span className="font-medium text-secondary">{exp.company}</span>
                      <span>{exp.duration}</span>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {data.education.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold text-primary mb-4 border-b border-border pb-2">
                Education
              </h2>
              <div className="space-y-3">
                {data.education.map((edu) => (
                  <div key={edu.id}>
                    <h3 className="font-semibold">{edu.degree}</h3>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span className="text-secondary">{edu.institution}</span>
                      <span>{edu.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        <div className="space-y-6">
          {/* Skills */}
          {data.skills.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Skills</h2>
              <div className="flex flex-wrap gap-2">
                {data.skills.map((skill, index) => (
                  <Badge key={index} variant="secondary" className="text-xs">
                    {skill}
                  </Badge>
                ))}
              </div>
            </section>
          )}

          {/* Achievements */}
          {data.achievements.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold text-primary mb-4">Achievements</h2>
              <ul className="space-y-2 text-sm">
                {data.achievements.map((achievement, index) => (
                  <li key={index} className="text-muted-foreground">
                    • {achievement}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}

function ClassicTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="bg-card text-card-foreground p-8 max-w-4xl mx-auto shadow-lg min-h-[1123px]" style={{ aspectRatio: '8.5/11' }}>
      {/* Header */}
      <div className="text-center mb-8 border-b border-border pb-6">
        <h1 className="text-3xl font-bold mb-2">{data.personalInfo.name || 'Your Name'}</h1>
        <div className="flex justify-center gap-4 text-sm text-muted-foreground flex-wrap">
          {data.personalInfo.email && <span>{data.personalInfo.email}</span>}
          {data.personalInfo.phone && <span>•</span>}
          {data.personalInfo.phone && <span>{data.personalInfo.phone}</span>}
          {data.personalInfo.address && <span>•</span>}
          {data.personalInfo.address && <span>{data.personalInfo.address}</span>}
        </div>
      </div>

      {/* Summary */}
      {data.personalInfo.summary && (
        <section className="mb-6">
          <h2 className="text-lg font-semibold mb-3 text-center">Professional Summary</h2>
          <p className="text-muted-foreground leading-relaxed text-center">{data.personalInfo.summary}</p>
        </section>
      )}

      {/* Experience */}
      {data.experiences.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-semibold mb-4 text-center border-b border-border pb-2">
            Work Experience
          </h2>
          <div className="space-y-4">
            {data.experiences.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-semibold">{exp.title}</h3>
                    <p className="text-muted-foreground">{exp.company}</p>
                  </div>
                  <span className="text-sm text-muted-foreground">{exp.duration}</span>
                </div>
                <p className="text-sm mt-2 leading-relaxed">{exp.description}</p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {data.education.length > 0 && (
        <section className="mb-6">
          <h2 className="text-lg font-semibold mb-4 text-center border-b border-border pb-2">
            Education
          </h2>
          <div className="space-y-3">
            {data.education.map((edu) => (
              <div key={edu.id} className="flex justify-between items-start">
                <div>
                  <h3 className="font-semibold">{edu.degree}</h3>
                  <p className="text-muted-foreground">{edu.institution}</p>
                </div>
                <span className="text-sm text-muted-foreground">{edu.year}</span>
              </div>
            ))}
          </div>
        </section>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Skills */}
        {data.skills.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold mb-3 text-center">Skills</h2>
            <div className="text-sm">
              {data.skills.join(' • ')}
            </div>
          </section>
        )}

        {/* Achievements */}
        {data.achievements.length > 0 && (
          <section>
            <h2 className="text-lg font-semibold mb-3 text-center">Achievements</h2>
            <ul className="space-y-1 text-sm">
              {data.achievements.map((achievement, index) => (
                <li key={index}>• {achievement}</li>
              ))}
            </ul>
          </section>
        )}
      </div>
    </div>
  );
}

function CreativeTemplate({ data }: { data: ResumeData }) {
  return (
    <div className="bg-gradient-to-br from-card to-accent/10 text-card-foreground p-8 max-w-4xl mx-auto shadow-lg min-h-[1123px]" style={{ aspectRatio: '8.5/11' }}>
      <div className="grid grid-cols-3 gap-8 h-full">
        {/* Left Sidebar */}
        <div className="bg-primary/5 p-6 rounded-lg">
          <div className="mb-6">
            <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mb-4 mx-auto">
              <span className="text-2xl font-bold text-primary-foreground">
                {data.personalInfo.name ? data.personalInfo.name.split(' ').map(n => n[0]).join('') : 'YN'}
              </span>
            </div>
            <h1 className="text-xl font-bold text-center mb-2">{data.personalInfo.name || 'Your Name'}</h1>
          </div>

          {/* Contact */}
          <div className="mb-6">
            <h2 className="font-semibold text-primary mb-3">Contact</h2>
            <div className="space-y-2 text-sm">
              {data.personalInfo.email && (
                <div className="flex items-center gap-2">
                  <Mail className="w-4 h-4 text-primary" />
                  <span className="break-all">{data.personalInfo.email}</span>
                </div>
              )}
              {data.personalInfo.phone && (
                <div className="flex items-center gap-2">
                  <Phone className="w-4 h-4 text-primary" />
                  <span>{data.personalInfo.phone}</span>
                </div>
              )}
              {data.personalInfo.address && (
                <div className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-primary" />
                  <span>{data.personalInfo.address}</span>
                </div>
              )}
            </div>
          </div>

          {/* Skills */}
          {data.skills.length > 0 && (
            <div className="mb-6">
              <h2 className="font-semibold text-primary mb-3">Skills</h2>
              <div className="flex flex-wrap gap-1">
                {data.skills.map((skill, index) => (
                  <Badge key={index} variant="outline" className="text-xs border-primary/20">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          {/* Achievements */}
          {data.achievements.length > 0 && (
            <div>
              <h2 className="font-semibold text-primary mb-3">Achievements</h2>
              <ul className="space-y-1 text-xs">
                {data.achievements.map((achievement, index) => (
                  <li key={index} className="text-muted-foreground">
                    • {achievement}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        {/* Main Content */}
        <div className="col-span-2 space-y-6">
          {/* Summary */}
          {data.personalInfo.summary && (
            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">About Me</h2>
              <p className="text-muted-foreground leading-relaxed">{data.personalInfo.summary}</p>
            </section>
          )}

          {/* Experience */}
          {data.experiences.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Experience</h2>
              <div className="space-y-4">
                {data.experiences.map((exp) => (
                  <div key={exp.id} className="border-l-2 border-primary/20 pl-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h3 className="font-semibold text-lg">{exp.title}</h3>
                        <p className="text-secondary font-medium">{exp.company}</p>
                      </div>
                      <div className="flex items-center gap-1 text-sm text-muted-foreground">
                        <Calendar className="w-4 h-4" />
                        {exp.duration}
                      </div>
                    </div>
                    <p className="text-sm leading-relaxed text-muted-foreground">{exp.description}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {data.education.length > 0 && (
            <section>
              <h2 className="text-2xl font-bold text-primary mb-4">Education</h2>
              <div className="space-y-3">
                {data.education.map((edu) => (
                  <div key={edu.id} className="border-l-2 border-secondary/20 pl-4">
                    <h3 className="font-semibold">{edu.degree}</h3>
                    <div className="flex justify-between text-sm text-muted-foreground">
                      <span className="text-secondary">{edu.institution}</span>
                      <span>{edu.year}</span>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}