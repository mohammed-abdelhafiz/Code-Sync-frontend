import { NextRequest, NextResponse } from "next/server";

// Judge0 CE (Community Edition) - free, no API key required for ce.judge0.com
const JUDGE0_API = "https://ce.judge0.com";

// Judge0 language IDs
const LANGUAGE_IDS: Record<string, number> = {
  javascript: 63, // Node.js 12.14.0
  python: 71,     // Python 3.8.1
  java: 62,       // Java (OpenJDK 13.0.1)
};

export async function POST(req: NextRequest) {
  try {
    const { language, code } = await req.json();

    const languageId = LANGUAGE_IDS[language];
    if (!languageId) {
      return NextResponse.json(
        { success: false, error: `Unsupported language: ${language}` },
        { status: 400 }
      );
    }

    // Submit code to Judge0 CE - use wait=true for synchronous execution
    const response = await fetch(
      `${JUDGE0_API}/submissions?base64_encoded=false&wait=true`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          source_code: code,
          language_id: languageId,
          stdin: "",
        }),
      }
    );

    if (!response.ok) {
      const errText = await response.text();
      return NextResponse.json(
        { success: false, error: `Execution service error: ${response.status} - ${errText}` },
        { status: 502 }
      );
    }

    const data = await response.json();

    // Judge0 status IDs: 3 = Accepted, 6 = Compilation Error, 11 = Runtime Error (NZEC), etc.
    const stdout = data.stdout || "";
    const stderr = data.stderr || "";
    const compileOutput = data.compile_output || "";
    const statusId = data.status?.id;

    if (statusId === 3) {
      // Accepted
      return NextResponse.json({
        success: true,
        output: stdout || "No output",
      });
    } else if (statusId === 6) {
      // Compilation Error
      return NextResponse.json({
        success: false,
        error: compileOutput || "Compilation error",
      });
    } else if (stderr) {
      return NextResponse.json({
        success: false,
        output: stdout,
        error: stderr,
      });
    } else {
      return NextResponse.json({
        success: false,
        error:
          data.status?.description ||
          compileOutput ||
          stderr ||
          "Unknown error during execution",
      });
    }
  } catch (err) {
    console.error("[/api/execute] Error:", err);
    return NextResponse.json(
      { success: false, error: "Internal server error during code execution" },
      { status: 500 }
    );
  }
}
