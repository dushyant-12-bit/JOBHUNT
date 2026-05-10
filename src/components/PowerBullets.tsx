"use client";

import { Zap, Copy, Check, Sparkles } from "lucide-react";
import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

interface PowerBulletsProps {
  bullets: string[];
}

export function PowerBullets({ bullets }: PowerBulletsProps) {
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null);

  const copyToClipboard = async (text: string, index: number) => {
    await navigator.clipboard.writeText(text);
    setCopiedIndex(index);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  const copyAll = async () => {
    await navigator.clipboard.writeText(bullets.join("\n\n"));
    setCopiedIndex(-1);
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
              <Zap className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <CardTitle>Power Bullets</CardTitle>
              <CardDescription>Impactful rewrites of your experience</CardDescription>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            onClick={copyAll}
            className="gap-2"
          >
            {copiedIndex === -1 ? (
              <>
                <Check className="w-4 h-4 text-green-500" />
                Copied!
              </>
            ) : (
              <>
                <Copy className="w-4 h-4" />
                Copy All
              </>
            )}
          </Button>
        </div>
      </CardHeader>
      <CardContent className="space-y-3">
        {bullets.map((bullet, index) => (
          <div
            key={index}
            className="group relative p-4 bg-muted/50 rounded-xl hover:bg-amber-50 transition-colors border border-transparent hover:border-amber-200"
          >
            <div className="flex items-start gap-3">
              <Sparkles className="w-4 h-4 text-amber-500 mt-1 flex-shrink-0" />
              <p className="text-foreground pr-10 leading-relaxed">{bullet}</p>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => copyToClipboard(bullet, index)}
              className="absolute right-3 top-3 opacity-0 group-hover:opacity-100 transition-opacity h-8 w-8"
            >
              {copiedIndex === index ? (
                <Check className="w-4 h-4 text-green-500" />
              ) : (
                <Copy className="w-4 h-4 text-muted-foreground" />
              )}
            </Button>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}
