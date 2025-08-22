import { useState } from "react";
import { LoginPage } from "@/components/LoginPage";
import { LanguageSelector } from "@/components/LanguageSelector";
import { OnboardingFlow } from "@/components/OnboardingFlow";
import { Dashboard } from "@/components/Dashboard";
import { type Language } from "@/lib/translations";

interface UserProfile {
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

const Index = () => {
  const [currentStep, setCurrentStep] = useState<'login' | 'language' | 'onboarding' | 'dashboard'>('login');
  const [selectedLanguage, setSelectedLanguage] = useState<Language>('en');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);

  const handleLoginSuccess = () => {
    setCurrentStep('language');
  };

  const handleLanguageSelect = (language: Language) => {
    setSelectedLanguage(language);
    setCurrentStep('onboarding');
  };

  const handleOnboardingComplete = (profile: UserProfile) => {
    setUserProfile(profile);
    setCurrentStep('dashboard');
  };

  switch (currentStep) {
    case 'login':
      return <LoginPage onLoginSuccess={handleLoginSuccess} language={selectedLanguage as any} />;
      
      
    case 'language':
      return <LanguageSelector onLanguageSelect={handleLanguageSelect} />;
    
    case 'onboarding':
      return (
        <OnboardingFlow
          language={selectedLanguage}
          onComplete={handleOnboardingComplete}
        />
      );
    
    case 'dashboard':
      return userProfile ? (
        <Dashboard 
          profile={userProfile} 
          language={selectedLanguage}
        />
      ) : null;
    
    default:
      return <LoginPage onLoginSuccess={handleLoginSuccess} />;
  }
};

export default Index;
