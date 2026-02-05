"use client";

import { useState, memo, useCallback } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { destinations, type Destination } from "@/lib/data";
import { OptimizedImage, VideoPlayer } from "@/components/media";
import {
  Clock,
  AlertTriangle,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  Check,
  Lightbulb,
  Play,
} from "lucide-react";

type FilterType = "all" | "low-risk" | "immersive" | "family-friendly";

interface DestinationCardProps {
  destination: Destination;
  heroImage: string;
  onViewDetails: (destination: Destination) => void;
}

const DestinationCard = memo(function DestinationCard({
  destination,
  heroImage,
  onViewDetails,
}: DestinationCardProps) {
  const riskColors = {
    Low: "bg-green-500/10 text-green-400 border-green-500/30",
    Medium: "bg-yellow-500/10 text-yellow-400 border-yellow-500/30",
    High: "bg-red-500/10 text-red-400 border-red-500/30",
  };

  return (
    <Card className="group bg-card/50 backdrop-blur-sm border-border/50 hover:border-primary/50 transition-all duration-500 hover:-translate-y-2 hover:shadow-xl hover:shadow-primary/10 overflow-hidden">
      {/* Hero image with gradient fallback */}
      <div className="relative h-48 overflow-hidden">
        <OptimizedImage
          src={heroImage}
          alt={destination.title}
          fallbackSrc={destination.heroImageDefault}
          gradient={destination.gradient}
          className="h-full"
          aspectRatio="auto"
          showOverlay={true}
          overlayClassName="group-hover:from-black/80 transition-all duration-500"
        />

        {/* Hover glow effect */}
        <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none">
          <div className="absolute inset-0 bg-gradient-to-t from-primary/20 via-transparent to-transparent" />
        </div>

        {/* Popular badge */}
        <Badge className="absolute top-4 right-4 bg-primary/90 text-primary-foreground border-0 z-10">
          Popular
        </Badge>

        {/* Era label */}
        <div className="absolute bottom-4 left-4 z-10">
          <span className="text-white/90 text-sm font-medium drop-shadow-lg">
            {destination.era}
          </span>
        </div>

        {/* Video indicator */}
        {destination.videoUrl && (
          <div className="absolute bottom-4 right-4 z-10">
            <div className="flex items-center gap-1 px-2 py-1 rounded-full bg-black/50 text-white text-xs">
              <Play className="w-3 h-3" />
              Video
            </div>
          </div>
        )}
      </div>

      <CardContent className="p-6">
        <h3 className="font-heading text-2xl font-bold mb-2">
          {destination.title}
        </h3>
        <p className="text-muted-foreground mb-4 line-clamp-2">
          {destination.tagline}
        </p>

        {/* Meta info */}
        <div className="flex flex-wrap gap-3 mb-4">
          <div className="flex items-center gap-1.5 text-sm text-muted-foreground">
            <Clock className="w-4 h-4" />
            <span>{destination.duration}</span>
          </div>
          <Badge variant="outline" className={riskColors[destination.riskLevel]}>
            <AlertTriangle className="w-3 h-3 mr-1" />
            {destination.riskLevel} Risk
          </Badge>
        </div>

        {/* Tags */}
        <div className="flex flex-wrap gap-2 mb-6">
          {destination.tags.map((tag) => (
            <Badge
              key={tag}
              variant="secondary"
              className="bg-muted/50 text-muted-foreground"
            >
              {tag}
            </Badge>
          ))}
        </div>

        <Button
          className="w-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-all"
          onClick={() => onViewDetails(destination)}
        >
          View Details
        </Button>
      </CardContent>
    </Card>
  );
});

interface DestinationDialogProps {
  destination: Destination | null;
  heroImage: string;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onAskAI: (question: string) => void;
}

function DestinationDialog({
  destination,
  heroImage,
  open,
  onOpenChange,
  onAskAI,
}: DestinationDialogProps) {
  const [currentImage, setCurrentImage] = useState(0);
  const [showVideo, setShowVideo] = useState(false);

  if (!destination) return null;

  const nextImage = () => {
    setCurrentImage((prev) => (prev + 1) % destination.images.length);
  };

  const prevImage = () => {
    setCurrentImage(
      (prev) =>
        (prev - 1 + destination.images.length) % destination.images.length
    );
  };

  const riskColors = {
    Low: "bg-green-500/10 text-green-400",
    Medium: "bg-yellow-500/10 text-yellow-400",
    High: "bg-red-500/10 text-red-400",
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto bg-background/95 backdrop-blur-xl border-border">
        <DialogHeader>
          <DialogTitle className="font-heading text-2xl">
            {destination.title}
          </DialogTitle>
          <DialogDescription className="text-muted-foreground">
            {destination.era} - {destination.duration}
          </DialogDescription>
        </DialogHeader>

        {/* Media section - only rendered when dialog is open */}
        <div className="space-y-4">
          {/* Video player (if available) */}
          {destination.videoUrl && (
            <div>
              <Button
                variant="outline"
                size="sm"
                className="mb-2 bg-transparent"
                onClick={() => setShowVideo(!showVideo)}
              >
                <Play className="w-4 h-4 mr-2" />
                {showVideo ? "Hide Video" : "Watch Video"}
              </Button>
              {showVideo && (
                <VideoPlayer
                  src={destination.videoUrl}
                  className="rounded-lg"
                />
              )}
            </div>
          )}

          {/* Image carousel */}
          <div className="relative h-56 rounded-lg overflow-hidden">
            <OptimizedImage
              src={heroImage}
              alt={destination.title}
              fallbackSrc={destination.heroImageDefault}
              gradient={destination.gradient}
              className="h-full"
              aspectRatio="auto"
              showOverlay={false}
            />

            {/* Carousel controls */}
            <button
              type="button"
              onClick={prevImage}
              className="absolute left-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={nextImage}
              className="absolute right-2 top-1/2 -translate-y-1/2 p-2 rounded-full bg-black/50 text-white hover:bg-black/70 transition-colors"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            {/* Dots indicator */}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
              {destination.images.map((_, index) => (
                <button
                  key={`image-${destination.id}-${index}`}
                  type="button"
                  onClick={() => setCurrentImage(index)}
                  className={`w-2 h-2 rounded-full transition-colors ${
                    index === currentImage ? "bg-white" : "bg-white/50"
                  }`}
                  aria-label={`Go to image ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </div>

        {/* Risk and duration badges */}
        <div className="flex gap-3">
          <Badge className={riskColors[destination.riskLevel]}>
            <AlertTriangle className="w-3 h-3 mr-1" />
            {destination.riskLevel} Risk
          </Badge>
          <Badge variant="outline" className="border-primary/30 text-primary">
            <Clock className="w-3 h-3 mr-1" />
            {destination.duration}
          </Badge>
        </div>

        {/* Description */}
        <p className="text-muted-foreground leading-relaxed">
          {destination.description}
        </p>

        {/* Highlights */}
        <div>
          <h4 className="font-heading font-semibold mb-3 flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-primary" />
            {"Don't Miss"}
          </h4>
          <ul className="space-y-2">
            {destination.highlights.map((highlight, index) => (
              <li
                key={`highlight-${destination.id}-${index}`}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                {highlight}
              </li>
            ))}
          </ul>
        </div>

        {/* Tips */}
        <div>
          <h4 className="font-heading font-semibold mb-3 flex items-center gap-2">
            <Lightbulb className="w-4 h-4 text-yellow-400" />
            Tips
          </h4>
          <ul className="space-y-2">
            {destination.tips.map((tip, index) => (
              <li
                key={`tip-${destination.id}-${index}`}
                className="flex items-start gap-2 text-sm text-muted-foreground"
              >
                <span className="text-yellow-400">•</span>
                {tip}
              </li>
            ))}
          </ul>
        </div>

        {/* Ask AI button */}
        <Button
          className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
          onClick={() => {
            onAskAI(
              `Create a detailed itinerary for a ${destination.duration} trip to the ${destination.era}`
            );
            onOpenChange(false);
          }}
        >
          <Sparkles className="w-4 h-4 mr-2" />
          Ask AI for an Itinerary
        </Button>
      </DialogContent>
    </Dialog>
  );
}

interface DestinationsSectionProps {
  onAskAI: (question: string) => void;
  getHeroImage: (destinationId: string) => string;
}

export function DestinationsSection({ onAskAI, getHeroImage }: DestinationsSectionProps) {
  const [filter, setFilter] = useState<FilterType>("all");
  const [selectedDestination, setSelectedDestination] =
    useState<Destination | null>(null);
  const [dialogOpen, setDialogOpen] = useState(false);

  const filteredDestinations = destinations.filter((dest) => {
    if (filter === "all") return true;
    if (filter === "low-risk") return dest.riskLevel === "Low";
    if (filter === "immersive") return dest.tags.includes("Immersive");
    if (filter === "family-friendly")
      return dest.tags.includes("Family-friendly");
    return true;
  });

  const handleViewDetails = useCallback((destination: Destination) => {
    setSelectedDestination(destination);
    setDialogOpen(true);
  }, []);

  return (
    <section id="destinations" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/10 to-background" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Destinations
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Choose your era and embark on an unforgettable journey through time
          </p>
        </div>

        {/* Filters */}
        <div className="flex justify-center mb-12">
          <Tabs
            value={filter}
            onValueChange={(value) => setFilter(value as FilterType)}
          >
            <TabsList className="bg-muted/50 border border-border/50">
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="low-risk">Low Risk</TabsTrigger>
              <TabsTrigger value="immersive">Immersive</TabsTrigger>
              <TabsTrigger value="family-friendly">Family-friendly</TabsTrigger>
            </TabsList>
          </Tabs>
        </div>

        {/* Destination cards */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDestinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              heroImage={getHeroImage(destination.id)}
              onViewDetails={handleViewDetails}
            />
          ))}
        </div>

        {filteredDestinations.length === 0 && (
          <div className="text-center py-12">
            <p className="text-muted-foreground">
              No destinations match your filter. Try a different category.
            </p>
          </div>
        )}
      </div>

      {/* Detail dialog */}
      <DestinationDialog
        destination={selectedDestination}
        heroImage={selectedDestination ? getHeroImage(selectedDestination.id) : ""}
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        onAskAI={onAskAI}
      />
    </section>
  );
}
