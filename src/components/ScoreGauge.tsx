"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";

interface ScoreGaugeProps {
  score: number;
  breakdown: {
    experience: number;
    skills: number;
    format: number;
    impact: number;
  };
}

export function ScoreGauge({ score, breakdown }: ScoreGaugeProps) {
  const getScoreColor = (s: number) => {
    if (s >= 80) return "text-green-600";
    if (s >= 60) return "text-primary";
    if (s >= 40) return "text-yellow-600";
    return "text-red-600";
  };

  const getScoreLabel = (s: number) => {
    if (s >= 80) return { text: "Excellent", variant: "default" as const, icon: TrendingUp };
    if (s >= 60) return { text: "Good", variant: "secondary" as const, icon: TrendingUp };
    if (s >= 40) return { text: "Needs Work", variant: "outline" as const, icon: Minus };
    return { text: "Needs Improvement", variant: "destructive" as const, icon: TrendingDown };
  };

  const circumference = 2 * Math.PI * 54;
  const strokeDashoffset = circumference - (score / 100) * circumference;
  const scoreInfo = getScoreLabel(score);
  const ScoreIcon = scoreInfo.icon;

  const categories = [
    { key: "experience", label: "Experience", color: "bg-chart-1" },
    { key: "skills", label: "Skills", color: "bg-chart-2" },
    { key: "format", label: "Format", color: "bg-chart-3" },
    { key: "impact", label: "Impact", color: "bg-chart-4" },
  ];

  return (
    <Card className="overflow-hidden">
      <CardHeader className="pb-2">
        <CardTitle className="flex items-center justify-between">
          <span>Resume Score</span>
          <Badge variant={scoreInfo.variant} className="gap-1">
            <ScoreIcon className="w-3 h-3" />
            {scoreInfo.text}
          </Badge>
        </CardTitle>
      </CardHeader>
      <CardContent>
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="relative w-40 h-40 flex-shrink-0">
            <svg className="w-40 h-40 transform -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="54"
                stroke="currentColor"
                strokeWidth="12"
                fill="none"
                className="text-muted"
              />
              <circle
                cx="80"
                cy="80"
                r="54"
                stroke="currentColor"
                strokeWidth="12"
                fill="none"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                className="text-primary transition-all duration-1000 ease-out"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              <span className={`text-5xl font-bold ${getScoreColor(score)}`}>
                {score}
              </span>
              <span className="text-sm text-muted-foreground font-medium">out of 100</span>
            </div>
          </div>

          <div className="flex-1 w-full space-y-4">
            {categories.map(({ key, label, color }) => {
              const value = breakdown[key as keyof typeof breakdown];
              return (
                <div key={key} className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="font-medium text-foreground">{label}</span>
                    <span className="text-muted-foreground font-semibold">{value}/10</span>
                  </div>
                  <div className="relative h-2 bg-muted rounded-full overflow-hidden">
                    <div
                      className={`absolute inset-y-0 left-0 ${color} rounded-full transition-all duration-700 ease-out`}
                      style={{ width: `${value * 10}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
