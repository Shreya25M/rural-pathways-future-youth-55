import { useState } from "react";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Edit, GraduationCap, MapPin, Briefcase, Award, Star, Trophy } from "lucide-react";
import { useProgress } from "@/hooks/useProgress";
import { EditProfileForm } from "../EditProfileForm";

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

interface ProfilePageProps {
  profile: UserProfile;
  language?: string;
}

const skillLabels: Record<string, string> = {
  'communication': 'Communication',
  'computer': 'Computer Skills',
  'leadership': 'Leadership',
  'problem-solving': 'Problem Solving',
  'manual-work': 'Manual Work',
  'customer-service': 'Customer Service',
  'teaching': 'Teaching',
  'sales': 'Sales'
};

const getRewards = (progress: { watchedVideos: { [key: string]: number[] }, completedLevels: number[] }) => {
  // Calculate total videos watched across all levels
  const totalVideosWatched = Object.values(progress.watchedVideos).reduce(
    (total: number, videos: number[]) => total + videos.length, 0
  );
  
  // Check if user has watched videos from multiple levels
  const levelsWithVideos = Object.keys(progress.watchedVideos).filter(
    level => progress.watchedVideos[level].length > 0
  ).length;

  const currentDate = new Date().toISOString().split('T')[0];

  return [
    {
      id: 1,
      title: "First Video Watched",
      description: "Watched your first learning video",
      icon: GraduationCap,
      earned: totalVideosWatched > 0,
      points: 50,
      date: totalVideosWatched > 0 ? currentDate : null
    },
    {
      id: 2,
      title: "Course Explorer",
      description: "Watched videos from multiple course levels",
      icon: Star,
      earned: levelsWithVideos > 1,
      points: 150,
      date: levelsWithVideos > 1 ? currentDate : null
    },
    {
      id: 3,
      title: "Level Master",
      description: "Completed your first course level",
      icon: Trophy,
      earned: progress.completedLevels.length > 0,
      points: 300,
      date: progress.completedLevels.length > 0 ? currentDate : null
    },
    {
      id: 4,
      title: "Dedicated Learner",
      description: "Watched 10 or more videos",
      icon: Award,
      earned: totalVideosWatched >= 10,
      points: 200,
      date: totalVideosWatched >= 10 ? currentDate : null
    }
  ];
};

interface ProfilePageProps {
  profile: UserProfile;
  language?: string;
  onProfileUpdate?: (updatedProfile: UserProfile) => void;
}

export function ProfilePage({ profile, language = 'en', onProfileUpdate }: ProfilePageProps) {
  const { progress } = useProgress();
  const rewards = getRewards(progress);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [currentProfile, setCurrentProfile] = useState(profile);

  const handleProfileSave = (updatedProfile: UserProfile) => {
    setCurrentProfile(updatedProfile);
    onProfileUpdate?.(updatedProfile);
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold">My Profile</h2>
        <Button size="sm" variant="outline" onClick={() => setIsEditModalOpen(true)}>
          <Edit className="w-4 h-4 mr-2" />
          Edit Profile
        </Button>
      </div>

      {/* Personal Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <GraduationCap className="w-5 h-5 mr-2" />
            Personal Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          {currentProfile.id && (
            <div>
              <label className="text-sm font-medium text-muted-foreground">User ID</label>
              <p className="text-lg font-medium">{currentProfile.id}</p>
            </div>
          )}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Name</label>
              <p className="text-lg font-medium">{currentProfile.name}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Age</label>
              <p className="text-lg font-medium">{currentProfile.age} years</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Education</label>
              <p className="text-lg font-medium">{currentProfile.education}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Willing to Relocate</label>
              <Badge variant={currentProfile.relocate ? "default" : "secondary"}>
                {currentProfile.relocate ? "Yes" : "No"}
              </Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Location Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <MapPin className="w-5 h-5 mr-2" />
            Location
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">State</label>
              <p className="text-lg font-medium">{currentProfile.state}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">District</label>
              <p className="text-lg font-medium">{currentProfile.district}</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Career Information */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Briefcase className="w-5 h-5 mr-2" />
            Career Information
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-sm font-medium text-muted-foreground">Current Role</label>
              <p className="text-lg font-medium">{currentProfile.currentRole}</p>
            </div>
            <div>
              <label className="text-sm font-medium text-muted-foreground">Desired Job</label>
              <p className="text-lg font-medium">{currentProfile.desiredJob}</p>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-muted-foreground">Skills</label>
            <div className="flex flex-wrap gap-2 mt-2">
              {currentProfile.currentSkills.map((skill) => (
                <Badge key={skill} variant="outline" className="bg-primary/10 text-primary">
                  {skillLabels[skill] || skill}
                </Badge>
              ))}
            </div>
            {currentProfile.customSkills && (
              <div className="mt-4">
                <label className="text-sm font-medium text-muted-foreground">Additional Skills</label>
                <p className="text-sm text-muted-foreground mt-1">{currentProfile.customSkills}</p>
              </div>
            )}
          </div>
        </CardContent>
      </Card>

      {/* Rewards Section */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Award className="w-5 h-5 mr-2" />
            Rewards & Achievements
          </CardTitle>
        </CardHeader>
        <CardContent>
          {/* Points Summary */}
          <div className="grid grid-cols-3 gap-4 mb-6 p-4 bg-gradient-to-r from-yellow-50 to-orange-50 rounded-lg border border-yellow-200">
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">
                {rewards.filter(r => r.earned).reduce((total, reward) => total + reward.points, 0)}
              </div>
              <div className="text-sm text-muted-foreground">Total Points</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {rewards.filter(r => r.earned).length}
              </div>
              <div className="text-sm text-muted-foreground">Earned Badges</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {rewards.length - rewards.filter(r => r.earned).length}
              </div>
              <div className="text-sm text-muted-foreground">Available</div>
            </div>
          </div>

          {/* Rewards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {rewards.map((reward) => {
              const IconComponent = reward.icon;
              return (
                <div 
                  key={reward.id} 
                  className={`p-4 rounded-lg border-2 transition-all ${
                    reward.earned 
                      ? 'border-yellow-200 bg-yellow-50' 
                      : 'border-gray-200 bg-gray-50 opacity-60'
                  }`}
                >
                  <div className="flex items-start space-x-3">
                    <div className={`p-2 rounded-full ${
                      reward.earned 
                        ? 'bg-yellow-100 text-yellow-600' 
                        : 'bg-gray-100 text-gray-400'
                    }`}>
                      <IconComponent className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm">{reward.title}</h4>
                      <p className="text-xs text-muted-foreground mb-2">{reward.description}</p>
                      <div className="flex justify-between items-center">
                        <Badge variant={reward.earned ? "default" : "secondary"} className="text-xs">
                          {reward.points} pts
                        </Badge>
                        {reward.earned && reward.date && (
                          <span className="text-xs text-muted-foreground">
                            {new Date(reward.date).toLocaleDateString()}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      <EditProfileForm
        profile={currentProfile}
        isOpen={isEditModalOpen}
        onClose={() => setIsEditModalOpen(false)}
        onSave={handleProfileSave}
      />
    </div>
  );
}