"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import { Target, ArrowLeft, Briefcase, Sparkles, FileText, Home } from "lucide-react";
import { FileUpload } from "@/components/FileUpload";
import { ScoreGauge } from "@/components/ScoreGauge";
import { ResultTabs } from "@/components/ResultTabs";
import { AnalysisResult } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function AnalyzePage() {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);

  const handleReset = () => {
    setAnalysis(null);
  };

  const features = [
    { icon: Briefcase, label: "Job Matches", desc: "Tailored to your skills", color: "from-blue-500 to-cyan-500" },
    { icon: Sparkles, label: "Power Bullets", desc: "Impactful rewrites", color: "from-amber-500 to-orange-500" },
    { icon: FileText, label: "Cover Letters", desc: "Generated in seconds", color: "from-purple-500 to-pink-500" },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-background to-muted/30">
      {/* Header */}
      <motion.header
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="sticky top-0 z-50 backdrop-blur-md bg-background/80 border-b border-border/50"
      >
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center justify-between h-16">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center shadow-lg shadow-primary/20">
                <Target className="w-5 h-5 text-primary-foreground" />
              </div>
              <span className="font-bold text-xl text-foreground group-hover:text-primary transition-colors">
                JobHunt Sidekick
              </span>
            </Link>
            <Link href="/">
              <Button variant="ghost" className="gap-2">
                <Home className="w-4 h-4" />
                Home
              </Button>
            </Link>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <main className="flex-1">
        <div className="max-w-4xl mx-auto px-4 py-12">
          {!analysis ? (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="text-center mb-12">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.1, type: "spring", stiffness: 200 }}
                >
                  <Badge variant="secondary" className="mb-6 px-4 py-2">
                    <Sparkles className="w-4 h-4 mr-2 text-primary" />
                    AI Resume Analyzer
                  </Badge>
                </motion.div>
                <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-4 tracking-tight">
                  Upload Your Resume
                </h1>
                <p className="text-xl text-muted-foreground max-w-lg mx-auto leading-relaxed">
                  Drop your PDF and get instant AI-powered insights to boost your job search
                </p>
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <FileUpload onAnalysisComplete={(data) => setAnalysis(data as AnalysisResult)} />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6"
              >
                {features.map((item, i) => {
                  const Icon = item.icon;
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.4 + i * 0.1 }}
                    >
                      <Card className="group hover:shadow-xl hover:shadow-primary/5 transition-all duration-300 hover:-translate-y-2 border-border/50 overflow-hidden">
                        <CardContent className="p-6 text-center relative">
                          <div className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${item.color} flex items-center justify-center mx-auto mb-4 shadow-lg group-hover:scale-110 transition-transform`}>
                            <Icon className="w-7 h-7 text-white" />
                          </div>
                          <p className="font-bold text-foreground text-lg">{item.label}</p>
                          <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </motion.div>

              {/* How it works */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="mt-20 text-center"
              >
                <h2 className="text-2xl font-bold text-foreground mb-8">How It Works</h2>
                <div className="flex flex-col md:flex-row items-center justify-center gap-8">
                  {[
                    { step: "1", title: "Upload", desc: "Drop your PDF resume" },
                    { step: "2", title: "Analyze", desc: "AI reviews your content" },
                    { step: "3", title: "Optimize", desc: "Get actionable insights" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-4">
                      <div className="w-12 h-12 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-bold text-xl shadow-lg shadow-primary/25">
                        {item.step}
                      </div>
                      <div className="text-left">
                        <p className="font-semibold text-foreground">{item.title}</p>
                        <p className="text-sm text-muted-foreground">{item.desc}</p>
                      </div>
                      {i < 2 && (
                        <div className="hidden md:block w-12 h-0.5 bg-border" />
                      )}
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="flex items-center justify-between">
                <Button
                  variant="ghost"
                  onClick={handleReset}
                  className="gap-2 text-muted-foreground hover:text-foreground"
                >
                  <ArrowLeft className="w-4 h-4" />
                  Analyze another resume
                </Button>
                <Badge variant="secondary" className="px-4 py-2">
                  <Sparkles className="w-4 h-4 mr-2 text-primary" />
                  Analysis Complete
                </Badge>
              </div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
              >
                <ScoreGauge
                  score={analysis.score}
                  breakdown={analysis.scoreBreakdown}
                />
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <ResultTabs data={analysis} />
              </motion.div>
            </motion.div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-muted-foreground border-t border-border/50">
        <p>Built with AI to help you land your next job</p>
      </footer>
    </div>
  );
}
