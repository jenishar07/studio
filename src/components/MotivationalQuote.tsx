"use client";

import { useState, useEffect } from "react";
import { RefreshCw, Zap } from "lucide-react";
import { getMotivationalQuote } from "@/ai/flows/motivational-quotes";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";

type MotivationalQuoteProps = {
  context: string;
};

export default function MotivationalQuote({ context }: MotivationalQuoteProps) {
  const [quote, setQuote] = useState("");
  const [author, setAuthor] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchQuote = async () => {
    setLoading(true);
    try {
      const result = await getMotivationalQuote({ context });
      const [quoteText, authorText] = result.quote.split(" - ");
      setQuote(quoteText.replace(/"/g, ''));
      setAuthor(authorText || "Unknown");
    } catch (error) {
      console.error("Failed to fetch motivational quote:", error);
      setQuote("The secret of getting ahead is getting started.");
      setAuthor("Mark Twain");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchQuote();
  }, [context]);

  return (
    <Card className="rounded-2xl shadow-lg transition-shadow hover:shadow-xl">
      <CardHeader className="flex flex-row items-center justify-between pb-2">
        <CardTitle className="text-lg font-semibold flex items-center gap-2">
          <Zap className="h-5 w-5 text-primary" />
          Motivation Boost
        </CardTitle>
        <Button variant="ghost" size="icon" onClick={fetchQuote} className="h-8 w-8">
          <RefreshCw className={`h-4 w-4 ${loading ? 'animate-spin' : ''}`} />
        </Button>
      </CardHeader>
      <CardContent>
        {loading ? (
          <div className="space-y-2">
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-4/5" />
            <Skeleton className="h-4 w-1/3 mt-2" />
          </div>
        ) : (
          <blockquote className="space-y-2">
            <p className="text-foreground/90 italic">"{quote}"</p>
            <footer className="text-sm font-medium text-primary">— {author}</footer>
          </blockquote>
        )}
      </CardContent>
    </Card>
  );
}
