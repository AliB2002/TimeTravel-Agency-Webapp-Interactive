"use client";

import React from "react"

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { destinations } from "@/lib/data";
import {
  Calendar,
  Users,
  Mail,
  MapPin,
  Shield,
  Check,
  Sparkles,
  Clock,
} from "lucide-react";

interface FormData {
  destination: string;
  startDate: string;
  endDate: string;
  travelers: string;
  email: string;
}

interface FormErrors {
  destination?: string;
  startDate?: string;
  endDate?: string;
  travelers?: string;
  email?: string;
}

export function BookingSection() {
  const [formData, setFormData] = useState<FormData>({
    destination: "",
    startDate: "",
    endDate: "",
    travelers: "",
    email: "",
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.destination) {
      newErrors.destination = "Please select a destination";
    }

    if (!formData.startDate) {
      newErrors.startDate = "Please select a start date";
    } else {
      const start = new Date(formData.startDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (start < today) {
        newErrors.startDate = "Start date must be in the future";
      }
    }

    if (!formData.endDate) {
      newErrors.endDate = "Please select an end date";
    } else if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      if (end <= start) {
        newErrors.endDate = "End date must be after start date";
      }
    }

    if (!formData.travelers) {
      newErrors.travelers = "Please enter number of travelers";
    } else {
      const num = Number.parseInt(formData.travelers);
      if (Number.isNaN(num) || num < 1) {
        newErrors.travelers = "Must be at least 1 traveler";
      } else if (num > 20) {
        newErrors.travelers = "Maximum 20 travelers per booking";
      }
    }

    if (!formData.email) {
      newErrors.email = "Please enter your email";
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = "Please enter a valid email address";
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    setIsSubmitting(false);
    setShowConfirmation(true);
  };

  const handleInputChange = (field: keyof FormData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const selectedDestination = destinations.find(
    (d) => d.id === formData.destination
  );

  const isFormValid =
    formData.destination &&
    formData.startDate &&
    formData.endDate &&
    formData.travelers &&
    formData.email &&
    Object.keys(errors).length === 0;

  const resetForm = () => {
    setFormData({
      destination: "",
      startDate: "",
      endDate: "",
      travelers: "",
      email: "",
    });
    setErrors({});
    setShowConfirmation(false);
  };

  return (
    <section id="booking" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-muted/10 to-background" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            Book Your Journey
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Ready to travel through time? Fill out the form below to request
            your booking
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {/* Booking form */}
          <Card className="lg:col-span-2 bg-card/50 backdrop-blur-sm border-border/50">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-primary" />
                Booking Details
              </CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Destination */}
                <div className="space-y-2">
                  <label
                    htmlFor="destination-select"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <MapPin className="w-4 h-4 text-muted-foreground" />
                    Destination
                  </label>
                  <Select
                    value={formData.destination}
                    onValueChange={(value) =>
                      handleInputChange("destination", value)
                    }
                  >
                    <SelectTrigger
                      id="destination-select"
                      className={`bg-muted/50 border-border/50 ${
                        errors.destination ? "border-destructive" : ""
                      }`}
                    >
                      <SelectValue placeholder="Select your destination era" />
                    </SelectTrigger>
                    <SelectContent>
                      {destinations.map((dest) => (
                        <SelectItem key={dest.id} value={dest.id}>
                          <span className="flex items-center gap-2">
                            {dest.title}
                            <Badge
                              variant="outline"
                              className="text-xs ml-2 hidden sm:inline-flex"
                            >
                              {dest.riskLevel} Risk
                            </Badge>
                          </span>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  {errors.destination && (
                    <p className="text-sm text-destructive">
                      {errors.destination}
                    </p>
                  )}
                </div>

                {/* Dates */}
                <div className="grid sm:grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label
                      htmlFor="start-date"
                      className="text-sm font-medium flex items-center gap-2"
                    >
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      Departure Date
                    </label>
                    <Input
                      id="start-date"
                      type="date"
                      value={formData.startDate}
                      onChange={(e) =>
                        handleInputChange("startDate", e.target.value)
                      }
                      className={`bg-muted/50 border-border/50 ${
                        errors.startDate ? "border-destructive" : ""
                      }`}
                    />
                    {errors.startDate && (
                      <p className="text-sm text-destructive">
                        {errors.startDate}
                      </p>
                    )}
                  </div>

                  <div className="space-y-2">
                    <label
                      htmlFor="end-date"
                      className="text-sm font-medium flex items-center gap-2"
                    >
                      <Clock className="w-4 h-4 text-muted-foreground" />
                      Return Date
                    </label>
                    <Input
                      id="end-date"
                      type="date"
                      value={formData.endDate}
                      onChange={(e) =>
                        handleInputChange("endDate", e.target.value)
                      }
                      className={`bg-muted/50 border-border/50 ${
                        errors.endDate ? "border-destructive" : ""
                      }`}
                    />
                    {errors.endDate && (
                      <p className="text-sm text-destructive">
                        {errors.endDate}
                      </p>
                    )}
                  </div>
                </div>

                {/* Travelers */}
                <div className="space-y-2">
                  <label
                    htmlFor="travelers"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <Users className="w-4 h-4 text-muted-foreground" />
                    Number of Travelers
                  </label>
                  <Input
                    id="travelers"
                    type="number"
                    min="1"
                    max="20"
                    placeholder="How many travelers?"
                    value={formData.travelers}
                    onChange={(e) =>
                      handleInputChange("travelers", e.target.value)
                    }
                    className={`bg-muted/50 border-border/50 ${
                      errors.travelers ? "border-destructive" : ""
                    }`}
                  />
                  {errors.travelers && (
                    <p className="text-sm text-destructive">
                      {errors.travelers}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <label
                    htmlFor="email"
                    className="text-sm font-medium flex items-center gap-2"
                  >
                    <Mail className="w-4 h-4 text-muted-foreground" />
                    Email Address
                  </label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="your@email.com"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className={`bg-muted/50 border-border/50 ${
                      errors.email ? "border-destructive" : ""
                    }`}
                  />
                  {errors.email && (
                    <p className="text-sm text-destructive">{errors.email}</p>
                  )}
                </div>

                {/* Submit button */}
                <Button
                  type="submit"
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 neon-glow py-6"
                  disabled={isSubmitting}
                >
                  {isSubmitting ? (
                    <>
                      <Sparkles className="w-4 h-4 mr-2 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 mr-2" />
                      Request Booking
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Chronology Insurance card */}
          <Card className="bg-gradient-to-br from-primary/10 via-card/50 to-card/50 backdrop-blur-sm border-primary/30 h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="w-5 h-5 text-primary" />
                Chronology Insurance
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <p className="text-muted-foreground text-sm">
                Protect your temporal investment with our comprehensive
                insurance package.
              </p>

              <ul className="space-y-3">
                <li className="flex items-start gap-2 text-sm">
                  <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span>
                    Full refund for timeline disruptions beyond your control
                  </span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span>
                    Emergency extraction coverage at no additional cost
                  </span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span>
                    Temporal medical coverage in all eras
                  </span>
                </li>
                <li className="flex items-start gap-2 text-sm">
                  <Check className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                  <span>
                    Memory restoration if paradox exposure occurs
                  </span>
                </li>
              </ul>

              <div className="pt-4 border-t border-border/50">
                <div className="flex items-baseline gap-2">
                  <span className="text-2xl font-bold text-primary">$499</span>
                  <span className="text-sm text-muted-foreground">
                    per traveler
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-1">
                  Added automatically to eligible bookings
                </p>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Confirmation dialog */}
      <Dialog open={showConfirmation} onOpenChange={setShowConfirmation}>
        <DialogContent className="bg-background/95 backdrop-blur-xl border-border max-w-md">
          <DialogHeader>
            <div className="mx-auto w-16 h-16 rounded-full bg-primary/20 flex items-center justify-center mb-4">
              <Check className="w-8 h-8 text-primary" />
            </div>
            <DialogTitle className="text-center text-2xl">
              Booking Request Sent!
            </DialogTitle>
            <DialogDescription className="text-center">
              We&apos;ve received your temporal journey request
            </DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="bg-muted/50 rounded-lg p-4 space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Destination</span>
                <span className="font-medium">{selectedDestination?.title}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Era</span>
                <span className="font-medium">{selectedDestination?.era}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Dates</span>
                <span className="font-medium">
                  {formData.startDate} to {formData.endDate}
                </span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Travelers</span>
                <span className="font-medium">{formData.travelers}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-muted-foreground">Confirmation to</span>
                <span className="font-medium">{formData.email}</span>
              </div>
            </div>

            <p className="text-sm text-muted-foreground text-center">
              A temporal travel specialist will contact you within 24 hours to
              finalize your booking.
            </p>
          </div>

          <Button
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90"
            onClick={resetForm}
          >
            Book Another Journey
          </Button>
        </DialogContent>
      </Dialog>
    </section>
  );
}
