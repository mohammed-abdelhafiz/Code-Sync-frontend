// Code execution via our internal /api/execute proxy → Judge0 CE
// (Public Piston API was discontinued Feb 2026 — whitelist only)

export interface ExecuteResult {
  success: boolean;
  output?: string;
  error?: string;
}

export async function executeCode(
  language: "javascript" | "python" | "java",
  code: string,
): Promise<ExecuteResult> {
  try {
    const response = await fetch("/api/execute", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ language, code }),
    });

    if (!response.ok) {
      const errData = (await response.json().catch(() => null)) as { error?: string } | null;
      return {
        success: false,
        error: errData?.error ?? `Execution failed (HTTP ${response.status})`,
      };
    }

    return (await response.json()) as ExecuteResult;
  } catch {
    return {
      success: false,
      error: "Failed to reach the code execution service.",
    };
  }
}
