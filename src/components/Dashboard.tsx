import { useState } from "react";
import { DashboardLayout } from "./dashboard/DashboardLayout";
import { HomePage } from "./dashboard/HomePage";
import { CoursesPage } from "./dashboard/CoursesPage";
import { JobsPage } from "./dashboard/JobsPage";
import { ProfilePage } from "./dashboard/ProfilePage";
import { AboutPage } from "./dashboard/AboutPage";
import { ResumeBuilderPage } from "./dashboard/ResumeBuilderPage";


interface UserProfile {
  id?: string;
  name: string;
  age: string;
  education: string;
  state: string;
  district: string;
  currentRole: string;
  currentSkills: string[];
  customSkills: string;
  desiredJob: string;
  relocate: boolean;
}

interface DashboardProps {
  profile: UserProfile;
  language: string;
}

export function Dashboard({ profile, language }: DashboardProps) {
  const [activeTab, setActiveTab] = useState('home');
  const [showJobFilters, setShowJobFilters] = useState(false);

  const handleStartLearning = () => {
    setActiveTab('courses');
  };

  const handleBrowseJobs = () => {
    setShowJobFilters(true);
    setActiveTab('jobs');
  };

  const handleLogout = () => {
    // Reset to login page - this would be handled by parent component
    window.location.reload();
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage profile={profile} onStartLearning={handleStartLearning} onBrowseJobs={handleBrowseJobs} language={language} />;
      case 'courses':
        return <CoursesPage language={language} />;
      case 'jobs':
        return <JobsPage language={language} showFilters={showJobFilters} />;
      case 'resume':
        return <ResumeBuilderPage />;
      case 'profile':
        return <ProfilePage profile={profile} language={language} onProfileUpdate={() => {}} />;
      case 'about':
        return <AboutPage language={language} />;
      default:
        return <HomePage profile={profile} language={language} />;
    }
  };

  return (
    <DashboardLayout 
      activeTab={activeTab} 
      onTabChange={setActiveTab}
      onLogout={handleLogout}
      language={language}
    >
      {renderContent()}
    </DashboardLayout>
  );
}