"use client";

import React from "react"

import { useState, useEffect } from "react";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
  SheetDescription,
} from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Settings, RotateCcw, Check, AlertCircle, ImageIcon, Video } from "lucide-react";
import { destinations } from "@/lib/data";

export interface ContentSettings {
  heroImages: {
    prehistory: string;
    medieval: string;
    future: string;
  };
  heroVideoUrl: string;
  heroVideoEnabled: boolean;
}

const STORAGE_KEY = "timetravel-content-settings";

const defaultSettings: ContentSettings = {
  heroImages: {
    prehistory: "",
    medieval: "",
    future: "",
  },
  heroVideoUrl: "",
  heroVideoEnabled: false,
};

function isValidImageUrl(url: string): boolean {
  if (!url) return true; // Empty is valid (will use fallback)
  try {
    const parsed = new URL(url);
    return (
      (parsed.protocol === "http:" || parsed.protocol === "https:") &&
      /\.(jpg|jpeg|png|gif|webp|avif)(\?.*)?$/i.test(parsed.pathname) ||
      parsed.hostname.includes("imgur") ||
      parsed.hostname.includes("unsplash")
    );
  } catch {
    return false;
  }
}

function isValidVideoUrl(url: string): boolean {
  if (!url) return true;
  try {
    const parsed = new URL(url);
    return (
      (parsed.protocol === "http:" || parsed.protocol === "https:") &&
      (/\.(mp4|webm|ogg)(\?.*)?$/i.test(parsed.pathname) ||
        parsed.hostname.includes("cdn") ||
        parsed.hostname.includes("storage"))
    );
  } catch {
    return false;
  }
}

interface UrlInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  helperText?: string;
  validator: (url: string) => boolean;
  icon?: React.ReactNode;
}

function UrlInput({
  label,
  value,
  onChange,
  placeholder,
  helperText,
  validator,
  icon,
}: UrlInputProps) {
  const isValid = validator(value);
  const showError = value && !isValid;

  return (
    <div className="space-y-2">
      <Label className="flex items-center gap-2 text-sm font-medium">
        {icon}
        {label}
      </Label>
      <div className="relative">
        <Input
          type="url"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`pr-10 ${showError ? "border-destructive focus-visible:ring-destructive" : ""}`}
        />
        {value && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {isValid ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <AlertCircle className="w-4 h-4 text-destructive" />
            )}
          </div>
        )}
      </div>
      {showError && (
        <p className="text-xs text-destructive">Please enter a valid URL</p>
      )}
      {helperText && !showError && (
        <p className="text-xs text-muted-foreground">{helperText}</p>
      )}
    </div>
  );
}

interface ContentPanelProps {
  settings: ContentSettings;
  onSettingsChange: (settings: ContentSettings) => void;
}

export function ContentPanel({ settings, onSettingsChange }: ContentPanelProps) {
  const [open, setOpen] = useState(false);

  const handleImageChange = (destinationId: string, url: string) => {
    onSettingsChange({
      ...settings,
      heroImages: {
        ...settings.heroImages,
        [destinationId]: url,
      },
    });
  };

  const handleVideoUrlChange = (url: string) => {
    onSettingsChange({
      ...settings,
      heroVideoUrl: url,
    });
  };

  const handleVideoToggle = (enabled: boolean) => {
    onSettingsChange({
      ...settings,
      heroVideoEnabled: enabled,
    });
  };

  const handleReset = () => {
    onSettingsChange(defaultSettings);
  };

  const destinationLabels: Record<string, string> = {
    prehistory: "Prehistoric Era",
    medieval: "Medieval Times",
    future: "The Far Future",
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="fixed bottom-24 right-6 z-50 rounded-full bg-muted/80 backdrop-blur-sm border border-border/50 hover:bg-muted shadow-lg"
          aria-label="Content settings"
        >
          <Settings className="w-5 h-5" />
        </Button>
      </SheetTrigger>
      <SheetContent className="w-full sm:max-w-md overflow-y-auto">
        <SheetHeader>
          <SheetTitle className="flex items-center gap-2">
            <Settings className="w-5 h-5" />
            Content Settings
          </SheetTitle>
          <SheetDescription>
            Customize destination images and hero video
          </SheetDescription>
        </SheetHeader>

        <div className="space-y-6 py-6">
          {/* Hero Images */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <ImageIcon className="w-4 h-4 text-primary" />
                Destination Hero Images
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              {Object.entries(settings.heroImages).map(([id, url]) => (
                <UrlInput
                  key={id}
                  label={destinationLabels[id] || id}
                  value={url}
                  onChange={(newUrl) => handleImageChange(id, newUrl)}
                  placeholder="https://i.imgur.com/example.jpg"
                  helperText="Paste Imgur direct link (ends with .jpg/.png)"
                  validator={isValidImageUrl}
                />
              ))}
            </CardContent>
          </Card>

          {/* Hero Video */}
          <Card>
            <CardHeader className="pb-3">
              <CardTitle className="text-base flex items-center gap-2">
                <Video className="w-4 h-4 text-primary" />
                Hero Background Video
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="video-toggle" className="text-sm">
                  Enable background video
                </Label>
                <Switch
                  id="video-toggle"
                  checked={settings.heroVideoEnabled}
                  onCheckedChange={handleVideoToggle}
                />
              </div>

              {settings.heroVideoEnabled && (
                <UrlInput
                  label="Video URL"
                  value={settings.heroVideoUrl}
                  onChange={handleVideoUrlChange}
                  placeholder="https://cdn.example.com/video.mp4"
                  helperText="MP4, WebM, or OGG format recommended"
                  validator={isValidVideoUrl}
                  icon={<Video className="w-3 h-3" />}
                />
              )}

              <p className="text-xs text-muted-foreground">
                Falls back to animated gradient if video fails or on reduced-motion preference.
              </p>
            </CardContent>
          </Card>

          {/* Reset Button */}
          <Button
            variant="outline"
            className="w-full bg-transparent"
            onClick={handleReset}
          >
            <RotateCcw className="w-4 h-4 mr-2" />
            Reset to Defaults
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}

// Hook to manage content settings with localStorage persistence
export function useContentSettings() {
  const [settings, setSettings] = useState<ContentSettings>(defaultSettings);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        const parsed = JSON.parse(stored);
        setSettings({ ...defaultSettings, ...parsed });
      }
    } catch (e) {
      console.error("Failed to load content settings:", e);
    }
    setIsLoaded(true);
  }, []);

  // Save to localStorage on change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(settings));
      } catch (e) {
        console.error("Failed to save content settings:", e);
      }
    }
  }, [settings, isLoaded]);

  // Get hero image for a destination (override > default)
  const getHeroImage = (destinationId: string): string => {
    const dest = destinations.find((d) => d.id === destinationId);
    const override = settings.heroImages[destinationId as keyof typeof settings.heroImages];
    
    if (override && isValidImageUrl(override)) {
      return override;
    }
    return dest?.heroImageDefault || "";
  };

  return {
    settings,
    setSettings,
    isLoaded,
    getHeroImage,
  };
}
