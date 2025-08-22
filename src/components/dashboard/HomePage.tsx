import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  TrendingUp, 
  MapPin, 
  Play, 
  Briefcase
} from "lucide-react";
import { getTranslation, type Language } from "@/lib/translations";
import { useProgress } from "@/hooks/useProgress";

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

interface HomePageProps {
  profile: UserProfile;
  onStartLearning?: () => void;
  onBrowseJobs?: () => void;
  language?: string;
}

export function HomePage({ profile, onStartLearning, onBrowseJobs, language = 'en' }: HomePageProps) {
  const { getOverallProgress, getCompletedActivitiesCount, markActivityCompleted, progress } = useProgress();
  const overallProgress = getOverallProgress();
  const completedActivities = getCompletedActivitiesCount();
  const t = (key: string) => getTranslation(language as Language, key);

  // Mark profile setup as completed if user has profile
  if (profile.name && !progress.activitiesCompleted.profileSetup) {
    markActivityCompleted('profileSetup');
  }

  return (
    <div className="space-y-6">
      {/* Hero Section */}
      <Card className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white">
        <CardContent className="p-8">
          <h1 className="text-3xl font-bold mb-4">{t('dashboard.welcome')}, {profile.name}!</h1>
          {profile.id && (
            <p className="text-sm opacity-80 mb-2">User ID: {profile.id}</p>
          )}
          <p className="text-lg opacity-95 mb-6">
            {t('dashboard.subtitle')}
          </p>
          <div className="flex items-center space-x-4">
            <div className="flex items-center">
              <MapPin className="w-4 h-4 mr-1" />
              <span className="text-sm">{profile.district}, {profile.state}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Progress Overview */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <TrendingUp className="w-5 h-5 mr-2 text-primary" />
            {t('dashboard.progress.title')}
          </CardTitle>
          <CardDescription>{t('dashboard.progress.subtitle')}</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <div className="flex justify-between text-sm mb-2">
                <span>{t('dashboard.progress.overall')}</span>
                <span className="font-medium">{overallProgress}%</span>
              </div>
              <Progress value={overallProgress} className="h-3" />
            </div>
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="text-center">
                <div className="text-2xl font-bold text-emerald-600">0</div>
                <div className="text-sm text-muted-foreground">{t('dashboard.progress.streaks')}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-blue-600">{progress.completedLevels.length}</div>
                <div className="text-sm text-muted-foreground">{t('dashboard.progress.levelsCompleted')}</div>
              </div>
              <div className="text-center">
                <div className="text-2xl font-bold text-indigo-600">{Object.values(progress.watchedVideos).flat().length}</div>
                <div className="text-sm text-muted-foreground">{t('dashboard.progress.videosWatched')}</div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>


      {/* Quick Actions */}
      <Card>
        <CardHeader>
          <CardTitle>{t('dashboard.quickActions.title')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <Button 
              variant="default" 
              className="h-20 flex-col bg-emerald-600 hover:bg-emerald-700"
              onClick={() => {
                markActivityCompleted('courseStarted');
                onStartLearning?.();
              }}
            >
              <Play className="w-6 h-6 mb-2" />
              {t('dashboard.quickActions.continueLearning')}
            </Button>
            <Button 
              variant="outline" 
              className="h-20 flex-col border-emerald-600 text-emerald-600 hover:bg-emerald-50"
              onClick={() => {
                markActivityCompleted('jobsViewed');
                onBrowseJobs?.();
              }}
            >
              <Briefcase className="w-6 h-6 mb-2" />
              {t('dashboard.quickActions.browseJobs')}
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}