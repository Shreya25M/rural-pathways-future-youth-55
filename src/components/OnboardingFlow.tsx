import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import { Progress } from "@/components/ui/progress";
import { Textarea } from "@/components/ui/textarea";
import { ArrowLeft, ArrowRight, MapPin, GraduationCap, Heart } from "lucide-react";
import heroImage from "@/assets/hero-image.jpg";
import { getTranslation, type Language } from "@/lib/translations";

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

interface OnboardingFlowProps {
  language: Language;
  onComplete: (profile: UserProfile) => void;
}

const states = [
  'Karnataka', 'Tamil Nadu', 'Andhra Pradesh', 'Telangana', 'Maharashtra', 'Gujarat', 'Rajasthan', 'Punjab', 'Haryana', 'Uttar Pradesh'
];

export function OnboardingFlow({ language, onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(0);
  const [profile, setProfile] = useState<UserProfile>({
    name: '',
    age: '',
    education: '',
    state: '',
    district: '',
    currentRole: '',
    currentSkills: [],
    customSkills: '',
    desiredJob: '',
    relocate: false
  });

  const totalSteps = 4;
  const progress = ((step + 1) / totalSteps) * 100;
  const t = (key: string) => getTranslation(language, key);

  const getSkills = (t: (key: string) => string) => [
    { id: 'communication', label: t('skills.communication'), icon: '💬' },
    { id: 'computer', label: t('skills.computer'), icon: '💻' },
    { id: 'leadership', label: t('skills.leadership'), icon: '👥' },
    { id: 'problem-solving', label: t('skills.problemSolving'), icon: '🧩' },
    { id: 'manual-work', label: t('skills.manualWork'), icon: '🔧' },
    { id: 'customer-service', label: t('skills.customerService'), icon: '🤝' },
    { id: 'teaching', label: t('skills.teaching'), icon: '📚' },
    { id: 'sales', label: t('skills.sales'), icon: '💼' }
  ];

  const handleNext = () => {
    if (step < totalSteps - 1) {
      setStep(step + 1);
    } else {
      onComplete(profile);
    }
  };

  const handlePrev = () => {
    if (step > 0) {
      setStep(step - 1);
    }
  };

  const handleSkillToggle = (skillId: string) => {
    setProfile(prev => ({
      ...prev,
      currentSkills: prev.currentSkills.includes(skillId)
        ? prev.currentSkills.filter(id => id !== skillId)
        : [...prev.currentSkills, skillId]
    }));
  };

  const isStepValid = () => {
    switch (step) {
      case 0: return true; // Welcome step
      case 1: return profile.name && profile.age && parseInt(profile.age) >= 18 && profile.education;
      case 2: return profile.state && profile.district;
      case 3: return profile.currentRole && profile.currentSkills.length > 0 && profile.desiredJob;
      default: return false;
    }
  };

  const renderStep = () => {
    switch (step) {
      case 0:
        return (
          <div className="text-center">
            <img src={heroImage} alt="Rural Career Path" className="w-full h-48 object-cover rounded-lg mb-6" />
            <h1 className="text-3xl font-bold text-foreground mb-4">
              {t('onboarding.welcome.title')}
            </h1>
            <p className="text-lg text-muted-foreground mb-6">
              {t('onboarding.welcome.subtitle')}
            </p>
            <div className="bg-primary/5 p-4 rounded-lg">
              <p className="text-primary font-medium whitespace-pre-line">
                {t('onboarding.welcome.features')}
              </p>
            </div>
          </div>
        );

      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <GraduationCap className="w-12 h-12 text-primary mx-auto mb-3" />
              <h2 className="text-2xl font-bold">{t('onboarding.personal.title')}</h2>
              <p className="text-muted-foreground">{t('onboarding.personal.subtitle')}</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="name">{t('onboarding.personal.fullName')}</Label>
                <Input
                  id="name"
                  value={profile.name}
                  onChange={(e) => setProfile(prev => ({ ...prev, name: e.target.value }))}
                  placeholder={t('onboarding.personal.namePlaceholder')}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="age">{t('onboarding.personal.age')}</Label>
                <Input
                  id="age"
                  type="number"
                  min="18"
                  value={profile.age}
                  onChange={(e) => setProfile(prev => ({ ...prev, age: e.target.value }))}
                  placeholder={t('onboarding.personal.agePlaceholder')}
                  className="mt-1"
                />
                {profile.age && parseInt(profile.age) < 18 && (
                  <p className="text-sm text-destructive mt-1">
                    {t('onboarding.personal.ageRequirement')}
                  </p>
                )}
              </div>

              <div>
                <Label htmlFor="education">{t('onboarding.personal.education')}</Label>
                <Input
                  id="education"
                  type="text"
                  value={profile.education}
                  onChange={(e) => setProfile(prev => ({ ...prev, education: e.target.value }))}
                  placeholder={t('onboarding.personal.educationPlaceholder')}
                  className="mt-1"
                />
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <MapPin className="w-12 h-12 text-primary mx-auto mb-3" />
              <h2 className="text-2xl font-bold">{t('onboarding.location.title')}</h2>
              <p className="text-muted-foreground">{t('onboarding.location.subtitle')}</p>
            </div>
            
            <div className="space-y-4">
              <div>
                <Label htmlFor="state">{t('onboarding.location.state')}</Label>
                <Input
                  id="state"
                  value={profile.state}
                  onChange={(e) => setProfile(prev => ({ ...prev, state: e.target.value }))}
                  placeholder={t('onboarding.location.statePlaceholder')}
                  className="mt-1"
                />
              </div>

              <div>
                <Label htmlFor="district">{t('onboarding.location.district')}</Label>
                <Input
                  id="district"
                  value={profile.district}
                  onChange={(e) => setProfile(prev => ({ ...prev, district: e.target.value }))}
                  placeholder={t('onboarding.location.districtPlaceholder')}
                  className="mt-1"
                />
              </div>

              <div className="flex items-center space-x-2 p-4 bg-accent/50 rounded-lg">
                <Checkbox
                  id="relocate"
                  checked={profile.relocate}
                  onCheckedChange={(checked) => setProfile(prev => ({ ...prev, relocate: checked as boolean }))}
                />
                <Label htmlFor="relocate" className="text-sm">
                  {t('onboarding.location.relocate')}
                </Label>
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-6">
              <Heart className="w-12 h-12 text-primary mx-auto mb-3" />
              <h2 className="text-2xl font-bold">{t('onboarding.interests.title')}</h2>
              <p className="text-muted-foreground">{t('onboarding.interests.subtitle')}</p>
            </div>
            
            <div className="space-y-6">
              <div>
                <Label htmlFor="currentRole">{t('career.currentRole')}</Label>
                <Input
                  id="currentRole"
                  value={profile.currentRole}
                  onChange={(e) => setProfile(prev => ({ ...prev, currentRole: e.target.value }))}
                  placeholder={t('career.currentRolePlaceholder')}
                  className="mt-1"
                />
              </div>

              <div>
                <Label>{t('career.currentSkills')}</Label>
                <div className="grid grid-cols-2 gap-3 mt-2">
                  {getSkills(t).map((skill) => (
                    <button
                      key={skill.id}
                      onClick={() => handleSkillToggle(skill.id)}
                      className={`p-3 rounded-lg border-2 transition-all duration-200 text-left ${
                        profile.currentSkills.includes(skill.id)
                          ? 'border-primary bg-primary/5 shadow-md'
                          : 'border-border hover:border-primary/50 hover:bg-accent/50'
                      }`}
                    >
                      <div className="flex items-center space-x-2">
                        <span className="text-lg">{skill.icon}</span>
                        <span className="text-sm font-medium">{skill.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <Label htmlFor="customSkills">{t('career.additionalSkills')}</Label>
                <Textarea
                  id="customSkills"
                  value={profile.customSkills}
                  onChange={(e) => setProfile(prev => ({ ...prev, customSkills: e.target.value }))}
                  placeholder={t('career.additionalSkillsPlaceholder')}
                  className="mt-1"
                  rows={3}
                />
              </div>

              <div>
                <Label htmlFor="desiredJob">{t('career.desiredJob')}</Label>
                <Input
                  id="desiredJob"
                  value={profile.desiredJob}
                  onChange={(e) => setProfile(prev => ({ ...prev, desiredJob: e.target.value }))}
                  placeholder={t('career.desiredJobPlaceholder')}
                  className="mt-1"
                />
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-2xl p-8 shadow-xl">
        <div className="mb-8">
          <div className="flex justify-between items-center mb-4">
            <span className="text-sm text-muted-foreground">
              {t('onboarding.step')} {step + 1} {t('onboarding.of')} {totalSteps}
            </span>
            <span className="text-sm font-medium text-primary">
              {Math.round(progress)}% {t('onboarding.complete')}
            </span>
          </div>
          <Progress value={progress} className="h-2" />
        </div>

        {renderStep()}

        <div className="flex justify-between mt-8">
          <Button
            variant="outline"
            onClick={handlePrev}
            size="lg"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('onboarding.previous')}
          </Button>
          
          <Button
            onClick={handleNext}
            disabled={!isStepValid()}
            size="lg"
          >
            {step === totalSteps - 1 ? t('onboarding.completeSetup') : t('onboarding.next')}
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </Card>
    </div>
  );
}