import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Globe, Check } from "lucide-react";
import { getTranslation, type Language } from "@/lib/translations";

const languages = [
  { code: 'hi', name: 'हिन्दी', nativeName: 'Hindi' },
  { code: 'en', name: 'English', nativeName: 'English' },
  { code: 'kn', name: 'ಕನ್ನಡ', nativeName: 'Kannada' },
  { code: 'te', name: 'తెలుగు', nativeName: 'Telugu' }
];

interface LanguageSelectorProps {
  onLanguageSelect: (language: string) => void;
}

export function LanguageSelector({ onLanguageSelect }: LanguageSelectorProps) {
  const [selectedLang, setSelectedLang] = useState<string>('');

  const t = (key: string) => getTranslation(selectedLang as Language || 'en', key);

  const handleLanguageSelect = (langCode: string) => {
    setSelectedLang(langCode);
  };

  const handleContinue = () => {
    if (selectedLang) {
      onLanguageSelect(selectedLang);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary/5 to-secondary/5 flex items-center justify-center p-4">
      <Card className="w-full max-w-md p-8 shadow-xl">
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-gradient-to-r from-primary to-secondary rounded-full flex items-center justify-center mx-auto mb-4">
            <Globe className="w-8 h-8 text-white" />
          </div>
          <h1 className="text-2xl font-bold text-foreground mb-2">
            {t('languageSelector.title')}
          </h1>
          <p className="text-muted-foreground">
            {t('languageSelector.subtitle')}
          </p>
        </div>

        <div className="space-y-3">
          {languages.map((lang) => (
            <button
              key={lang.code}
              onClick={() => handleLanguageSelect(lang.code)}
              className={`w-full p-4 rounded-lg border-2 transition-all duration-200 flex items-center justify-between ${
                selectedLang === lang.code
                  ? 'border-primary bg-primary/5 shadow-md'
                  : 'border-border hover:border-primary/50 hover:bg-accent/50'
              }`}
            >
              <div className="flex flex-col items-start">
                <span className="text-lg font-semibold">{lang.name}</span>
                <span className="text-sm text-muted-foreground">{lang.nativeName}</span>
              </div>
              {selectedLang === lang.code && (
                <Check className="w-6 h-6 text-primary" />
              )}
            </button>
          ))}
        </div>

        <Button
          onClick={handleContinue}
          disabled={!selectedLang}
          size="lg"
          className="w-full mt-8"
        >
          {t('languageSelector.continue')}
        </Button>
      </Card>
    </div>
  );
}