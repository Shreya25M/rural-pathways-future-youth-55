import { useState, useEffect } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MapPin, Clock, Search, ExternalLink, Briefcase, Filter, Package } from "lucide-react";
import { getTranslation, type Language } from "@/lib/translations";

interface JobPackage {
  id: string;
  name: string;
  description: string;
  features: string[];
  jobTypes: string[];
}

const getJobPackages = (t: (key: string) => string): JobPackage[] => [
  {
    id: 'basic',
    name: t('dashboard.jobs.basicPackage'),
    description: t('dashboard.jobs.basicDesc'),
    features: [t('dashboard.jobs.entryLevel'), t('dashboard.jobs.basicSkills'), t('dashboard.jobs.trainingProvided')],
    jobTypes: ['entry-level', 'internship', 'fresher']
  },
  {
    id: 'premium',
    name: t('dashboard.jobs.premiumPackage'),
    description: t('dashboard.jobs.premiumDesc'),
    features: [t('dashboard.jobs.midLevel'), t('dashboard.jobs.competitiveSalary'), t('dashboard.jobs.growthOpportunities')],
    jobTypes: ['mid-level', 'experienced', 'full-time']
  },
  {
    id: 'enterprise',
    name: t('dashboard.jobs.enterprisePackage'),
    description: t('dashboard.jobs.enterpriseDesc'),
    features: [t('dashboard.jobs.seniorPositions'), t('dashboard.jobs.highSalary'), t('dashboard.jobs.leadershipRoles')],
    jobTypes: ['senior', 'lead', 'manager']
  }
];

const frontendJobs = [
  {
    id: 1,
    title: "Frontend Developer",
    organization: "TechCorp Solutions",
    location: "Bangalore, Karnataka",
    education: "Bachelor's degree in Computer Science, IT, or equivalent experience",
    experience: "0-2 years experience with HTML, CSS, JavaScript",
    lastDate: "28-01-2025",
    type: "Full-time",
    salary: "₹3-5 LPA",
    skills: ["HTML", "CSS", "JavaScript"],
    packageType: "basic"
  },
  {
    id: 2,
    title: "Junior Frontend Developer",
    organization: "Digital Innovations Pvt Ltd",
    location: "Hyderabad, Telangana",
    education: "12th pass or equivalent with frontend development skills",
    experience: "Fresher to 1 year experience in HTML, CSS, JavaScript",
    lastDate: "05-02-2025",
    type: "Full-time",
    salary: "₹2.5-4 LPA",
    skills: ["HTML", "CSS", "JavaScript", "Bootstrap"],
    packageType: "basic"
  },
  {
    id: 3,
    title: "Web Developer - Entry Level",
    organization: "StartupHub Technologies",
    location: "Pune, Maharashtra",
    education: "Any graduation with basic web development knowledge",
    experience: "0-1 years experience, freshers welcome",
    lastDate: "12-02-2025",
    type: "Full-time",
    salary: "₹2-3.5 LPA",
    skills: ["HTML", "CSS", "JavaScript"],
    packageType: "basic"
  },
  {
    id: 4,
    title: "UI/UX Frontend Developer",
    organization: "Creative Digital Agency",
    location: "Mumbai, Maharashtra",
    education: "Bachelor's in Design, Computer Science, or equivalent",
    experience: "2-5 years in frontend development with strong design sense",
    lastDate: "20-02-2025",
    type: "Full-time",
    salary: "₹5-9 LPA",
    skills: ["React.js", "Figma", "CSS3", "Responsive Design", "jQuery"],
    packageType: "premium"
  },
  {
    id: 5,
    title: "Web Developer",
    organization: "E-commerce Solutions Ltd",
    location: "Chennai, Tamil Nadu",
    education: "MCA, B.Tech CSE, or equivalent technical qualification",
    experience: "1-3 years in web development, e-commerce experience preferred",
    lastDate: "15-02-2025",
    type: "Full-time",
    salary: "₹3.5-6 LPA",
    skills: ["JavaScript", "React.js", "PHP", "MySQL", "WordPress"],
    packageType: "premium"
  },
  {
    id: 6,
    title: "Frontend Developer Intern",
    organization: "Tech Learning Hub",
    location: "Ahmedabad, Gujarat",
    education: "Currently pursuing or recently completed degree in CS/IT",
    experience: "No experience required, strong fundamentals in HTML, CSS, JS",
    lastDate: "25-01-2025",
    type: "Internship",
    salary: "₹10,000-15,000/month",
    skills: ["HTML5", "CSS3", "JavaScript", "Bootstrap", "Git"],
    packageType: "basic"
  }
];

const additionalJobs = [
  {
    id: 7,
    title: "Senior React Developer",
    organization: "Enterprise Solutions Inc",
    location: "Gurgaon, Haryana",
    education: "B.Tech/M.Tech in Computer Science or equivalent",
    experience: "4-7 years in React.js development, team lead experience preferred",
    lastDate: "08-02-2025",
    type: "Full-time",
    salary: "₹8-15 LPA",
    skills: ["React.js", "Redux", "TypeScript", "Next.js", "AWS"],
    packageType: "enterprise"
  },
  {
    id: 8,
    title: "Angular Developer",
    organization: "FinTech Innovations",
    location: "Noida, Uttar Pradesh",
    education: "Bachelor's degree in Engineering or Computer Applications",
    experience: "2-4 years experience in Angular, TypeScript, and modern frontend tools",
    lastDate: "18-02-2025",
    type: "Full-time",
    salary: "₹4-7 LPA",
    skills: ["Angular", "TypeScript", "RxJS", "HTML5", "SCSS"],
    packageType: "premium"
  }
];

interface JobsPageProps {
  language?: string;
  showFilters?: boolean;
}

export function JobsPage({ language = 'en', showFilters = false }: JobsPageProps) {
  const t = (key: string) => getTranslation(language as Language, key);
  const jobPackages = getJobPackages(t);
  const [jobs, setJobs] = useState(frontendJobs);
  const [showMore, setShowMore] = useState(false);
  const [lastUpdated, setLastUpdated] = useState(new Date());
  const [filtersActive, setFiltersActive] = useState(showFilters);
  const [filteredJobs, setFilteredJobs] = useState(frontendJobs);
  const [selectedPackage, setSelectedPackage] = useState<string>('');
  const [showPackages, setShowPackages] = useState(false);

  // Simulate realtime job updates
  useEffect(() => {
    const interval = setInterval(() => {
      setLastUpdated(new Date());
      
      // Simulate new jobs being added occasionally
      if (Math.random() > 0.7) {
        const randomJob = additionalJobs[Math.floor(Math.random() * additionalJobs.length)];
        setJobs(prevJobs => {
          const jobExists = prevJobs.find(job => job.id === randomJob.id);
          if (!jobExists) {
            return [randomJob, ...prevJobs];
          }
          return prevJobs;
        });
      }
    }, 30000); // Update every 30 seconds

    return () => clearInterval(interval);
  }, []);

  const handleBrowseJobs = () => {
    setShowMore(!showMore);
  };

  const handleFilterToggle = () => {
    setShowPackages(!showPackages);
  };

  const handlePackageSelect = (packageId: string) => {
    setSelectedPackage(packageId);
    setShowPackages(false);
    
    if (packageId) {
      const packageFilteredJobs = jobs.filter(job => {
        const jobPackage = job.packageType || 'basic';
        return jobPackage === packageId;
      });
      setFilteredJobs(packageFilteredJobs);
      setFiltersActive(true);
    } else {
      setFilteredJobs(jobs);
      setFiltersActive(false);
    }
  };

  useEffect(() => {
    if (showFilters) {
      setFiltersActive(true);
      const entryLevelJobs = jobs.filter(job => 
        job.experience.toLowerCase().includes('0-2') || 
        job.experience.toLowerCase().includes('fresher') ||
        job.type === 'Internship'
      );
      setFilteredJobs(entryLevelJobs.length > 0 ? entryLevelJobs : jobs);
    }
  }, [showFilters, jobs]);

  const displayedJobs = showMore ? (filtersActive ? filteredJobs : jobs) : (filtersActive ? filteredJobs : jobs).slice(0, 4);

  return (
    <div className="space-y-6">
      {/* Career Introduction */}
      <Card className="bg-gradient-to-r from-blue-50 to-indigo-100 border-blue-200">
        <CardContent className="p-6">
          <div className="flex items-center gap-3 mb-4">
            <Briefcase className="w-8 h-8 text-blue-600" />
            <h2 className="text-2xl font-bold text-blue-800">{t('dashboard.jobs.frontendOpportunities')}</h2>
          </div>
          <p className="text-blue-700 mb-4">
            {t('dashboard.jobs.launchCareer')}
          </p>
          <div className="space-y-2 text-sm text-blue-600">
            <div className="flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              {t('dashboard.jobs.remoteAvailable')}
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              {t('dashboard.jobs.entryToSenior')}
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              {t('dashboard.jobs.competitiveSalary')}
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-blue-500 rounded-full mr-2"></span>
              {t('dashboard.jobs.modernTech')}
            </div>
          </div>
        </CardContent>
      </Card>

      <div className="flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold">{t('dashboard.jobs.frontendJobs')}</h3>
          <p className="text-sm text-muted-foreground">
            {t('dashboard.jobs.lastUpdated')} {lastUpdated.toLocaleTimeString()}
          </p>
        </div>
        <div className="flex gap-2">
          <div className="relative">
            <Button 
              size="sm" 
              variant={selectedPackage ? "default" : "outline"}
              onClick={handleFilterToggle}
            >
              <Filter className="w-4 h-4 mr-1" />
              {t('dashboard.jobs.filter')}
            </Button>
            
            {showPackages && (
              <div className="absolute top-12 right-0 w-80 bg-white rounded-lg shadow-lg border border-border p-4 z-50">
                <h4 className="font-semibold mb-3 flex items-center">
                  <Package className="w-4 h-4 mr-2" />
                  {t('dashboard.jobs.packages')}
                </h4>
                <div className="space-y-3">
                  {jobPackages.map((pkg) => (
                    <Card 
                      key={pkg.id} 
                      className={`p-3 cursor-pointer transition-all hover:shadow-md ${
                        selectedPackage === pkg.id ? 'border-primary bg-primary/5' : 'hover:border-primary/50'
                      }`}
                      onClick={() => handlePackageSelect(pkg.id)}
                    >
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <h5 className="font-medium text-sm">{pkg.name}</h5>
                          <Badge variant={selectedPackage === pkg.id ? "default" : "outline"} className="text-xs">
                            {selectedPackage === pkg.id ? t('dashboard.jobs.selected') : t('dashboard.jobs.select')}
                          </Badge>
                        </div>
                        <p className="text-xs text-muted-foreground">{pkg.description}</p>
                        <div className="flex flex-wrap gap-1">
                          {pkg.features.map((feature, index) => (
                            <Badge key={index} variant="outline" className="text-xs">
                              {feature}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    </Card>
                  ))}
                  
                  <Button 
                    variant="outline" 
                    size="sm" 
                    onClick={() => handlePackageSelect('')}
                    className="w-full"
                  >
                    {t('dashboard.jobs.clearSelection')}
                  </Button>
                </div>
              </div>
            )}
          </div>
          
          <Button size="sm" onClick={handleBrowseJobs} className="bg-primary hover:bg-primary/90">
            {showMore ? t('dashboard.jobs.showLess') : t('dashboard.jobs.browseMore')}
            <ExternalLink className="w-4 h-4 ml-1" />
          </Button>
        </div>
      </div>

      {displayedJobs.map((job) => (
        <Card key={job.id} className="hover:shadow-lg transition-shadow border-l-4 border-l-primary/30">
          <CardContent className="p-6">
            <div className="space-y-4">
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-bold text-primary">{job.title}</h3>
                  <p className="text-sm text-muted-foreground">{job.organization}</p>
                  {job.salary && (
                    <p className="text-sm font-medium text-green-600 mt-1">{job.salary}</p>
                  )}
                </div>
                <Badge variant={job.type === 'Internship' ? 'secondary' : 'default'} className="text-xs">
                  {job.type}
                </Badge>
              </div>
              
              <div className="space-y-3">
                <div className="flex items-start gap-2">
                  <MapPin className="w-4 h-4 mt-1 text-primary flex-shrink-0" />
                  <div>
                    <span className="text-sm font-medium">Location:</span>
                    <span className="text-sm text-muted-foreground ml-1">{job.location}</span>
                  </div>
                </div>
                
                <div className="space-y-2">
                  <div>
                    <span className="text-sm font-medium text-primary">{t('dashboard.jobs.education')}</span>
                    <p className="text-sm text-muted-foreground mt-1">{job.education}</p>
                  </div>
                  
                  <div>
                    <span className="text-sm font-medium text-primary">{t('dashboard.jobs.experience')}</span>
                    <p className="text-sm text-muted-foreground mt-1">{job.experience}</p>
                  </div>

                  {job.skills && (
                    <div>
                      <span className="text-sm font-medium text-primary">{t('dashboard.jobs.requiredSkills')}</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {job.skills.map((skill, index) => (
                          <Badge key={index} variant="outline" className="text-xs bg-blue-50 text-blue-700 border-blue-200">
                            {skill}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              </div>
              
              <div className="flex justify-between items-center pt-4 border-t">
                <div className="text-sm text-muted-foreground">
                  <Clock className="w-4 h-4 inline mr-1" />
                  {t('dashboard.jobs.lastDate')} {job.lastDate}
                </div>
                <Button size="sm" className="bg-primary hover:bg-primary/90 text-white">
                  {t('dashboard.jobs.applyNow')}
                  <ExternalLink className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}