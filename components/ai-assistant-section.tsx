"use client";

import React from "react"

import { useState, useRef, useEffect } from "react";
import { useChat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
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
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { faqs, chatExamples } from "@/lib/data";
import {
  Bot,
  Send,
  User,
  Sparkles,
  AlertCircle,
  MessageSquare,
  Loader2,
} from "lucide-react";

interface Preferences {
  budget: string;
  duration: string;
  riskTolerance: string;
}

// Helper to extract text from UIMessage parts
function getMessageText(message: {
  parts?: Array<{ type: string; text?: string }>;
}): string {
  if (!message.parts || !Array.isArray(message.parts)) return "";
  return message.parts
    .filter((p): p is { type: "text"; text: string } => p.type === "text")
    .map((p) => p.text)
    .join("");
}

interface AIAssistantSectionProps {
  initialQuestion?: string;
}

export function AIAssistantSection({
  initialQuestion,
}: AIAssistantSectionProps) {
  const [inputValue, setInputValue] = useState("");
  const [preferences, setPreferences] = useState<Preferences>({
    budget: "moderate",
    duration: "5-7 days",
    riskTolerance: "medium",
  });
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const processedInitialQuestion = useRef(false);

  // Use real AI chat with Mistral
  const { messages, sendMessage, status, error } = useChat({
    id: "temporal-ai-section",
    transport: new DefaultChatTransport({
      api: "/api/chat",
      body: { preferences },
    }),
  });

  const isStreaming = status === "streaming" || status === "submitted";
  const hasError = status === "error" || !!error;

  // Process initial question from destinations
  useEffect(() => {
    if (
      initialQuestion &&
      !processedInitialQuestion.current &&
      messages.length === 0
    ) {
      processedInitialQuestion.current = true;
      setInputValue(initialQuestion);
      setTimeout(() => {
        inputRef.current?.focus();
        document
          .querySelector("#assistant")
          ?.scrollIntoView({ behavior: "smooth" });
      }, 100);
    }
  }, [initialQuestion, messages.length]);

  // Scroll to bottom when new messages arrive
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const handleSendMessage = async (messageText?: string) => {
    const text = messageText || inputValue.trim();
    if (!text || isStreaming) return;

    setInputValue("");
    await sendMessage({ text });
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const handleExampleClick = (example: string) => {
    setInputValue(example);
    inputRef.current?.focus();
  };

  const handleFAQAsk = (question: string) => {
    handleSendMessage(question);
  };

  return (
    <section id="assistant" className="py-24 relative">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-background via-primary/5 to-background" />

      <div className="relative z-10 container mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className="font-heading text-4xl md:text-5xl font-bold mb-4">
            AI Assistant
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Get personalized recommendations and answers about your temporal
            journey
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
          {/* Left column - Info & FAQ */}
          <div className="space-y-6">
            {/* Explanation */}
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Bot className="w-5 h-5 text-primary" />
                  How can I help?
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <p className="text-muted-foreground">
                  I&apos;m your AI temporal travel assistant. Ask me about
                  destinations, safety, itineraries, or anything else about your
                  journey through time.
                </p>

                {/* Example chips */}
                <div className="flex flex-wrap gap-2">
                  {chatExamples.map((example) => (
                    <Badge
                      key={example}
                      variant="outline"
                      className="cursor-pointer hover:bg-primary/10 hover:border-primary/50 transition-colors py-2"
                      onClick={() => handleExampleClick(example)}
                    >
                      <MessageSquare className="w-3 h-3 mr-1" />
                      {example}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Preferences panel */}
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Sparkles className="w-5 h-5 text-primary" />
                  Your Preferences
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  <label
                    htmlFor="budget-select"
                    className="text-sm font-medium"
                  >
                    Budget
                  </label>
                  <Select
                    value={preferences.budget}
                    onValueChange={(value) =>
                      setPreferences((prev) => ({ ...prev, budget: value }))
                    }
                  >
                    <SelectTrigger
                      id="budget-select"
                      className="bg-muted/50 border-border/50"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="budget">Budget-friendly</SelectItem>
                      <SelectItem value="moderate">Moderate</SelectItem>
                      <SelectItem value="luxury">Luxury</SelectItem>
                      <SelectItem value="unlimited">Unlimited</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label
                    htmlFor="duration-select"
                    className="text-sm font-medium"
                  >
                    Duration
                  </label>
                  <Select
                    value={preferences.duration}
                    onValueChange={(value) =>
                      setPreferences((prev) => ({ ...prev, duration: value }))
                    }
                  >
                    <SelectTrigger
                      id="duration-select"
                      className="bg-muted/50 border-border/50"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="1-3 days">1-3 days</SelectItem>
                      <SelectItem value="5-7 days">5-7 days</SelectItem>
                      <SelectItem value="1-2 weeks">1-2 weeks</SelectItem>
                      <SelectItem value="2+ weeks">2+ weeks</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div className="space-y-2">
                  <label htmlFor="risk-select" className="text-sm font-medium">
                    Risk Tolerance
                  </label>
                  <Select
                    value={preferences.riskTolerance}
                    onValueChange={(value) =>
                      setPreferences((prev) => ({
                        ...prev,
                        riskTolerance: value,
                      }))
                    }
                  >
                    <SelectTrigger
                      id="risk-select"
                      className="bg-muted/50 border-border/50"
                    >
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low - Safety first</SelectItem>
                      <SelectItem value="medium">Medium - Balanced</SelectItem>
                      <SelectItem value="high">High - Thrill seeker</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </CardContent>
            </Card>

            {/* FAQ Accordion */}
            <Card className="bg-card/50 backdrop-blur-sm border-border/50">
              <CardHeader>
                <CardTitle>Frequently Asked Questions</CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.slice(0, 4).map((faq, index) => (
                    <AccordionItem key={`faq-${index}`} value={`faq-${index}`}>
                      <AccordionTrigger className="text-left text-sm hover:text-primary">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground text-sm">
                        <p className="mb-3">{faq.answer}</p>
                        <Button
                          size="sm"
                          variant="outline"
                          className="border-primary/50 text-primary hover:bg-primary/10 bg-transparent"
                          onClick={() => handleFAQAsk(faq.question)}
                        >
                          <Bot className="w-3 h-3 mr-1" />
                          Ask AI
                        </Button>
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </div>

          {/* Right column - Chat widget */}
          <Card className="bg-card/50 backdrop-blur-sm border-border/50 flex flex-col h-[600px] min-h-0">
            <CardHeader className="border-b border-border/50 shrink-0">
              <CardTitle className="flex items-center gap-2">
                <div className="relative">
                  <Bot className="w-5 h-5 text-primary" />
                  <span className="absolute -top-1 -right-1 w-2 h-2 bg-green-500 rounded-full" />
                </div>
                Temporal AI
              </CardTitle>
            </CardHeader>

            <CardContent className="flex-1 flex flex-col p-0 min-h-0 overflow-hidden">
              {/* Messages area */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4 min-h-0">
                {messages.length === 0 && (
                  <div className="flex flex-col items-center justify-center h-full text-center text-muted-foreground">
                    <Bot className="w-12 h-12 mb-4 opacity-50" />
                    <p className="mb-2">No messages yet</p>
                    <p className="text-sm">
                      Ask me anything about time travel!
                    </p>
                  </div>
                )}

                {messages.map((message) => {
                  const messageText = getMessageText(message);
                  return (
                    <div
                      key={message.id}
                      className={`flex gap-3 ${
                        message.role === "user"
                          ? "justify-end"
                          : "justify-start"
                      }`}
                    >
                      {message.role === "assistant" && (
                        <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                          <Bot className="w-4 h-4 text-primary" />
                        </div>
                      )}
                      <div
                        className={`max-w-[80%] rounded-2xl px-4 py-3 overflow-hidden ${
                          message.role === "user"
                            ? "bg-primary text-primary-foreground"
                            : "bg-muted/50 text-foreground"
                        }`}
                      >
                        <p className="text-sm whitespace-pre-wrap break-words overflow-wrap-anywhere">
                          {messageText}
                        </p>
                      </div>
                      {message.role === "user" && (
                        <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                          <User className="w-4 h-4" />
                        </div>
                      )}
                    </div>
                  );
                })}

                {/* Typing indicator */}
                {isStreaming && (
                  <div className="flex gap-3 justify-start">
                    <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                      <Bot className="w-4 h-4 text-primary" />
                    </div>
                    <div className="bg-muted/50 rounded-2xl px-4 py-3">
                      <div className="flex gap-1">
                        <span className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce" />
                        <span
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.1s" }}
                        />
                        <span
                          className="w-2 h-2 bg-muted-foreground rounded-full animate-bounce"
                          style={{ animationDelay: "0.2s" }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* Error state */}
                {hasError && (
                  <div className="flex items-center gap-2 text-destructive text-sm p-3 bg-destructive/10 rounded-lg">
                    <AlertCircle className="w-4 h-4" />
                    <span>
                      {error?.message || "Something went wrong. Please try again."}
                    </span>
                  </div>
                )}

                <div ref={messagesEndRef} />
              </div>

              {/* Input area */}
              <div className="p-4 border-t border-border/50 shrink-0">
                <div className="flex gap-2">
                  <Input
                    ref={inputRef}
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder="Ask about time travel..."
                    className="bg-muted/50 border-border/50 focus:border-primary/50"
                    disabled={isStreaming}
                  />
                  <Button
                    onClick={() => handleSendMessage()}
                    disabled={!inputValue.trim() || isStreaming}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    {isStreaming ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Send className="w-4 h-4" />
                    )}
                    <span className="sr-only">Send message</span>
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
