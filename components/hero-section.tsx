"use client";

import { Button } from "@/components/ui/button";
import { ArrowDown, Sparkles } from "lucide-react";
import { VideoBackground } from "@/components/media";

interface HeroSectionProps {
  videoUrl?: string;
  videoEnabled?: boolean;
}

export function HeroSection({ videoUrl, videoEnabled = false }: HeroSectionProps) {
  const scrollToSection = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background - Video or animated gradient */}
      {videoEnabled && videoUrl ? (
        <VideoBackground
          src={videoUrl}
          enabled={videoEnabled}
          fallbackGradient="from-background via-background to-primary/10"
        />
      ) : (
        <>
          {/* Animated gradient background */}
          <div className="absolute inset-0 bg-gradient-to-br from-background via-background to-primary/10 animate-gradient" />

          {/* Grid pattern overlay */}
          <div
            className="absolute inset-0 opacity-20"
            style={{
              backgroundImage: `linear-gradient(hsl(var(--primary) / 0.1) 1px, transparent 1px),
                               linear-gradient(90deg, hsl(var(--primary) / 0.1) 1px, transparent 1px)`,
              backgroundSize: "50px 50px",
            }}
          />

          {/* Floating orbs */}
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/20 rounded-full blur-3xl animate-pulse-glow" />
          <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-cyan-500/10 rounded-full blur-3xl animate-pulse-glow delay-1000" />
        </>
      )}

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-float backdrop-blur-sm">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm text-primary font-medium">
              Now accepting bookings for 2026
            </span>
          </div>

          {/* Main headline */}
          <h1 className="font-heading text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-6">
            <span className="text-balance">
              <span className="text-primary neon-text">TimeTravel</span>
              <br />
              <span className="text-foreground">Agency</span>
            </span>
          </h1>

          {/* Subheadline */}
          <p className="text-xl md:text-2xl text-muted-foreground max-w-2xl mx-auto mb-10 text-pretty">
            Explore 3 eras. Book a tailor-made temporal journey. Experience
            history and future like never before.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button
              size="lg"
              onClick={() => scrollToSection("#destinations")}
              className="bg-primary text-primary-foreground hover:bg-primary/90 neon-glow px-8 py-6 text-lg"
            >
              Explore Destinations
            </Button>
            <Button
              size="lg"
              variant="outline"
              onClick={() => scrollToSection("#assistant")}
              className="border-primary/50 text-foreground hover:bg-primary/10 px-8 py-6 text-lg"
            >
              Talk to AI Assistant
            </Button>
          </div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2">
          <button
            type="button"
            onClick={() => scrollToSection("#about")}
            className="flex flex-col items-center gap-2 text-muted-foreground hover:text-foreground transition-colors group"
          >
            <span className="text-sm">Scroll to explore</span>
            <ArrowDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
}
