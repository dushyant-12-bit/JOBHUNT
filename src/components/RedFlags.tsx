"use client";

import { AlertTriangle, Lightbulb, Rocket, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";

interface RedFlagsProps {
  redFlags: { issue: string; fix: string }[];
  quickWins: string[];
}

export function RedFlags({ redFlags, quickWins }: RedFlagsProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
              <AlertTriangle className="w-5 h-5 text-red-600" />
            </div>
            <div>
              <CardTitle>Red Flags</CardTitle>
              <CardDescription>Issues that might get you rejected</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          {redFlags.map((flag, index) => (
            <Alert key={index} variant="destructive" className="border-l-4 border-l-red-500 bg-red-50/50">
              <AlertTriangle className="h-4 w-4" />
              <AlertTitle className="font-semibold">{flag.issue}</AlertTitle>
              <AlertDescription className="mt-2 flex items-start gap-2">
                <Lightbulb className="w-4 h-4 text-amber-500 mt-0.5 flex-shrink-0" />
                <span className="text-muted-foreground">{flag.fix}</span>
              </AlertDescription>
            </Alert>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
              <Rocket className="w-5 h-5 text-green-600" />
            </div>
            <div>
              <CardTitle>Quick Wins</CardTitle>
              <CardDescription>Fix these in 5 minutes for instant improvement</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {quickWins.map((win, index) => (
            <div
              key={index}
              className="flex items-center gap-4 p-4 bg-green-50/50 rounded-xl border border-green-100"
            >
              <div className="w-8 h-8 rounded-full bg-green-500 text-white flex items-center justify-center flex-shrink-0">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <span className="text-foreground font-medium">{win}</span>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
