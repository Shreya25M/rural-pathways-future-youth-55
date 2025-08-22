import { useState, useEffect } from 'react';

interface UserProgress {
  completedLevels: number[];
  currentLevel: number;
  watchedVideos: { [key: string]: number[] }; // levelId -> array of watched video indices
  activitiesCompleted: {
    profileSetup: boolean;
    resumeBuilder: boolean;
    courseStarted: boolean;
    jobsViewed: boolean;
  };
  totalActivities: number;
}

const PROGRESS_STORAGE_KEY = 'user_course_progress';

export const useProgress = () => {
  const [progress, setProgress] = useState<UserProgress>(() => {
    const saved = localStorage.getItem(PROGRESS_STORAGE_KEY);
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        // Ensure new properties exist for backwards compatibility
        return {
          ...parsed,
          activitiesCompleted: parsed.activitiesCompleted || {
            profileSetup: false,
            resumeBuilder: false,
            courseStarted: false,
            jobsViewed: false,
          },
          totalActivities: 4
        };
      } catch {
        return { 
          completedLevels: [], 
          currentLevel: 1, 
          watchedVideos: {},
          activitiesCompleted: {
            profileSetup: false,
            resumeBuilder: false,
            courseStarted: false,
            jobsViewed: false,
          },
          totalActivities: 4
        };
      }
    }
    return { 
      completedLevels: [], 
      currentLevel: 1, 
      watchedVideos: {},
      activitiesCompleted: {
        profileSetup: false,
        resumeBuilder: false,
        courseStarted: false,
        jobsViewed: false,
      },
      totalActivities: 4
    };
  });

  useEffect(() => {
    localStorage.setItem(PROGRESS_STORAGE_KEY, JSON.stringify(progress));
  }, [progress]);

  const isLevelUnlocked = (level: number): boolean => {
    if (level === 1) return true;
    return progress.completedLevels.includes(level - 1);
  };

  const markVideoAsWatched = (levelId: number, videoIndex: number) => {
    setProgress(prev => {
      const levelKey = levelId.toString();
      const watchedVideos = { ...prev.watchedVideos };
      
      if (!watchedVideos[levelKey]) {
        watchedVideos[levelKey] = [];
      }
      
      if (!watchedVideos[levelKey].includes(videoIndex)) {
        watchedVideos[levelKey] = [...watchedVideos[levelKey], videoIndex];
      }

      return {
        ...prev,
        watchedVideos
      };
    });
  };

  const completeLevel = (level: number) => {
    setProgress(prev => {
      if (prev.completedLevels.includes(level)) {
        return prev;
      }

      const completedLevels = [...prev.completedLevels, level];
      const currentLevel = Math.max(prev.currentLevel, level + 1);

      return {
        ...prev,
        completedLevels,
        currentLevel: Math.min(currentLevel, 3) // Ensure we don't exceed max level
      };
    });
  };

  const getWatchedVideos = (levelId: number): number[] => {
    return progress.watchedVideos[levelId.toString()] || [];
  };

  const getLevelProgress = (levelId: number, totalVideos: number): number => {
    const watchedVideos = getWatchedVideos(levelId);
    return Math.round((watchedVideos.length / totalVideos) * 100);
  };

  const isLevelCompleted = (level: number): boolean => {
    return progress.completedLevels.includes(level);
  };

  const markActivityCompleted = (activityKey: keyof UserProgress['activitiesCompleted']) => {
    setProgress(prev => ({
      ...prev,
      activitiesCompleted: {
        ...prev.activitiesCompleted,
        [activityKey]: true
      }
    }));
  };

  const getOverallProgress = (): number => {
    const completedCount = Object.values(progress.activitiesCompleted).filter(Boolean).length;
    return Math.round((completedCount / progress.totalActivities) * 100);
  };

  const getCompletedActivitiesCount = (): number => {
    return Object.values(progress.activitiesCompleted).filter(Boolean).length;
  };

  return {
    progress,
    isLevelUnlocked,
    markVideoAsWatched,
    completeLevel,
    getWatchedVideos,
    getLevelProgress,
    isLevelCompleted,
    markActivityCompleted,
    getOverallProgress,
    getCompletedActivitiesCount
  };
};