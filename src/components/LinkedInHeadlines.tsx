"use client";

import { Link2, Copy, Check, Sparkles } from "lucide-react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

interface LinkedInHeadlinesProps {
  headlines: string[];
}

export function LinkedInHeadlines({ headlines }: LinkedInHeadlinesProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = async (text: string, index: number) => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
            <Link2 className="w-5 h-5 text-blue-600" />
          </div>
          <div>
            <CardTitle>LinkedIn Headlines</CardTitle>
            <CardDescription>Stand out with a catchy, professional headline</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {headlines.map((headline, index) => (
          <div
            key={index}
            className="group relative p-4 bg-muted/50 rounded-xl hover:bg-blue-50 transition-colors border border-transparent hover:border-blue-200"
          >
            <div className="flex items-start gap-3 pr-12">
              <Badge variant="outline" className="mt-0.5 shrink-0">
                {index + 1}
              </Badge>
              <p className="text-foreground font-medium leading-relaxed">{headline}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => copyToClipboard(headline, index)}
              className="absolute right-3 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
            >
              {copiedIndex === index ? (
                <Check className="w-4 h-4 text-green-500" />
              ) : (
                <Copy className="w-4 h-4 text-muted-foreground" />
              )}
            </Button>
          </div>
        ))}

        <div className="flex items-center gap-2 pt-2 text-sm text-muted-foreground">
          <Sparkles className="w-4 h-4 text-blue-500" />
          <span>Click any headline to copy it to your clipboard</span>
        </div>
      </CardContent>
    </Card>
  );
}
