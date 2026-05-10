"use client";

import { Briefcase, Zap, AlertTriangle, FileText, Link2 } from "lucide-react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { AnalysisResult } from "@/types";
import { JobMatches } from "./JobMatches";
import { PowerBullets } from "./PowerBullets";
import { RedFlags } from "./RedFlags";
import { CoverLetter } from "./CoverLetter";
import { LinkedInHeadlines } from "./LinkedInHeadlines";

interface ResultTabsProps {
  data: AnalysisResult;
}

const tabs = [
  { id: "jobs", label: "Jobs", icon: Briefcase },
  { id: "bullets", label: "Bullets", icon: Zap },
  { id: "issues", label: "Issues", icon: AlertTriangle },
  { id: "cover", label: "Cover Letter", icon: FileText },
  { id: "linkedin", label: "LinkedIn", icon: Link2 },
];

export function ResultTabs({ data }: ResultTabsProps) {
  return (
    <Tabs defaultValue="jobs" className="w-full">
      <TabsList className="w-full h-auto flex-wrap gap-2 bg-muted/50 p-2 rounded-xl">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          return (
            <TabsTrigger
              key={tab.id}
              value={tab.id}
              className="flex-1 min-w-[100px] gap-2 data-[state=active]:bg-background data-[state=active]:shadow-sm py-3"
            >
              <Icon className="w-4 h-4" />
              <span className="hidden sm:inline">{tab.label}</span>
            </TabsTrigger>
          );
        })}
      </TabsList>

      <div className="mt-6">
        <TabsContent value="jobs" className="animate-fadeIn m-0">
          <JobMatches jobs={data.jobMatches} keywords={data.keywords} />
        </TabsContent>
        <TabsContent value="bullets" className="animate-fadeIn m-0">
          <PowerBullets bullets={data.powerBullets} />
        </TabsContent>
        <TabsContent value="issues" className="animate-fadeIn m-0">
          <RedFlags redFlags={data.redFlags} quickWins={data.quickWins} />
        </TabsContent>
        <TabsContent value="cover" className="animate-fadeIn m-0">
          <CoverLetter resumeText={data.resumeText} />
        </TabsContent>
        <TabsContent value="linkedin" className="animate-fadeIn m-0">
          <LinkedInHeadlines headlines={data.linkedInHeadlines} />
        </TabsContent>
      </div>
    </Tabs>
  );
}
