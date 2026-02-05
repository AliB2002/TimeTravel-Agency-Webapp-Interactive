"use client";

import { useState } from "react";
import { Navigation } from "@/components/navigation";
import { HeroSection } from "@/components/hero-section";
import { AboutSection } from "@/components/about-section";
import { DestinationsSection } from "@/components/destinations-section";
import { AIAssistantSection } from "@/components/ai-assistant-section";
import { BookingSection } from "@/components/booking-section";
import { Footer } from "@/components/footer";
import { ChatWidget } from "@/components/chat-widget";
import { ContentPanel, useContentSettings } from "@/components/content-panel";

export default function HomePage() {
  const [aiInitialQuestion, setAiInitialQuestion] = useState<string>("");
  const { settings, setSettings, getHeroImage, isLoaded } = useContentSettings();

  const handleAskAI = (question: string) => {
    setAiInitialQuestion(question);
  };

  // Show nothing until settings are loaded from localStorage
  if (!isLoaded) {
    return (
      <div className="min-h-screen bg-background flex items-center justify-center">
        <div className="w-8 h-8 border-2 border-primary border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-background text-foreground">
      <Navigation />
      <HeroSection
        videoUrl={settings.heroVideoUrl}
        videoEnabled={settings.heroVideoEnabled}
      />
      <AboutSection />
      <DestinationsSection onAskAI={handleAskAI} getHeroImage={getHeroImage} />
      <AIAssistantSection initialQuestion={aiInitialQuestion} />
      <BookingSection />
      <Footer />
      <ChatWidget />
      <ContentPanel settings={settings} onSettingsChange={setSettings} />
    </main>
  );
}
