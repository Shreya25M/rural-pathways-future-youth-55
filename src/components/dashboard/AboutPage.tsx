import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Users, Award, TrendingUp } from "lucide-react";
import { getTranslation, type Language } from "@/lib/translations";

interface AboutPageProps {
  language?: string;
}

export function AboutPage({ language = 'en' }: AboutPageProps) {
  const t = (key: string) => getTranslation(language as Language, key);
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">{t('about.title')}</h2>
        <p className="text-muted-foreground">
          {t('about.subtitle')}
        </p>
      </div>

      {/* Introduction */}
      <Card>
        <CardContent className="p-6">
          <p className="text-muted-foreground leading-relaxed text-lg">
            {t('about.introduction')}
          </p>
        </CardContent>
      </Card>

      {/* Vision */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Target className="w-5 h-5 mr-2" />
            {t('about.visionTitle')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed">
            {t('about.vision')}
          </p>
        </CardContent>
      </Card>

      {/* Mission */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="w-5 h-5 mr-2" />
            {t('about.missionTitle')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed">
            {t('about.mission')}
          </p>
        </CardContent>
      </Card>

      {/* What We Address */}
      <Card>
        <CardHeader>
          <CardTitle>{t('about.challengesTitle')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="font-semibold text-destructive">{t('about.currentChallenges')}</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {t('about.challenges')?.split(',').map((challenge, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-destructive rounded-full mr-2 mt-2 flex-shrink-0"></span>
                      {challenge.trim()}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-emerald-600">{t('about.ourSolutions')}</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {t('about.solutions')?.split(',').map((solution, index) => (
                    <li key={index} className="flex items-start">
                      <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                      {solution.trim()}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* What We Offer */}
      <Card>
        <CardContent className="p-6">
          <h2 className="text-xl font-bold text-emerald-800 mb-4">{t('about.whatWeOfferTitle')}</h2>
          <p className="text-muted-foreground mb-6">
            {t('about.whatWeOfferDesc')}
          </p>
          
          <div className="space-y-3">
            {t('about.offerFeatures')?.split(',').map((feature, index) => (
              <div key={index} className="flex items-center">
                <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></span>
                <span className="text-sm">{feature.trim()}</span>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Key Features */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Award className="w-5 h-5 mr-2" />
            {t('about.keyFeaturesTitle')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2 text-primary">{t('about.skillDevelopmentTitle')}</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {t('about.skillFeatures')?.split(',').map((skill, index) => (
                  <li key={index}>• {skill.trim()}</li>
                ))}
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-primary">{t('about.careerSupportTitle')}</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                {t('about.careerFeatures')?.split(',').map((feature, index) => (
                  <li key={index}>• {feature.trim()}</li>
                ))}
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Partners */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="w-5 h-5 mr-2" />
            {t('about.partnersTitle')}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-6">
            {t('about.partnersDesc')}
          </p>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 border rounded-lg">
              <div className="h-16 bg-gradient-to-r from-primary/10 to-primary/20 rounded-lg mb-3 flex items-center justify-center">
                <span className="font-bold text-primary text-lg">BMSIT&M</span>
              </div>
              <h4 className="font-semibold mb-2">BMS Institute of Technology & Management</h4>
              <p className="text-sm text-muted-foreground">
                Leading engineering institution providing technical education and skill development programs.
              </p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="h-16 bg-gradient-to-r from-emerald-100 to-emerald-200 rounded-lg mb-3 flex items-center justify-center">
                <span className="font-bold text-emerald-700 text-lg">NXT Sync</span>
              </div>
              <h4 className="font-semibold mb-2">NXT Sync</h4>
              <p className="text-sm text-muted-foreground">
                Technology partner enabling seamless integration and digital transformation solutions.
              </p>
            </div>
            <div className="text-center p-4 border rounded-lg">
              <div className="h-16 bg-gradient-to-r from-blue-100 to-blue-200 rounded-lg mb-3 flex items-center justify-center">
                <span className="font-bold text-blue-700 text-sm">NCS</span>
              </div>
              <h4 className="font-semibold mb-2">National Career Service</h4>
              <p className="text-sm text-muted-foreground">
                Government initiative connecting job seekers with employers and providing career guidance.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Contact Information */}
      <Card>
        <CardHeader>
          <CardTitle>{t('about.contactTitle')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">{t('about.getInTouch')}</h4>
              <p className="text-muted-foreground mb-4">
                {t('about.contactDesc')}
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <span className="font-medium">{t('about.phone')}</span>
                <span>8147555359</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="font-medium">{t('about.email')}</span>
                <span>rural@gmail.com</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Call to Action */}
      <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
        <CardContent className="p-6 text-center">
          <h3 className="text-lg font-semibold mb-2">{t('about.joinCommunityTitle')}</h3>
          <p className="text-muted-foreground">
            {t('about.joinCommunityDesc')}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}