import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Target, Users, Award, TrendingUp } from "lucide-react";

interface AboutPageProps {
  language?: string;
}

export function AboutPage({ language = 'en' }: AboutPageProps) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold mb-2">About Us</h2>
        <p className="text-muted-foreground">
          Rural Career Path (RCP): Turning aspirations into opportunities.
        </p>
      </div>

      {/* Introduction */}
      <Card>
        <CardContent className="p-6">
          <p className="text-muted-foreground leading-relaxed text-lg">
            At RCP, we believe that talent is universal, but opportunities are not. Millions of rural youth face barriers such as lack of career guidance, limited access to skills, and fewer job opportunities. We exist to change that by bridging the gap between ambition and opportunity.
          </p>
        </CardContent>
      </Card>

      {/* Vision */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Target className="w-5 h-5 mr-2" />
            Our Vision
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed">
            To empower rural youth with equal access to career guidance, skills, and opportunities, enabling them to achieve economic independence and build dignified, aspirational futures.
          </p>
        </CardContent>
      </Card>

      {/* Mission */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Users className="w-5 h-5 mr-2" />
            Our Mission
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground leading-relaxed">
            To bridge the gap between ambition and opportunity by providing personalized learning roadmaps, accessible training, mentorship, and strong industry linkages, ensuring every rural learner can transition into meaningful and sustainable careers.
          </p>
        </CardContent>
      </Card>

      {/* What We Address */}
      <Card>
        <CardHeader>
          <CardTitle>Challenges We Address</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <h4 className="font-semibold text-destructive">Current Challenges</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-destructive rounded-full mr-2 mt-2 flex-shrink-0"></span>
                    High dropout rates from formal education
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-destructive rounded-full mr-2 mt-2 flex-shrink-0"></span>
                    Low employability due to lack of relevant skills
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-destructive rounded-full mr-2 mt-2 flex-shrink-0"></span>
                    Limited career guidance and awareness
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-destructive rounded-full mr-2 mt-2 flex-shrink-0"></span>
                    Digital access gaps in rural areas
                  </li>
                </ul>
              </div>
              <div className="space-y-3">
                <h4 className="font-semibold text-emerald-600">Our Solutions</h4>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                    Mobile-friendly, multilingual content
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                    Integration with government schemes (PMKVY)
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                    Personalized career roadmaps
                  </li>
                  <li className="flex items-start">
                    <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2 mt-2 flex-shrink-0"></span>
                    Partnership with local NGOs for trust
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* What We Offer */}
      <Card>
        <CardContent className="p-6">
          <h2 className="text-xl font-bold text-emerald-800 mb-4">What We Offer</h2>
          <p className="text-muted-foreground mb-6">
            We address critical challenges such as high dropout rates, low employability, limited career guidance, 
            and digital access gaps in rural areas.
          </p>
          
          <div className="space-y-3">
            <div className="flex items-center">
              <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></span>
              <span className="text-sm">Mobile-friendly, multilingual content accessible anywhere</span>
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></span>
              <span className="text-sm">Integration with government schemes like PMKVY</span>
            </div>
            <div className="flex items-center">
              <span className="w-2 h-2 bg-emerald-500 rounded-full mr-3"></span>
              <span className="text-sm">Personalized career roadmaps and skill-based training</span>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Key Features */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center">
            <Award className="w-5 h-5 mr-2" />
            Key Features
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="font-semibold mb-2 text-primary">Skill Development</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Digital literacy training</li>
                <li>• Language and communication skills</li>
                <li>• Technical and vocational training</li>
                <li>• Soft skills development</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-2 text-primary">Career Support</h4>
              <ul className="space-y-1 text-sm text-muted-foreground">
                <li>• Personalized career roadmaps</li>
                <li>• Job matching and placement</li>
                <li>• Interview preparation</li>
                <li>• Mentorship programs</li>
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
            Our Partners
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground mb-6">
            We collaborate with leading institutions and organizations to provide comprehensive career development solutions.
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
          <CardTitle>Contact Us</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div>
              <h4 className="font-semibold mb-2">Get in Touch</h4>
              <p className="text-muted-foreground mb-4">
                For inquiries, support, or partnership opportunities, reach out to us:
              </p>
            </div>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <span className="font-medium">Phone:</span>
                <span>8147555359</span>
              </div>
              <div className="flex items-center space-x-3">
                <span className="font-medium">Email:</span>
                <span>rural@gmail.com</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Call to Action */}
      <Card className="bg-gradient-to-r from-primary/5 to-primary/10 border-primary/20">
        <CardContent className="p-6 text-center">
          <h3 className="text-lg font-semibold mb-2">Join Our Community</h3>
          <p className="text-muted-foreground">
            If you want to build your career and contribute to rural development, you are welcome to join our platform. 
            You can participate as a learner, mentor, or community partner based on available opportunities and your interests.
          </p>
        </CardContent>
      </Card>
    </div>
  );
}