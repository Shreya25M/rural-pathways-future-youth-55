import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { InputOTP, InputOTPGroup, InputOTPSlot } from "@/components/ui/input-otp";
import { Phone, Mail, ArrowRight, ArrowLeft } from "lucide-react";
import rcpLogo from "@/assets/rcp-logo.png";
import { getTranslation, type Language } from "@/lib/translations";

interface LoginPageProps {
  onLoginSuccess: () => void;
  language?: Language;
}

export const LoginPage = ({ onLoginSuccess, language = 'en' }: LoginPageProps) => {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [email, setEmail] = useState("");
  const [activeTab, setActiveTab] = useState("phone");
  const [step, setStep] = useState<'input' | 'otp'>('input');
  const [otp, setOtp] = useState("");
  const [isAutoFillEnabled, setIsAutoFillEnabled] = useState(false);
  const [contactInfo, setContactInfo] = useState("");
  const [timeLeft, setTimeLeft] = useState(60);

  const t = (key: string) => getTranslation(language, key);

  const handlePhoneLogin = () => {
    if (phoneNumber.length === 10) {
      setContactInfo(`+91 ${phoneNumber}`);
      setStep('otp');
      setTimeLeft(60);
      setIsAutoFillEnabled(true);
    }
  };

  const handleEmailLogin = () => {
    if (email.includes("@")) {
      setContactInfo(email);
      setStep('otp');
      setTimeLeft(60);
      setIsAutoFillEnabled(true);
    }
  };

  const handleOtpVerification = () => {
    if (otp.length === 6) {
      onLoginSuccess();
    }
  };

  const handleBackToInput = () => {
    setStep('input');
    setOtp("");
    setTimeLeft(60);
  };

  const handleResendCode = () => {
    // Simulate resending code
    setOtp("");
    setTimeLeft(60);
    setIsAutoFillEnabled(true);
  };

  useEffect(() => {
    let interval: ReturnType<typeof setInterval> | undefined;
    if (step === 'otp' && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(time => time - 1);
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [step, timeLeft]);

  if (step === 'otp') {
    return (
      <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-4">
        <Card className="w-full max-w-md">
          <CardHeader className="text-center space-y-2">
            <CardTitle className="text-2xl font-bold text-foreground">
              {t('otp.title')}
            </CardTitle>
            <CardDescription className="text-muted-foreground">
              {t('otp.subtitle')} <br />
              <span className="font-medium text-foreground">{contactInfo}</span>
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-6">
            <div className="text-center mb-4">
              <p className="text-sm text-muted-foreground">
                {t('otp.timeRemaining')}: {Math.floor(timeLeft / 60)}:{(timeLeft % 60).toString().padStart(2, '0')}
              </p>
            </div>
            <div className="space-y-4">
              <Label htmlFor="otp" className="text-center block">
                {t('otp.enterCode')}
              </Label>
              <div className="flex justify-center">
                <InputOTP
                  maxLength={6}
                  value={otp}
                  onChange={(value) => setOtp(value)}
                  autoComplete="one-time-code"
                >
                  <InputOTPGroup>
                    <InputOTPSlot index={0} />
                    <InputOTPSlot index={1} />
                    <InputOTPSlot index={2} />
                    <InputOTPSlot index={3} />
                    <InputOTPSlot index={4} />
                    <InputOTPSlot index={5} />
                  </InputOTPGroup>
                </InputOTP>
              </div>
              
              {isAutoFillEnabled && (
                <div className="text-center">
                  <p className="text-xs text-muted-foreground">
                    {t('otp.autoFillHint')} 
                  </p>
                </div>
              )}
            </div>
            
            <div className="space-y-4">
              <Button 
                onClick={handleOtpVerification}
                disabled={otp.length !== 6}
                className="w-full"
              >
                {t('otp.verifyCode')}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
              
              <Button 
                variant="outline"
                onClick={handleBackToInput}
                className="w-full"
              >
                <ArrowLeft className="h-4 w-4 mr-2" />
                {t('otp.back')}
              </Button>
            </div>
            
            <div className="text-center">
              <p className="text-sm text-muted-foreground mb-2">
                {t('otp.didntReceive')}
              </p>
              <Button 
                variant="link" 
                onClick={handleResendCode}
                disabled={timeLeft > 0}
                className="text-primary p-0 h-auto font-medium disabled:opacity-50"
              >
                {timeLeft > 0 ? `${t('otp.resendIn')} ${timeLeft}s` : t('otp.resendCode')}
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-subtle flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center space-y-2">
          <div className="flex justify-center mb-4">
            <img src={rcpLogo} alt="RCP Logo" className="w-16 h-16" />
          </div>
          <CardTitle className="text-2xl font-bold text-foreground">
            {t('login.title')}
          </CardTitle>
          <CardDescription className="text-muted-foreground">
            {t('login.subtitle')}
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="phone" className="flex items-center gap-2">
                <Phone className="h-4 w-4" />
                {t('login.phone')}
              </TabsTrigger>
              <TabsTrigger value="email" className="flex items-center gap-2">
                <Mail className="h-4 w-4" />
                {t('login.email')}
              </TabsTrigger>
            </TabsList>
            
            <TabsContent value="phone" className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="phone">{t('login.phoneNumber')}</Label>
                <div className="flex">
                  <span className="inline-flex items-center px-3 rounded-l-md border border-r-0 border-input bg-muted text-muted-foreground text-sm">
                    +91
                  </span>
                  <Input
                    id="phone"
                    type="tel"
                    placeholder={t('login.phonePlaceholder')}
                    value={phoneNumber}
                    onChange={(e) => setPhoneNumber(e.target.value.replace(/\D/g, '').slice(0, 10))}
                    className="rounded-l-none"
                  />
                </div>
              </div>
              <Button 
                onClick={handlePhoneLogin}
                disabled={phoneNumber.length !== 10}
                className="w-full"
              >
                {t('login.continueWithPhone')}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </TabsContent>
            
            <TabsContent value="email" className="space-y-4 mt-6">
              <div className="space-y-2">
                <Label htmlFor="email">{t('login.emailAddress')}</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder={t('login.emailPlaceholder')}
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
              <Button 
                onClick={handleEmailLogin}
                disabled={!email.includes("@")}
                className="w-full"
              >
                {t('login.continueWithEmail')}
                <ArrowRight className="h-4 w-4 ml-2" />
              </Button>
            </TabsContent>
          </Tabs>
          
          <div className="mt-6 text-center">
            <p className="text-sm text-muted-foreground">
              {t('login.termsText')}
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
};