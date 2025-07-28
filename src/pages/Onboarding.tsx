import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { LanguageSelector } from "@/components/LanguageSelector";
import { ChevronRight, Headphones, BookOpen, Users, Trophy } from "lucide-react";
import heroImage from "@/assets/hero-audio.jpg";

const interests = [
  { id: "motivation", name: "Motivation", icon: Trophy, color: "bg-orange-500" },
  { id: "fiction", name: "Fiction", icon: BookOpen, color: "bg-purple-500" },
  { id: "business", name: "Business", icon: Users, color: "bg-blue-500" },
  { id: "exam-prep", name: "Exam Preparation", icon: BookOpen, color: "bg-green-500" },
  { id: "self-help", name: "Self Help", icon: Trophy, color: "bg-yellow-500" },
  { id: "history", name: "History", icon: BookOpen, color: "bg-red-500" },
  { id: "technology", name: "Technology", icon: Users, color: "bg-cyan-500" },
  { id: "spirituality", name: "Spirituality", icon: Trophy, color: "bg-indigo-500" },
];

export default function Onboarding() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [selectedLanguages, setSelectedLanguages] = useState<string[]>([]);
  const [selectedInterests, setSelectedInterests] = useState<string[]>([]);

  const handleLanguageToggle = (languageCode: string) => {
    setSelectedLanguages(prev => 
      prev.includes(languageCode)
        ? prev.filter(l => l !== languageCode)
        : [...prev, languageCode]
    );
  };

  const handleInterestToggle = (interestId: string) => {
    setSelectedInterests(prev => 
      prev.includes(interestId)
        ? prev.filter(i => i !== interestId)
        : [...prev, interestId]
    );
  };

  const handleNext = () => {
    if (step < 3) {
      setStep(step + 1);
    } else {
      // Complete onboarding - redirect to main app
      navigate("/home");
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1: return true; // Welcome step
      case 2: return selectedLanguages.length > 0;
      case 3: return selectedInterests.length > 0;
      default: return false;
    }
  };

  return (
    <div className="min-h-screen bg-background">
      {/* Progress Bar */}
      <div className="w-full bg-muted h-1">
        <div 
          className="h-full bg-gradient-to-r from-primary to-primary-glow transition-all duration-500"
          style={{ width: `${(step / 3) * 100}%` }}
        />
      </div>

      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {step === 1 && (
          <div className="text-center space-y-8">
            {/* Hero Section */}
            <div className="space-y-6">
              <div className="relative mx-auto w-full max-w-2xl">
                <img 
                  src={heroImage} 
                  alt="Audio streaming experience" 
                  className="w-full h-64 object-cover rounded-2xl shadow-card"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-background/80 to-transparent rounded-2xl" />
                <div className="absolute bottom-6 left-6 right-6 text-left">
                  <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-2">
                    Welcome to <span className="text-primary">Shravan</span>
                  </h1>
                  <p className="text-xl text-muted-foreground">
                    Your gateway to Indian audio content
                  </p>
                </div>
              </div>

              <div className="grid md:grid-cols-3 gap-6 max-w-4xl mx-auto">
                <Card className="p-6 text-center bg-gradient-to-br from-card to-muted border-border">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Headphones className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Premium Audio</h3>
                  <p className="text-sm text-muted-foreground">
                    High-quality audiobooks and podcasts in multiple Indian languages
                  </p>
                </Card>

                <Card className="p-6 text-center bg-gradient-to-br from-card to-muted border-border">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <BookOpen className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Rich Content</h3>
                  <p className="text-sm text-muted-foreground">
                    From fiction to exam prep, discover content that matters to you
                  </p>
                </Card>

                <Card className="p-6 text-center bg-gradient-to-br from-card to-muted border-border">
                  <div className="w-12 h-12 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Users className="w-6 h-6 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">For Everyone</h3>
                  <p className="text-sm text-muted-foreground">
                    Content for learners, professionals, and entertainment seekers
                  </p>
                </Card>
              </div>
            </div>

            <Button 
              onClick={handleNext}
              className="text-lg px-8 py-3 h-auto"
            >
              Get Started
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        )}

        {step === 2 && (
          <div className="max-w-4xl mx-auto">
            <LanguageSelector
              selectedLanguages={selectedLanguages}
              onLanguageToggle={handleLanguageToggle}
              multiSelect={true}
            />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-6">
            <div className="text-center space-y-2">
              <h2 className="text-2xl font-bold text-foreground">
                What interests you?
              </h2>
              <p className="text-muted-foreground">
                Choose your favorite topics to get personalized recommendations
              </p>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 max-w-4xl mx-auto">
              {interests.map((interest) => {
                const isSelected = selectedInterests.includes(interest.id);
                const Icon = interest.icon;
                
                return (
                  <Card
                    key={interest.id}
                    className={`
                      relative cursor-pointer transition-all duration-200 hover:scale-105
                      ${isSelected 
                        ? 'bg-gradient-to-br from-primary to-primary-glow border-primary shadow-primary text-primary-foreground' 
                        : 'bg-card border-border hover:border-primary/50'
                      }
                    `}
                    onClick={() => handleInterestToggle(interest.id)}
                  >
                    <div className="p-6 text-center space-y-3">
                      <div className={`
                        w-12 h-12 rounded-full flex items-center justify-center mx-auto
                        ${isSelected ? 'bg-primary-foreground/20' : interest.color}
                      `}>
                        <Icon className={`
                          w-6 h-6 
                          ${isSelected ? 'text-primary-foreground' : 'text-white'}
                        `} />
                      </div>
                      
                      <div className={`
                        font-medium
                        ${isSelected ? 'text-primary-foreground' : 'text-foreground'}
                      `}>
                        {interest.name}
                      </div>

                      {isSelected && (
                        <div className="absolute top-2 right-2 w-5 h-5 bg-primary-foreground rounded-full flex items-center justify-center">
                          <ChevronRight className="w-3 h-3 text-primary" />
                        </div>
                      )}
                    </div>
                  </Card>
                );
              })}
            </div>

            {selectedInterests.length > 0 && (
              <div className="text-center pt-4">
                <p className="text-sm text-muted-foreground">
                  {selectedInterests.length} interest{selectedInterests.length > 1 ? 's' : ''} selected
                </p>
              </div>
            )}
          </div>
        )}

        {step > 1 && (
          <div className="flex justify-center mt-8">
            <Button 
              onClick={handleNext}
              disabled={!canProceed()}
              className="px-8 py-3 text-lg h-auto"
            >
              {step === 3 ? 'Complete Setup' : 'Continue'}
              <ChevronRight className="w-5 h-5 ml-2" />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}