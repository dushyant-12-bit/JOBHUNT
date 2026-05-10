"use client";

import { Briefcase, ExternalLink, Search } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface JobMatchesProps {
  jobs: string[];
  keywords: string[];
}

export function JobMatches({ jobs, keywords }: JobMatchesProps) {
  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <Briefcase className="w-5 h-5 text-primary" />
            </div>
            <div>
              <CardTitle>Jobs You Should Apply For</CardTitle>
              <CardDescription>Based on your experience and skills</CardDescription>
            </div>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          {jobs.map((job, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 bg-muted/50 rounded-xl hover:bg-primary/5 transition-colors group"
            >
              <div className="flex items-center gap-4">
                <span className="w-8 h-8 rounded-lg bg-background flex items-center justify-center text-sm font-bold text-primary shadow-sm border border-border">
                  {index + 1}
                </span>
                <span className="font-medium text-foreground">{job}</span>
              </div>
              <a
                href={`https://www.linkedin.com/jobs/search/?keywords=${encodeURIComponent(job)}`}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  buttonVariants({ variant: "ghost", size: "sm" }),
                  "opacity-0 group-hover:opacity-100 transition-opacity gap-2"
                )}
              >
                <Search className="w-4 h-4" />
                Search
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          ))}
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>ATS Keywords</CardTitle>
          <CardDescription>
            Include these keywords to pass applicant tracking systems
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {keywords.map((keyword, index) => (
              <Badge
                key={index}
                variant="secondary"
                className="px-3 py-1.5 text-sm font-medium hover:bg-primary/10 hover:text-primary cursor-default transition-colors"
              >
                {keyword}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
