"use client";

import { useState, useCallback } from "react";
import { Upload, FileText, Loader2, CheckCircle2 } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { cn } from "@/lib/utils";

interface FileUploadProps {
  onAnalysisComplete: (data: unknown) => void;
}

export function FileUpload({ onAnalysisComplete }: FileUploadProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [fileName, setFileName] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleFile = useCallback(
    async (file: File) => {
      if (file.type !== "application/pdf") {
        setError("Please upload a PDF file");
        return;
      }

      setFileName(file.name);
      setError(null);
      setIsLoading(true);

      try {
        const formData = new FormData();
        formData.append("resume", file);

        const response = await fetch("/api/analyze", {
          method: "POST",
          body: formData,
        });

        const data = await response.json();

        if (!response.ok) {
          throw new Error(data.error || "Failed to analyze resume");
        }

        onAnalysisComplete(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Something went wrong");
        setIsLoading(false);
      }
    },
    [onAnalysisComplete]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setIsDragging(false);
      const file = e.dataTransfer.files[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  return (
    <div className="space-y-4">
      <Card
        className={cn(
          "relative border-2 border-dashed p-16 transition-all duration-300 cursor-pointer group",
          isDragging
            ? "border-primary bg-primary/5 shadow-lg shadow-primary/10"
            : "border-border hover:border-primary/50 hover:bg-muted/50 hover:shadow-md"
        )}
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={() => setIsDragging(false)}
        onDrop={handleDrop}
      >
        <input
          type="file"
          accept=".pdf"
          onChange={handleChange}
          className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
          disabled={isLoading}
        />

        <div className="flex flex-col items-center gap-6 text-center">
          {isLoading ? (
            <>
              <div className="relative">
                <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center">
                  <Loader2 className="w-10 h-10 text-primary animate-spin" />
                </div>
                <div className="absolute inset-0 rounded-full border-4 border-primary/20 animate-ping" />
              </div>
              <div>
                <p className="text-xl font-semibold text-foreground">
                  Analyzing your resume...
                </p>
                <p className="text-muted-foreground mt-2">
                  Our AI is reviewing your experience and skills
                </p>
                <div className="flex items-center justify-center gap-1 mt-4">
                  {[0, 1, 2].map((i) => (
                    <div
                      key={i}
                      className="w-2 h-2 rounded-full bg-primary animate-bounce"
                      style={{ animationDelay: `${i * 0.15}s` }}
                    />
                  ))}
                </div>
              </div>
            </>
          ) : fileName ? (
            <>
              <div className="w-20 h-20 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle2 className="w-10 h-10 text-green-600" />
              </div>
              <div>
                <p className="text-xl font-semibold text-foreground">{fileName}</p>
                <p className="text-muted-foreground mt-2">
                  Drop another file to replace
                </p>
              </div>
            </>
          ) : (
            <>
              <div className="w-20 h-20 rounded-full bg-muted flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <Upload className="w-10 h-10 text-muted-foreground group-hover:text-primary transition-colors" />
              </div>
              <div>
                <p className="text-xl font-semibold text-foreground">
                  Drop your resume here
                </p>
                <p className="text-muted-foreground mt-2">
                  or <span className="text-primary font-medium">click to browse</span> (PDF only)
                </p>
              </div>
            </>
          )}
        </div>
      </Card>

      {error && (
        <Alert variant="destructive" className="animate-fadeIn">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
      )}
    </div>
  );
}
