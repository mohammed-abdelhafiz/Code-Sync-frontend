"use client";
import { useUser } from "@clerk/nextjs";
import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  useEndSession,
  useJoinSession,
  useSessionById,
} from "@/hooks/useSession";
import { PROBLEMS } from "@/data/problems";
import { executeCode } from "@/lib/piston";
import { Panel, Group, Separator } from "react-resizable-panels";
import { Loader2Icon, LogOutIcon, PhoneOffIcon } from "lucide-react";

import useStreamClient from "@/hooks/useStreamClient";
import { StreamCall, StreamVideo } from "@stream-io/video-react-sdk";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { CodeEditorPanel } from "@/app/(dashboard)/problems/[problemId]/_components/CodeEditorPanel";
import { ProblemOutputPanel } from "@/app/(dashboard)/problems/[problemId]/_components/ProblemOutputPanel";
import VideoCallUI from "./VideoCallUI";
import type { Session } from "@/lib/types";
import type { Problem } from "@/data/problems";

export function SessionPageClient({ id }: { id: string }) {
  const router = useRouter();
  const { user } = useUser();
  const [output, setOutput] = useState<{
    success: boolean;
    output?: string;
    error?: string;
  } | null>(null);
  const [isRunning, setIsRunning] = useState(false);
  const joinedSessionId = useRef<string | null>(null);

  const {
    data: sessionData,
    isLoading: loadingSession,
    isError: hasSessionError,
    refetch,
  } = useSessionById(id);

  const joinSessionMutation = useJoinSession();
  const endSessionMutation = useEndSession();
  const { mutate: joinSession, isPending: isJoiningSession } = joinSessionMutation;

  const session = sessionData as Session | undefined;
  const isHost = session?.host?.clerkId === user?.id;
  const isParticipant = session?.participant?.clerkId === user?.id;

  const { call, channel, chatClient, isInitializingCall, streamClient } =
    useStreamClient(
      session?.callId,
      session?.status,
      loadingSession,
      isHost,
      isParticipant,
    );

  // find the problem data based on session problem title
  const problemData = session?.problem
    ? Object.values(PROBLEMS).find((p) => p.title === session.problem)
    : null;

  const [selectedLanguage, setSelectedLanguage] = useState("javascript");
  const [code, setCode] = useState("");

  // auto-join session if user is not already a participant and not the host
  useEffect(() => {
    if (!session || !user || loadingSession) return;
    if (
      isHost ||
      isParticipant ||
      isJoiningSession ||
      joinedSessionId.current === id
    )
      return;

    joinedSessionId.current = id;
    joinSession(id, { onSuccess: () => void refetch() });

    // remove the joinSessionMutation, refetch from dependencies to avoid infinite loop
  }, [
    session,
    user,
    loadingSession,
    isHost,
    isParticipant,
    isJoiningSession,
    id,
    joinSession,
    refetch,
  ]);

  // redirect the "participant" when session ends
  useEffect(() => {
    if (!session || loadingSession) return;

    if (session.status === "completed") router.push("/dashboard");
  }, [session, loadingSession, router]);

  const handleLanguageChange = (newLang: string) => {
    if (!(newLang in (problemData?.starterCode ?? {}))) return;
    const language = newLang as keyof Problem["starterCode"];
    setSelectedLanguage(language);
    // use problem-specific starter code
    const starterCode = problemData?.starterCode?.[language] || "";
    setCode(starterCode);
    setOutput(null);
  };

  const handleRunCode = async () => {
    setIsRunning(true);
    setOutput(null);

    const result = await executeCode(
      selectedLanguage as keyof Problem["starterCode"],
      code || problemData?.starterCode[selectedLanguage as keyof Problem["starterCode"]] || "",
    );
    setOutput(result);
    setIsRunning(false);
  };

  const handleEndSession = () => {
    if (
      confirm(
        "Are you sure you want to end this session? All participants will be notified.",
      )
    ) {
      // this will navigate the HOST to dashboard
      endSessionMutation.mutate(id, {
        onSuccess: () => router.push("/dashboard"),
      });
    }
  };

  if (loadingSession) {
    return (
      <div className="session-page flex h-full min-h-0 w-full items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-4 text-center">
          <Loader2Icon className="size-10 animate-spin text-primary" />
          <div>
            <h1 className="text-xl font-semibold text-foreground">
              Loading session…
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Preparing your collaborative workspace.
            </p>
          </div>
        </div>
      </div>
    );
  }

  if (hasSessionError || !session) {
    return (
      <div className="session-page flex h-full min-h-0 w-full items-center justify-center bg-background p-6">
        <div className="max-w-md rounded-xl border border-destructive/30 bg-card p-6 text-center shadow-sm">
          <PhoneOffIcon className="mx-auto mb-4 size-10 text-destructive" />
          <h1 className="text-xl font-semibold text-foreground">
            Session unavailable
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            This session could not be loaded. It may have ended or no longer exist.
          </p>
          <Button className="mt-5" onClick={() => router.push("/dashboard")}>
            Back to dashboard
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="session-page flex h-full min-h-0 w-full flex-col bg-background">
      <div className="min-h-0 flex-1">
        <Group orientation="horizontal" className="h-full">
          {/* LEFT PANEL - CODE EDITOR & PROBLEM DETAILS */}
          <Panel defaultSize={50} minSize={30}>
            <Group orientation="vertical">
              {/* PROBLEM DSC PANEL */}
              <Panel defaultSize={50} minSize={20}>
                <div className="h-full overflow-y-auto bg-muted/20 scrollbar-none">
                  {/* HEADER SECTION */}
                  <div className="border-b border-border bg-card px-6 py-5">
                    <div className="flex items-start justify-between mb-3">
                      <div>
                        <h1 className="text-3xl font-bold tracking-tight text-foreground">
                          {session?.problem || "Loading..."}
                        </h1>
                        {problemData?.category && (
                          <p className="mt-1 text-sm text-muted-foreground">
                            {problemData.category}
                          </p>
                        )}
                        <p className="mt-2 text-sm text-muted-foreground">
                          Host: {session?.host?.name || "Loading..."} •{" "}
                          {session?.participant ? 2 : 1}/2 participants
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <Badge
                          variant={
                            session?.difficulty === "easy"
                              ? "default"
                              : session?.difficulty === "medium"
                                ? "secondary"
                                : "destructive"
                          }
                        >
                          {session
                            ? session.difficulty[0].toUpperCase() + session.difficulty.slice(1)
                            : "Easy"}
                        </Badge>
                        {isHost && session?.status === "active" && (
                          <Button
                            onClick={handleEndSession}
                            disabled={endSessionMutation.isPending}
                            variant="destructive"
                            size="sm"
                            className="gap-2"
                          >
                            {endSessionMutation.isPending ? (
                              <Loader2Icon className="w-4 h-4 animate-spin" />
                            ) : (
                              <LogOutIcon className="w-4 h-4" />
                            )}
                            End Session
                          </Button>
                        )}
                        {session?.status === "completed" && (
                          <Badge variant="secondary">Completed</Badge>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="p-6 space-y-6">
                    {/* problem desc */}
                    {problemData?.description && (
                      <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                        <h2 className="mb-4 text-xl font-semibold text-foreground">
                          Description
                        </h2>
                        <div className="space-y-3 text-sm leading-relaxed text-foreground">
                          <p>
                            {problemData.description.text}
                          </p>
                          {problemData.description.notes?.map((note, idx) => (
                            <p key={idx}>
                              {note}
                            </p>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* examples section */}
                    {problemData?.examples &&
                      problemData.examples.length > 0 && (
                        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                          <h2 className="mb-4 text-xl font-semibold text-foreground">
                            Examples
                          </h2>

                          <div className="space-y-4">
                            {problemData.examples.map((example, idx) => (
                              <div key={idx}>
                                <div className="flex items-center gap-2 mb-2">
                                  <Badge variant="outline">
                                    {idx + 1}
                                  </Badge>
                                  <p className="font-semibold text-foreground">
                                    Example {idx + 1}
                                  </p>
                                </div>
                                <div className="space-y-1.5 rounded-lg bg-muted p-4 font-mono text-sm">
                                  <div className="flex gap-2">
                                    <span className="text-primary font-bold min-w-[70px]">
                                      Input:
                                    </span>
                                    <span>{example.input}</span>
                                  </div>
                                  <div className="flex gap-2">
                                    <span className="text-secondary font-bold min-w-[70px]">
                                      Output:
                                    </span>
                                    <span>{example.output}</span>
                                  </div>
                                  {example.explanation && (
                                    <div className="mt-2 border-t border-border pt-2">
                                      <span className="font-sans text-xs text-muted-foreground">
                                        <span className="font-semibold">
                                          Explanation:
                                        </span>{" "}
                                        {example.explanation}
                                      </span>
                                    </div>
                                  )}
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                    {/* Constraints */}
                    {problemData?.constraints &&
                      problemData.constraints.length > 0 && (
                        <div className="rounded-xl border border-border bg-card p-5 shadow-sm">
                          <h2 className="mb-4 text-xl font-semibold text-foreground">
                            Constraints
                          </h2>
                          <ul className="space-y-2 text-sm text-foreground">
                            {problemData.constraints.map((constraint, idx) => (
                              <li key={idx} className="flex gap-2">
                                <span className="text-primary">•</span>
                                <code className="text-sm">{constraint}</code>
                              </li>
                            ))}
                          </ul>
                        </div>
                      )}
                  </div>
                </div>
              </Panel>

              <Separator className="h-1 cursor-row-resize bg-border transition-colors hover:bg-primary" />

              <Panel defaultSize={50} minSize={20}>
                <Group orientation="vertical">
                  <Panel defaultSize={70} minSize={30}>
                    <CodeEditorPanel
                      selectedLang={selectedLanguage}
                      code={
                        code ||
                        problemData?.starterCode[
                          selectedLanguage as keyof Problem["starterCode"]
                        ] ||
                        ""
                      }
                      isRunning={isRunning}
                      onLanguageChange={handleLanguageChange}
                      onCodeChange={(value) => setCode(value)}
                      onRunCode={handleRunCode}
                    />
                  </Panel>

                  <Separator className="h-1 cursor-row-resize bg-border transition-colors hover:bg-primary" />

                  <Panel defaultSize={30} minSize={15}>
                    <ProblemOutputPanel output={output} />
                  </Panel>
                </Group>
              </Panel>
            </Group>
          </Panel>

          <Separator className="w-1 cursor-col-resize bg-border transition-colors hover:bg-primary" />

          {/* RIGHT PANEL - VIDEO CALLS & CHAT */}
          <Panel defaultSize={50} minSize={30}>
            <div className="h-full overflow-auto bg-muted/20 p-4">
              {isJoiningSession ? (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center">
                    <Loader2Icon className="w-12 h-12 mx-auto animate-spin text-primary mb-4" />
                    <p className="text-lg">Joining session...</p>
                  </div>
                </div>
              ) : isInitializingCall ? (
                <div className="h-full flex items-center justify-center">
                  <div className="text-center">
                    <Loader2Icon className="w-12 h-12 mx-auto animate-spin text-primary mb-4" />
                    <p className="text-lg">Connecting to video call...</p>
                  </div>
                </div>
              ) : !streamClient || !call ? (
                <div className="h-full flex items-center justify-center">
                  <div className="w-full max-w-md rounded-xl border border-border bg-card p-6 text-center shadow-sm">
                    <div className="flex flex-col items-center">
                      <div className="mb-4 flex size-20 items-center justify-center rounded-full bg-destructive/10">
                        <PhoneOffIcon className="size-10 text-destructive" />
                      </div>
                      <h2 className="text-xl font-semibold text-foreground">Connection failed</h2>
                      <p className="mt-2 text-sm text-muted-foreground">
                        Unable to connect to the video call
                      </p>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="h-full">
                  <StreamVideo client={streamClient}>
                    <StreamCall call={call}>
                      <VideoCallUI chatClient={chatClient} channel={channel} />
                    </StreamCall>
                  </StreamVideo>
                </div>
              )}
            </div>
          </Panel>
        </Group>
      </div>
    </div>
  );
}

