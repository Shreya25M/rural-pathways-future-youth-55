import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Clock, ArrowRight, ArrowLeft, Lock, CheckCircle } from "lucide-react";
import { useProgress } from "@/hooks/useProgress";
import { getTranslation, type Language } from "@/lib/translations";

const levels = [
  {
    id: 1,
    level: 1,
    titleKey: "dashboard.courses.levels.beginner",
    descriptionKey: "dashboard.courses.levels.beginnerDesc"
  },
  {
    id: 2,
    level: 2,
    titleKey: "dashboard.courses.levels.intermediate", 
    descriptionKey: "dashboard.courses.levels.intermediateDesc"
  },
  {
    id: 3,
    level: 3,
    titleKey: "dashboard.courses.levels.advanced",
    descriptionKey: "dashboard.courses.levels.advancedDesc"
  }
];

interface CoursesPageProps {
  language: string;
}

export function CoursesPage({ language }: CoursesPageProps) {
  const [selectedLevel, setSelectedLevel] = useState<number | null>(null);
  const { isLevelUnlocked, markVideoAsWatched, completeLevel, getLevelProgress, isLevelCompleted, getWatchedVideos } = useProgress();
  const t = (key: string) => getTranslation(language as Language, key);

  const handleStartLevel = (levelId: number) => {
    if (isLevelUnlocked(levelId)) {
      setSelectedLevel(levelId);
    }
  };

  const handleVideoWatched = (levelId: number, videoIndex: number) => {
    markVideoAsWatched(levelId, videoIndex);
    
    // Check if this level should be completed
    const totalVideos = getTotalVideosForLevel(levelId, language);
    const currentWatchedVideos = getWatchedVideos(levelId);
    
    // Add current video to the count for completion check
    const updatedWatchedCount = currentWatchedVideos.includes(videoIndex) 
      ? currentWatchedVideos.length 
      : currentWatchedVideos.length + 1;
    
    if (updatedWatchedCount >= totalVideos) { // Complete when ALL videos watched (100%)
      completeLevel(levelId);
    }
  };

  const getTotalVideosForLevel = (levelId: number, lang: string): number => {
    if (levelId === 1) {
      return lang === 'en' ? englishVideos.length : 
             lang === 'kn' || lang === 'kannada' ? kannadaVideos.length :
             lang === 'te' || lang === 'telugu' ? teluguVideos.length : 8;
    } else if (levelId === 2) {
      return lang === 'en' ? intermediateVideos.length :
             lang === 'kn' || lang === 'kannada' ? intermediateKannadaVideos.length :
             lang === 'te' || lang === 'telugu' ? intermediateTeluguVideos.length : 11;
    } else if (levelId === 3) {
      return lang === 'en' ? advancedVideos.length :
             lang === 'kn' || lang === 'kannada' ? advancedKannadaVideos.length :
             lang === 'te' || lang === 'telugu' ? advancedTeluguVideos.length : 17;
    }
    return 0;
  };

  const handleBackToLevels = () => {
    setSelectedLevel(null);
  };

  // Convert YouTube URL to embed format
  const getEmbedUrl = (url: string) => {
    const videoId = url.split('v=')[1] || url.split('/').pop();
    return `https://www.youtube.com/embed/${videoId}`;
  };

  const englishVideos = [
    {
      url: "https://youtu.be/2oCN2q1x3c4?list=PLZPZq0r_RZOOxqHgOzPyCzIl4AJjXbCYt",
      title: "Introduction to Basic Skills - Part 1"
    },
    {
      url: "https://youtu.be/ZOI7Tq5Zq2s?si=w1I3BoYcvKLkUoHZ",
      title: "Fundamental Concepts - Part 2"
    },
    {
      url: "https://youtu.be/sm5hTFzSs5Y?si=f5Yr8BdGej1dkX7O",
      title: "Getting Started Guide - Part 3"
    },
    {
      url: "https://youtu.be/uof_zYxtnp0?si=x-WMjxEthaaTEgJ4",
      title: "Basic Techniques - Part 4"
    },
    {
      url: "https://youtu.be/BAx2GaMW2qA?si=DhXGT2n3o6bXp7fE",
      title: "Practice Exercises - Part 5"
    },
    {
      url: "https://youtu.be/JNFdCgmMkPk?si=VfHw4KDQTo3bVPMA",
      title: "Advanced Basics - Part 6"
    },
    {
      url: "https://youtu.be/zIN54lhJtQU?si=LtAorLTybqQKGPJx",
      title: "Implementation Guide - Part 7"
    },
    {
      url: "https://youtu.be/aNC6LY34yVM?si=s4wAvxepWP-_apMq",
      title: "Final Review - Part 8"
    }
  ];

  const intermediateVideos = [
    {
      url: "https://youtu.be/uzF1Doc3cZQ?si=MArAHZYW-SBN5n40",
      title: "Intermediate Concepts - Part 1"
    },
    {
      url: "https://youtu.be/LwbKb2J8iy8?si=ef5L1RN4PyjUQPwH",
      title: "Advanced Techniques - Part 2"
    },
    {
      url: "https://youtu.be/MnyCbILmtOY?si=SRqtg8z6u5ahy7Ko",
      title: "Practical Applications - Part 3"
    },
    {
      url: "https://youtu.be/pkNdQ7TmxIw?si=trrVluwlTlKbyyuo",
      title: "Problem Solving - Part 4"
    },
    {
      url: "https://youtu.be/9T8uxp5hQ60?si=ZobF_GLzjY8zbB-U",
      title: "Complex Scenarios - Part 5"
    },
    {
      url: "https://youtu.be/_oFWg_NlKdo?si=Sbg1mP7DYzKC1g-K",
      title: "Professional Skills - Part 6"
    },
    {
      url: "https://youtu.be/swZFmJsU54s?si=wOFDne7eB_7PPGp4",
      title: "Industry Standards - Part 7"
    },
    {
      url: "https://youtu.be/_LxYNxeWpBo?si=Lks6BOSdaEmN-FzN",
      title: "Best Practices - Part 8"
    },
    {
      url: "https://youtu.be/uu0lOX6Ot3s?si=fDlwFlMm4_7kvMer",
      title: "Advanced Implementation - Part 9"
    },
    {
      url: "https://youtu.be/qdeIy9_fbxE?si=tKHTbR9WMmiG8j9Q",
      title: "Case Studies - Part 10"
    },
    {
      url: "https://youtu.be/u_GIT5MJAtc?si=cvCE-Cyn7jcl43t9",
      title: "Final Assessment - Part 11"
    }
  ];

  const kannadaVideos = [
    {
      url: "https://youtu.be/kPo4UAA0ZIM?si=VWIGL2o10gt2YKzU",
      title: "ಆರಂಭಿಕ ಕೌಶಲ್ಯಗಳ ಪರಿಚಯ - ಭಾಗ 1"
    },
    {
      url: "https://youtu.be/_m_nLjdSccA?si=dx5butpeMHC9nb-X",
      title: "ಮೂಲಭೂತ ಪರಿಕಲ್ಪನೆಗಳು - ಭಾಗ 2"
    },
    {
      url: "https://youtu.be/SQJUVcUQHes?si=Fhy_8Op9FqnQ4Fo4",
      title: "ಪ್ರಾರಂಭಿಸುವ ಮಾರ್ಗದರ್ಶಿ - ಭಾಗ 3"
    },
    {
      url: "https://youtu.be/ly8bo6kxDto?si=97llVrGqEigDW-J4",
      title: "ಮೂಲಭೂತ ತಂತ್ರಗಳು - ಭಾಗ 4"
    },
    {
      url: "https://youtu.be/7ztGAZgSL4A?si=IjzGiZdTzb9ppN2Y",
      title: "ಅಭ್ಯಾಸ ವ್ಯಾಯಾಮಗಳು - ಭಾಗ 5"
    },
    {
      url: "https://youtu.be/2KEoKmi14aQ?si=veSK7c0sv76EWhQ4",
      title: "ಮುಂದುವರಿದ ಮೂಲಭೂತಗಳು - ಭಾಗ 6"
    },
    {
      url: "https://youtu.be/laEnHuG4mpQ?si=DYXFlJAx6dmSLNbH",
      title: "ಅನುಷ್ಠಾನ ಮಾರ್ಗದರ್ಶಿ - ಭಾಗ 7"
    },
    {
      url: "https://youtu.be/RlCdYTxtjhE?si=-QjTLtl1Uy_yS3qu",
      title: "ಪ್ರಾಯೋಗಿಕ ಅಭ್ಯಾಸ - ಭಾಗ 8"
    },
    {
      url: "https://youtu.be/61C2vkdl_Uw?si=yJDOj1VWD6DNwcvZ",
      title: "ಕೌಶಲ್ಯ ಅಭಿವೃದ್ಧಿ - ಭಾಗ 9"
    },
    {
      url: "https://youtu.be/UioLyiUvKwc?si=B3mi3jUsMpFxSHUQ",
      title: "ಮುಂದುವರಿದ ಅಭ್ಯಾಸ - ಭಾಗ 10"
    },
    {
      url: "https://youtu.be/Y2mgOAaoAv0?si=iv73TGTier6u0ce7",
      title: "ಅಂತಿಮ ಪರಿಶೀಲನೆ - ಭಾಗ 11"
    }
  ];

  const intermediateKannadaVideos = [
    {
      url: "https://youtu.be/DTXs7tEXaoY?si=mFaXKxUtTLT_1S4F",
      title: "ಮಧ್ಯಮ ಹಂತದ ಪರಿಕಲ್ಪನೆಗಳು - ಭಾಗ 1"
    },
    {
      url: "https://youtu.be/Wr6DBtXt-BA?si=wMhyE_UgSHy3_sI_",
      title: "ಮುಂದುವರಿದ ತಂತ್ರಗಳು - ಭಾಗ 2"
    },
    {
      url: "https://youtu.be/lr7h3CV_66E?si=IMpnIqM8KK_UfYEE",
      title: "ಪ್ರಾಯೋಗಿಕ ಅನ್ವಯಗಳು - ಭಾಗ 3"
    },
    {
      url: "https://youtu.be/FLVpO2IhUwc?si=v9cQsUzIxfnP-TvF",
      title: "ಸಮಸ್ಯೆ ಪರಿಹಾರ - ಭಾಗ 4"
    },
    {
      url: "https://youtu.be/BwH6dL62wZQ?si=_5-AOcnZvoaRVgt0",
      title: "ಸಂಕೀರ್ಣ ಸನ್ನಿವೇಶಗಳು - ಭಾಗ 5"
    },
    {
      url: "https://youtu.be/M8rE5A7MWUM?si=PL1SHZwvnDY1pxUD",
      title: "ವೃತ್ತಿಪರ ಕೌಶಲ್ಯಗಳು - ಭಾಗ 6"
    },
    {
      url: "https://youtu.be/MX2Q_3MkrrY?si=qKLU2ZH9fgcVV0gn",
      title: "ಉದ್ಯಮ ಮಾನದಂಡಗಳು - ಭಾಗ 7"
    },
    {
      url: "https://youtu.be/FD0YpVGVFyk?si=qyTdI5llRlfuwv4n",
      title: "ಉತ್ತಮ ಅಭ್ಯಾಸಗಳು - ಭಾಗ 8"
    },
    {
      url: "https://youtu.be/QosIVlWPPQc?si=utU4Kke00UC-UDMv",
      title: "ಮುಂದುವರಿದ ಅನುಷ್ಠಾನ - ಭಾಗ 9"
    },
    {
      url: "https://youtu.be/sHxPAxmIE0M?si=LNx6I5r8FHarvSeU",
      title: "ಪ್ರಕರಣ ಅಧ್ಯಯನಗಳು - ಭಾಗ 10"
    },
    {
      url: "https://youtu.be/kygVXmqD3EY?si=tDTJxCHj__pI_q8S",
      title: "ತಂತ್ರಜ್ಞಾನ ಅನ್ವಯ - ಭಾಗ 11"
    },
    {
      url: "https://youtu.be/RGQKtp3xDsY?si=XG67ukJwjkTergYm",
      title: "ಪ್ರಾಜೆಕ್ಟ್ ನಿರ್ವಹಣೆ - ಭಾಗ 12"
    },
    {
      url: "https://youtu.be/rHHam5tRnWA?si=ysPo6lbfATeZ2IXA",
      title: "ಅಂತಿಮ ಮೌಲ್ಯಮಾಪನ - ಭಾಗ 13"
    }
  ];

  const advancedVideos = [
    {
      url: "https://youtu.be/jSeI6OfifCI?si=6Hbh58YyeiPWUYNL",
      title: "Advanced Concepts - Part 1"
    },
    {
      url: "https://youtu.be/nSEyOaagJv0?si=T4ny07u9PmYGD9J6",
      title: "Expert Techniques - Part 2"
    },
    {
      url: "https://youtu.be/2jOoxuGrg88?si=3uyWhwQZvfra7qf5",
      title: "Specialized Skills - Part 3"
    },
    {
      url: "https://youtu.be/-EGN4IEYhBg?si=X3x3j6wjwvNPEqac",
      title: "Professional Mastery - Part 4"
    },
    {
      url: "https://youtu.be/uiZEd4NZLws?si=rlgAPVShAY5k-2OW",
      title: "Advanced Applications - Part 5"
    },
    {
      url: "https://youtu.be/nFR7ef84rfY?si=UWRjne1anys3pU9q",
      title: "Expert Methodology - Part 6"
    },
    {
      url: "https://youtu.be/a3pMlnZMTVQ?si=bfkqfO6gDcM44xrw",
      title: "Advanced Strategies - Part 7"
    },
    {
      url: "https://youtu.be/GbrCQbGqOp0?si=AaPC7vqH0lYrtdIC",
      title: "Complex Problem Solving - Part 8"
    },
    {
      url: "https://youtu.be/GbrCQbGqOp0?si=Rk-QouZWdqL2x1tX",
      title: "Leadership Skills - Part 9"
    },
    {
      url: "https://youtu.be/btXhllVPGKk?si=Vuh4vk-BB6509E_a",
      title: "Innovation Techniques - Part 10"
    },
    {
      url: "https://youtu.be/-X4g8bLvMuU?si=f1-aOiRF0tLYLk0j",
      title: "Strategic Thinking - Part 11"
    },
    {
      url: "https://youtu.be/YrrItb1k-zA?si=URvDZVm4N44rXjyc",
      title: "Advanced Analytics - Part 12"
    },
    {
      url: "https://youtu.be/DMVr95-vXaA?si=cjIMoPf36OO0Xzcj",
      title: "Expert Implementation - Part 13"
    },
    {
      url: "https://youtu.be/zfIUGz-sPlc?si=7LTLo98dyCTmo0UN",
      title: "Specialized Frameworks - Part 14"
    },
    {
      url: "https://youtu.be/Rv_20zsq6TM?si=7e93hjbfiHpRWowY",
      title: "Advanced Optimization - Part 15"
    },
    {
      url: "https://youtu.be/Vd_LjqGU4_w?si=VOpe1Quhxh_4SuCJ",
      title: "Professional Excellence - Part 16"
    },
    {
      url: "https://youtu.be/zJSY8tbf_ys?si=TWi7fLj7ysqdXaVj",
      title: "Master Class Finale - Part 17"
    }
  ];

  const advancedKannadaVideos = [
    {
      url: "https://youtu.be/wqLTYUYmOt8?si=L4X8OcyFlofhmBwn",
      title: "ಮುಂದುವರಿದ ಪರಿಕಲ್ಪನೆಗಳು - ಭಾಗ 1"
    },
    {
      url: "https://youtu.be/r76e7c_h0iE?si=aSBlA07D5NuCRBs9",
      title: "ತಜ್ಞ ತಂತ್ರಗಳು - ಭಾಗ 2"
    },
    {
      url: "https://youtu.be/UMsljhmjsrE?si=CSO2RNpQ1nlBfkGH",
      title: "ವಿಶೇಷ ಕೌಶಲ್ಯಗಳು - ಭಾಗ 3"
    },
    {
      url: "https://youtu.be/faSA6pvS9c4?si=VTlOJI-WXcI89iPO",
      title: "ವೃತ್ತಿಪರ ಪಾಂಡಿತ್ಯ - ಭಾಗ 4"
    },
    {
      url: "https://youtu.be/U-rgP_dxLXs?si=ezxeVRMAaInnyd6x",
      title: "ಮುಂದುವರಿದ ಅನ್ವಯಗಳು - ಭಾಗ 5"
    },
    {
      url: "https://youtu.be/TyPREIFSNRM?si=HaK8q9f1ETiHroM2",
      title: "ತಜ್ಞ ಕಾರ್ಯವಿಧಾನ - ಭಾಗ 6"
    },
    {
      url: "https://youtu.be/nhaBtemznL0?si=PHmLP9HU3qg-e8mu",
      title: "ಮುಂದುವರಿದ ತಂತ್ರಗಳು - ಭಾಗ 7"
    },
    {
      url: "https://youtu.be/i-eFK9lMgHo?si=1e3fzIjO-VYw2pCt",
      title: "ಸಂಕೀರ್ಣ ಸಮಸ್ಯೆ ಪರಿಹಾರ - ಭಾಗ 8"
    },
    {
      url: "https://youtu.be/_r481QofRYA?si=3dc7Y6NM-tQqFrD7",
      title: "ನಾಯಕತ್ವ ಕೌಶಲ್ಯಗಳು - ಭಾಗ 9"
    },
    {
      url: "https://youtu.be/D3-3jXGOyzM?si=tVQeFZJqDXjobNnz",
      title: "ನವೀನ ತಂತ್ರಗಳು - ಭಾಗ 10"
    },
    {
      url: "https://youtu.be/3u1_5tKq4UA?si=iebMKEhmiQvsVCz0",
      title: "ಕಾರ್ಯತಂತ್ರದ ಚಿಂತನೆ - ಭಾಗ 11"
    },
    {
      url: "https://youtu.be/R1zK4-yu0e8?si=vJS_EtuTqD7PATuN",
      title: "ಮುಂದುವರಿದ ವಿಶ್ಲೇಷಣೆ - ಭಾಗ 12"
    },
    {
      url: "https://youtu.be/qHtquOVNWGE?si=v9YpvEVtE8C7enH_",
      title: "ತಜ್ಞ ಅನುಷ್ಠಾನ - ಭಾಗ 13"
    },
    {
      url: "https://youtu.be/JelnC_EFi6s?si=kGOqKn6JLvGSE4tz",
      title: "ಮಾಸ್ಟರ್ ಕ್ಲಾಸ್ ಅಂತಿಮ - ಭಾಗ 14"
    }
  ];

  const teluguVideos = [
    {
      url: "https://youtu.be/FCTTX45pHJU?si=v2eZ4XRUazIFej2F",
      title: "ప్రాథమిక దశ - భాగం 1"
    },
    {
      url: "https://youtu.be/Ka_dxnmvQ6Y?si=MILARs2Twfs7QKnx",
      title: "ప్రాథమిక దశ - భాగం 2"
    },
    {
      url: "https://youtu.be/dRE1NhfbcOc?si=Ldiwaw6P1MykA1w0",
      title: "ప్రాథమిక దశ - భాగం 3"
    },
    {
      url: "https://youtu.be/5wwD0n3_0pA?si=ZYwNfWyvuHED0PJU",
      title: "ప్రాథమిక దశ - భాగం 4"
    },
    {
      url: "https://youtu.be/IWRMzjuw4Wk?si=_YKqVa2N52dXdX1T",
      title: "ప్రాథమిక దశ - భాగం 5"
    },
    {
      url: "https://youtu.be/x9WSxy5H_QA?si=UmelvVWr-vSEXGDe",
      title: "ప్రాథమిక దశ - భాగం 6"
    },
    {
      url: "https://youtu.be/JqZguCVtUG4?si=9cQ6ZlaB3EJs4p0g",
      title: "ప్రాథమిక దశ - భాగం 7"
    },
    {
      url: "https://youtu.be/rDl_traf6yg?si=AIJjCLxwCY12UxBM",
      title: "ప్రాథమిక దశ - భాగం 8"
    },
    {
      url: "https://youtu.be/iLQYXZvBzjw?si=d3H3eRZIV1i8k5HK",
      title: "ప్రాథమిక దశ - భాగం 9"
    },
    {
      url: "https://youtu.be/P3lnsr4V8JU?si=-xjU7iN5RS9NsP0V",
      title: "ప్రాథమిక దశ - భాగం 10"
    }
  ];

  const intermediateTeluguVideos = [
    {
      url: "https://youtu.be/1gKm9R_5lsE?si=m2EBGniek5GjDGDN",
      title: "మధ్యమ దశ - భాగం 1"
    },
    {
      url: "https://youtu.be/KYGH4f5YLEs?si=Vi7deKLMCyjINOXx",
      title: "మధ్యమ దశ - భాగం 2"
    },
    {
      url: "https://youtu.be/u4DYjkEinw4?si=D2-RAY-HmBkBSOC7",
      title: "మధ్యమ దశ - భాగం 3"
    },
    {
      url: "https://youtu.be/N_sUYLU-ANI?si=s1wuHwkTk2I3oGaA",
      title: "మధ్యమ దశ - భాగం 4"
    },
    {
      url: "https://youtu.be/8DGFfKnTey4?si=Rl1J-ENYKeZ8sw7U",
      title: "మధ్యమ దశ - భాగం 5"
    },
    {
      url: "https://youtu.be/UOPthZvCb9s?si=b7dBQ3Dj2UIIOJ_K",
      title: "మధ్యమ దశ - భాగం 6"
    },
    {
      url: "https://youtu.be/fsQFamCe4SU?si=6oPnG0pP8MqY7o55",
      title: "మధ్యమ దశ - భాగం 7"
    },
    {
      url: "https://youtu.be/ButajZO42Io?si=BqIYlNjcb8-5wh51",
      title: "మధ్యమ దశ - భాగం 8"
    },
    {
      url: "https://youtu.be/9pwjpONzlhA?si=57Y7uiEmkJpIiAT5",
      title: "మధ్యమ దశ - భాగం 9"
    },
    {
      url: "https://youtu.be/NpOUheL1-aM?si=xWMnQxdulT14Y7Nf",
      title: "మధ్యమ దశ - భాగం 10"
    },
    {
      url: "https://youtu.be/ENJ_Ggfn0-0?si=5UnsIqEKrR6dOCwJ",
      title: "మధ్యమ దశ - భాగం 11"
    },
    {
      url: "https://youtu.be/_uFiLcNryB0?si=kfFXN-wAcLG9emoz",
      title: "మధ్యమ దశ - భాగం 12"
    },
    {
      url: "https://youtu.be/KlAbJr0QW4s?si=SKKXUa9DVox-f2E7",
      title: "మధ్యమ దశ - భాగం 13"
    },
    {
      url: "https://youtu.be/-RQujyP0IoA?si=tZ2801dHJ1SXiqW6",
      title: "మధ్యమ దశ - భాగం 14"
    },
    {
      url: "https://youtu.be/P0DldzWF-zQ?si=3X7mfY0BsmklOkiA",
      title: "మధ్యమ దశ - భాగం 15"
    },
    {
      url: "https://youtu.be/3F_po29sKPs?si=VCf7ZY617pe6xQx1",
      title: "మధ్యమ దశ - భాగం 16"
    }
  ];

  const advancedTeluguVideos = [
    {
      url: "https://youtu.be/U4rOQdCL9Cg?si=CUqCzY0ODfIPqOqS",
      title: "ఉన్నత దశ - భాగం 1"
    },
    {
      url: "https://youtu.be/VuTib3RZRYM?si=OvbZ76AizpMZuwIs",
      title: "ఉన్నత దశ - భాగం 2"
    },
    {
      url: "https://youtu.be/oPTPfj1MjLs?si=IlPpzKLn_H1KwBkm",
      title: "ఉన్నత దశ - భాగం 3"
    },
    {
      url: "https://youtu.be/prRKO53nNbE?si=rXWcuIINyPLajBC3",
      title: "ఉన్నత దశ - భాగం 4"
    },
    {
      url: "https://youtu.be/N6o8M0WuGoc?si=G-DYYhTH-PNgp5vC",
      title: "ఉన్నత దశ - భాగం 5"
    },
    {
      url: "https://youtu.be/-EyjRU0deQg?si=GpLFqHY3gOuAOV9H",
      title: "ఉన్నత దశ - భాగం 6"
    },
    {
      url: "https://youtu.be/CDmlKX2ByHA?si=I7Sd0UQ2SoctHDve",
      title: "ఉన్నత దశ - భాగం 7"
    },
    {
      url: "https://youtu.be/IOvXwrQlAoQ?si=dLNdm6TmYB0BmaEe",
      title: "ఉన్నత దశ - భాగం 8"
    },
    {
      url: "https://youtu.be/6WXO76gvyaY?si=Z8lM--zJWBKRdZmw",
      title: "ఉన్నత దశ - భాగం 9"
    },
    {
      url: "https://youtu.be/ytYmzGFBMyE?si=t5FaSwJcDrZqZ34Y",
      title: "ఉన్నత దశ - భాగం 10"
    },
    {
      url: "https://youtu.be/dZWPAtRqO30?si=oxkiGPh_nIrxL5SW",
      title: "ఉన్నత దశ - భాగం 11"
    },
    {
      url: "https://youtu.be/n3PGaGE2C3g?si=csoYHjTJPByDA3ql",
      title: "ఉన్నత దశ - భాగం 12"
    },
    {
      url: "https://youtu.be/7TBUY1IOixo?si=IYadRU92E0AHJ7Ae",
      title: "ఉన్నత దశ - భాగం 13"
    },
    {
      url: "https://youtu.be/LWkuxzIFhko?si=3FG2tfltxboBPbpb",
      title: "ఉన్నత దశ - భాగం 14"
    },
    {
      url: "https://youtu.be/LWkuxzIFhko?si=I8-Ep8O45kCPHoMJ",
      title: "ఉన్నత దశ - భాగం 15"
    },
    {
      url: "https://youtu.be/Do0O-ixRiN4?si=s13KlXZUm4AvjOxD",
      title: "ఉన్నత దశ - భాగం 16"
    },
    {
      url: "https://youtu.be/EGgnMJnNchQ?si=FY8KoWKtMknYSSzA",
      title: "ఉన్నత దశ - భాగం 17"
    },
    {
      url: "https://youtu.be/WN6Fk6kNJes?si=Dd8EdLDViutlChkA",
      title: "ఉన్నత దశ - భాగం 18"
    },
    {
      url: "https://youtu.be/IGCaGbMADq4?si=RZN4a-5qfxKzF20Z",
      title: "ఉన్నత దశ - భాగం 19"
    },
    {
      url: "https://youtu.be/Cj0kf0IqMUs?si=2P1lW_Zl6G6thIZh",
      title: "ఉన్నత దశ - భాగం 20"
    },
    {
      url: "https://youtu.be/Lt6LZSTonB4?si=eRCA9C4NCqfid0ws",
      title: "ఉన్నత దశ - భాగం 21"
    }
  ];

  return (
    <div className="space-y-6">
      {selectedLevel ? (
        <div>
          <Button variant="outline" onClick={handleBackToLevels} className="mb-4">
            <ArrowLeft className="w-4 h-4 mr-2" />
            {t('dashboard.courses.backToLevels')}
          </Button>
          {/* Video content would go here */}
        </div>
      ) : (
        <div>
          <h2 className="text-2xl font-bold mb-6">{t('dashboard.courses.title')}</h2>
          
          {levels.map((level) => {
            const isUnlocked = isLevelUnlocked(level.level);
            const isCompleted = isLevelCompleted(level.level);
            const totalVideos = getTotalVideosForLevel(level.id, language);
            const progress = getLevelProgress(level.id, totalVideos);

            return (
              <Card key={level.id} className={`${!isUnlocked ? "opacity-60" : ""} ${isCompleted ? "border-green-200 bg-green-50/50" : ""}`}>
                <CardContent className="p-6">
                  <div className="flex justify-between items-start">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-3">
                        <Badge variant={isCompleted ? "default" : "secondary"} className="mb-2">
                          {isCompleted ? t('dashboard.courses.completed') : (isUnlocked ? t('dashboard.courses.unlocked') : t('dashboard.courses.locked'))}
                        </Badge>
                        {isCompleted && <CheckCircle className="w-5 h-5 text-green-600" />}
                        {!isUnlocked && <Lock className="w-5 h-5 text-muted-foreground" />}
                      </div>
                      
                      <h3 className="text-lg font-bold mb-2">{t(level.titleKey)}</h3>
                      <p className="text-muted-foreground mb-4">{t(level.descriptionKey)}</p>
                      
                      <p className="text-sm text-muted-foreground mb-4">
                        {totalVideos} {t('dashboard.courses.videos')} • {Math.round(progress)}% {t('dashboard.courses.progress')}
                      </p>
                      
                      {isUnlocked && (
                        <div className="space-y-2">
                          <Progress value={progress} className="h-2" />
                        </div>
                      )}
                    </div>
                    
                    <Button 
                      size="lg" 
                      disabled={!isUnlocked}
                      onClick={() => handleStartLevel(level.level)}
                    >
                      {isUnlocked ? (progress > 0 ? t('dashboard.courses.continueLevel') : t('dashboard.courses.startLevel')) : t('dashboard.courses.locked')}
                      {isUnlocked && <ArrowRight className="w-4 h-4 ml-2" />}
                    </Button>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
