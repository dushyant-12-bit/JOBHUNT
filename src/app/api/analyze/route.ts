import { NextRequest, NextResponse } from "next/server";
import { analyzeResume } from "@/lib/groq";

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get("resume") as File;

    if (!file) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    if (file.type !== "application/pdf") {
      return NextResponse.json({ error: "File must be a PDF" }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = new Uint8Array(arrayBuffer);

    const { extractText } = await import("unpdf");
    const result = await extractText(buffer);
    const resumeText = Array.isArray(result.text) ? result.text.join("\n") : String(result.text || "");

    if (!resumeText.trim()) {
      return NextResponse.json(
        { error: "Could not extract text from PDF" },
        { status: 400 }
      );
    }

    const analysis = await analyzeResume(resumeText);

    return NextResponse.json({ ...analysis, resumeText });
  } catch (error) {
    console.error("Error analyzing resume:", error);
    return NextResponse.json(
      { error: "Failed to analyze resume" },
      { status: 500 }
    );
  }
}
