"use client";

import { useState, useRef, useEffect, memo } from "react";
import { cn } from "@/lib/utils";

interface MediaProps {
  src: string;
  alt: string;
  fallbackSrc?: string;
  gradient?: string;
  className?: string;
  aspectRatio?: "16/9" | "4/3" | "1/1" | "auto";
  showOverlay?: boolean;
  overlayClassName?: string;
  priority?: boolean;
}

function MediaSkeleton({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "absolute inset-0 bg-gradient-to-br from-muted/50 to-muted animate-pulse",
        className
      )}
    >
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent animate-shimmer" />
    </div>
  );
}

export const OptimizedImage = memo(function OptimizedImage({
  src,
  alt,
  fallbackSrc,
  gradient,
  className,
  aspectRatio = "16/9",
  showOverlay = true,
  overlayClassName,
  priority = false,
}: MediaProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [imageSrc, setImageSrc] = useState(src);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    setImageSrc(src);
    setHasError(false);
    setIsLoading(true);
  }, [src]);

  const handleLoad = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setHasError(true);
    setIsLoading(false);
    if (fallbackSrc && imageSrc !== fallbackSrc) {
      setImageSrc(fallbackSrc);
      setIsLoading(true);
      setHasError(false);
    }
  };

  const aspectRatioClass = {
    "16/9": "aspect-video",
    "4/3": "aspect-[4/3]",
    "1/1": "aspect-square",
    auto: "",
  }[aspectRatio];

  const showFallbackGradient = hasError && (!fallbackSrc || imageSrc === fallbackSrc);

  return (
    <div
      className={cn(
        "relative overflow-hidden bg-muted",
        aspectRatioClass,
        className
      )}
    >
      {/* Skeleton loader */}
      {isLoading && <MediaSkeleton />}

      {/* Fallback gradient when no image available */}
      {showFallbackGradient && gradient && (
        <div className={cn("absolute inset-0 bg-gradient-to-br", gradient)} />
      )}

      {/* Image */}
      {!showFallbackGradient && (
        <img
          ref={imgRef}
          src={imageSrc || "/placeholder.svg"}
          alt={alt}
          loading={priority ? "eager" : "lazy"}
          decoding="async"
          onLoad={handleLoad}
          onError={handleError}
          className={cn(
            "absolute inset-0 w-full h-full object-cover transition-opacity duration-500",
            isLoading ? "opacity-0" : "opacity-100"
          )}
        />
      )}

      {/* Dark overlay for text readability */}
      {showOverlay && (
        <div
          className={cn(
            "absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent",
            overlayClassName
          )}
        />
      )}
    </div>
  );
});

interface VideoBackgroundProps {
  src: string;
  fallbackGradient?: string;
  className?: string;
  enabled?: boolean;
}

export const VideoBackground = memo(function VideoBackground({
  src,
  fallbackGradient,
  className,
  enabled = true,
}: VideoBackgroundProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    setPrefersReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mediaQuery.addEventListener("change", handler);
    return () => mediaQuery.removeEventListener("change", handler);
  }, []);

  useEffect(() => {
    setHasError(false);
    setIsLoading(true);
  }, [src]);

  const handleCanPlay = () => {
    setIsLoading(false);
  };

  const handleError = () => {
    setHasError(true);
    setIsLoading(false);
  };

  const showFallback = !enabled || !src || hasError || prefersReducedMotion;

  return (
    <div className={cn("absolute inset-0 overflow-hidden", className)}>
      {/* Fallback gradient */}
      {showFallback && fallbackGradient && (
        <div className={cn("absolute inset-0 bg-gradient-to-br animate-gradient", fallbackGradient)} />
      )}

      {/* Video */}
      {!showFallback && (
        <>
          {isLoading && <MediaSkeleton />}
          <video
            ref={videoRef}
            src={src}
            autoPlay
            muted
            loop
            playsInline
            onCanPlay={handleCanPlay}
            onError={handleError}
            className={cn(
              "absolute inset-0 w-full h-full object-cover transition-opacity duration-700",
              isLoading ? "opacity-0" : "opacity-100"
            )}
          />
        </>
      )}

      {/* Dark overlay */}
      <div className="absolute inset-0 bg-black/40" />
    </div>
  );
});

interface VideoPlayerProps {
  src: string;
  className?: string;
  autoPlay?: boolean;
}

export const VideoPlayer = memo(function VideoPlayer({
  src,
  className,
  autoPlay = false,
}: VideoPlayerProps) {
  const [hasError, setHasError] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  if (!src) return null;

  return (
    <div className={cn("relative rounded-lg overflow-hidden bg-muted", className)}>
      {isLoading && <MediaSkeleton className="aspect-video" />}

      {hasError ? (
        <div className="aspect-video flex items-center justify-center text-muted-foreground text-sm">
          Video unavailable
        </div>
      ) : (
        <video
          src={src}
          controls
          autoPlay={autoPlay}
          muted={autoPlay}
          loop={autoPlay}
          playsInline
          onCanPlay={() => setIsLoading(false)}
          onError={() => {
            setHasError(true);
            setIsLoading(false);
          }}
          className={cn(
            "w-full aspect-video transition-opacity duration-300",
            isLoading ? "opacity-0" : "opacity-100"
          )}
        />
      )}
    </div>
  );
});
