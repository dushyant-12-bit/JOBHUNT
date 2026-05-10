export interface AnalysisResult {
  score: number;
  scoreBreakdown: {
    experience: number;
    skills: number;
    format: number;
    impact: number;
  };
  jobMatches: string[];
  powerBullets: string[];
  redFlags: { issue: string; fix: string }[];
  quickWins: string[];
  keywords: string[];
  linkedInHeadlines: string[];
  resumeText: string;
}
