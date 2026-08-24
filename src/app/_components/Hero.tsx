import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SignInButton } from "@clerk/nextjs";
import {
  ArrowRight,
  CheckCircle2,
  Code2,
  Flame,
  Globe,
  Mic,
  Play,
  Sparkles,
  Terminal,
  Users2,
  Video,
  Zap,
} from "lucide-react";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";

export const Hero = async () => {
  const { isAuthenticated } = await auth();

  return (
    <section className="relative overflow-hidden pt-12 pb-20 md:pt-20 md:pb-28">
      {/* Background Aurora Ambient Lights */}
      <div className="pointer-events-none absolute inset-0 -z-10 flex items-center justify-center overflow-hidden">
        <div className="absolute -top-40 h-[500px] w-[700px] rounded-full bg-primary/20 blur-[130px] animate-pulse-glow" />
        <div className="absolute top-1/3 -left-40 h-[400px] w-[500px] rounded-full bg-cyan-500/15 blur-[120px] animate-float-slow" />
        <div className="absolute top-1/2 -right-40 h-[450px] w-[550px] rounded-full bg-violet-600/15 blur-[120px] animate-float" />
        <div className="absolute inset-0 bg-grid-dots opacity-40 [mask-image:radial-gradient(ellipse_at_center,white,transparent_75%)]" />
      </div>

      <div className="container mx-auto px-4 sm:px-6">
        <div className="flex flex-col items-center text-center">
          {/* Top Tag */}
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-xs sm:text-sm font-medium text-primary shadow-[0_0_25px_rgba(99,102,241,0.25)] backdrop-blur-md transition-all duration-300 hover:border-primary/50 hover:bg-primary/15 hover:scale-105">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-cyan-400"></span>
            </span>
            <span>Next-Gen Realtime Code Collaboration</span>
            <Sparkles className="size-3.5 text-primary animate-pulse" />
          </div>

          {/* Main Headline */}
          <h1 className="mt-8 max-w-4xl text-4xl font-extrabold tracking-tight sm:text-6xl md:text-7xl lg:text-7xl">
            Code Together,{" "}
            <span className="bg-gradient-to-r from-primary via-indigo-400 to-cyan-400 bg-clip-text text-transparent drop-shadow-sm">
              Collaborate Live
            </span>
            , Ship Faster.
          </h1>

          {/* Subtitle */}
          <p className="mt-6 max-w-2xl text-base sm:text-lg md:text-xl leading-relaxed text-muted-foreground">
            The ultimate developer playground with instant WebRTC HD video, 
            interactive collaborative Monaco editor, and curated algorithmic challenges.
          </p>

          {/* Feature Badges */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 text-xs sm:text-sm">
            <div className="flex items-center gap-1.5 rounded-lg border border-border/60 bg-card/60 px-3 py-1.5 text-muted-foreground backdrop-blur-md transition-colors hover:text-foreground hover:border-primary/40">
              <Video className="size-4 text-cyan-400" />
              <span>HD Video & Audio</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-lg border border-border/60 bg-card/60 px-3 py-1.5 text-muted-foreground backdrop-blur-md transition-colors hover:text-foreground hover:border-primary/40">
              <Code2 className="size-4 text-primary" />
              <span>Monaco In-Browser IDE</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-lg border border-border/60 bg-card/60 px-3 py-1.5 text-muted-foreground backdrop-blur-md transition-colors hover:text-foreground hover:border-primary/40">
              <Globe className="size-4 text-violet-400" />
              <span>Multi-Language Compiler</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-lg border border-border/60 bg-card/60 px-3 py-1.5 text-muted-foreground backdrop-blur-md transition-colors hover:text-foreground hover:border-primary/40">
              <Flame className="size-4 text-amber-400" />
              <span>Interactive Problem Arena</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center gap-4">
            {isAuthenticated ? (
              <Link href="/dashboard">
                <Button
                  size="lg"
                  className="relative overflow-hidden group px-8 py-6 text-base font-semibold shadow-[0_0_35px_rgba(99,102,241,0.45)] hover:shadow-[0_0_45px_rgba(99,102,241,0.65)] transition-all duration-300 hover:scale-105"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Enter Dashboard
                    <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                </Button>
              </Link>
            ) : (
              <SignInButton mode="modal">
                <Button
                  size="lg"
                  className="relative overflow-hidden group px-8 py-6 text-base font-semibold shadow-[0_0_35px_rgba(99,102,241,0.45)] hover:shadow-[0_0_45px_rgba(99,102,241,0.65)] transition-all duration-300 hover:scale-105"
                >
                  <span className="relative z-10 flex items-center gap-2">
                    Start Coding for Free
                    <ArrowRight className="size-5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                  <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/25 to-transparent" />
                </Button>
              </SignInButton>
            )}

            <Link href="/problems">
              <Button
                variant="outline"
                size="lg"
                className="px-6 py-6 text-base backdrop-blur-md border-border/80 hover:border-primary/40 hover:bg-primary/5 transition-all duration-300 hover:scale-105"
              >
                <Terminal className="size-4 mr-2 text-primary" />
                Browse Challenges
              </Button>
            </Link>
          </div>

          {/* Interactive Live Showcase Mockup */}
          <div className="mt-14 w-full max-w-5xl">
            <div className="relative rounded-2xl border border-border/70 bg-card/75 p-2 shadow-2xl backdrop-blur-xl transition-all duration-500 hover:border-primary/40 hover:shadow-[0_0_50px_rgba(99,102,241,0.2)]">
              {/* Window Header */}
              <div className="flex items-center justify-between border-b border-border/60 px-4 py-3 bg-muted/30 rounded-t-xl">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1.5">
                    <span className="size-3 rounded-full bg-rose-500/80 shadow-sm" />
                    <span className="size-3 rounded-full bg-amber-500/80 shadow-sm" />
                    <span className="size-3 rounded-full bg-emerald-500/80 shadow-sm" />
                  </div>
                  <div className="ml-3 flex items-center gap-2 rounded-md bg-background/80 px-3 py-1 text-xs font-mono font-medium border border-border/60">
                    <span className="text-cyan-400">TS</span>
                    <span>solution.ts</span>
                    <span className="size-1.5 rounded-full bg-emerald-400 animate-pulse" />
                  </div>
                </div>

                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5 rounded-full bg-primary/10 border border-primary/20 px-2.5 py-0.5 text-xs text-primary font-medium">
                    <span className="size-1.5 rounded-full bg-emerald-400 animate-ping" />
                    <span>Live 24ms</span>
                  </div>
                  <div className="flex -space-x-1.5">
                    <div className="flex size-6 items-center justify-center rounded-full bg-indigo-500 text-[10px] font-bold text-white ring-2 ring-background">
                      AL
                    </div>
                    <div className="flex size-6 items-center justify-center rounded-full bg-violet-500 text-[10px] font-bold text-white ring-2 ring-background">
                      SK
                    </div>
                  </div>
                </div>
              </div>

              {/* Mockup Editor Content */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-0 bg-background/90 rounded-b-xl overflow-hidden text-left font-mono text-xs sm:text-sm">
                {/* Code Window */}
                <div className="lg:col-span-8 p-4 sm:p-6 overflow-x-auto border-b lg:border-b-0 lg:border-r border-border/50">
                  <div className="space-y-1.5 text-muted-foreground leading-relaxed">
                    <div className="flex gap-4">
                      <span className="text-muted-foreground/40 select-none w-5 text-right">1</span>
                      <span><span className="text-violet-400">function</span> <span className="text-cyan-400">twoSum</span>(nums: <span className="text-emerald-400">number[]</span>, target: <span className="text-emerald-400">number</span>): <span className="text-emerald-400">number[]</span> &#123;</span>
                    </div>
                    <div className="flex gap-4">
                      <span className="text-muted-foreground/40 select-none w-5 text-right">2</span>
                      <span className="pl-4"><span className="text-violet-400">const</span> map = <span className="text-violet-400">new</span> <span className="text-cyan-400">Map</span>&lt;<span className="text-emerald-400">number</span>, <span className="text-emerald-400">number</span>&gt;();</span>
                    </div>
                    <div className="flex gap-4">
                      <span className="text-muted-foreground/40 select-none w-5 text-right">3</span>
                      <span className="pl-4"><span className="text-violet-400">for</span> (<span className="text-violet-400">let</span> i = <span className="text-amber-400">0</span>; i &lt; nums.length; i++) &#123;</span>
                    </div>
                    <div className="flex gap-4">
                      <span className="text-muted-foreground/40 select-none w-5 text-right">4</span>
                      <span className="pl-8"><span className="text-violet-400">const</span> complement = target - nums[i];</span>
                    </div>
                    <div className="flex gap-4 bg-primary/10 -mx-2 px-2 py-0.5 rounded border-l-2 border-cyan-400">
                      <span className="text-muted-foreground/40 select-none w-5 text-right">5</span>
                      <span className="pl-8"><span className="text-violet-400">if</span> (map.<span className="text-cyan-400">has</span>(complement)) &#123;</span>
                      <span className="ml-2 inline-flex items-center gap-1 rounded bg-cyan-500/20 px-1.5 py-0.2 text-[10px] text-cyan-300 font-sans">
                        Sarah editing...
                      </span>
                    </div>
                    <div className="flex gap-4">
                      <span className="text-muted-foreground/40 select-none w-5 text-right">6</span>
                      <span className="pl-12"><span className="text-violet-400">return</span> [map.<span className="text-cyan-400">get</span>(complement)!, i];</span>
                    </div>
                    <div className="flex gap-4">
                      <span className="text-muted-foreground/40 select-none w-5 text-right">7</span>
                      <span className="pl-8">&#125;</span>
                    </div>
                    <div className="flex gap-4">
                      <span className="text-muted-foreground/40 select-none w-5 text-right">8</span>
                      <span className="pl-8">map.<span className="text-cyan-400">set</span>(nums[i], i);</span>
                    </div>
                    <div className="flex gap-4">
                      <span className="text-muted-foreground/40 select-none w-5 text-right">9</span>
                      <span className="pl-4">&#125;</span>
                    </div>
                    <div className="flex gap-4">
                      <span className="text-muted-foreground/40 select-none w-5 text-right">10</span>
                      <span className="pl-4"><span className="text-violet-400">return</span> [];</span>
                    </div>
                    <div className="flex gap-4">
                      <span className="text-muted-foreground/40 select-none w-5 text-right">11</span>
                      <span>&#125;</span>
                    </div>
                  </div>

                  {/* Output summary box */}
                  <div className="mt-4 flex items-center justify-between rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-3.5 py-2 text-xs text-emerald-400">
                    <div className="flex items-center gap-2">
                      <CheckCircle2 className="size-4 text-emerald-400" />
                      <span>All Test Cases Passed (3/3) • Runtime: 42ms</span>
                    </div>
                    <div className="flex items-center gap-1.5 text-[11px] text-emerald-300/80 font-sans">
                      <span>Memory: 44.2 MB</span>
                    </div>
                  </div>
                </div>

                {/* Right Side Video & Collaboration Sidepane */}
                <div className="lg:col-span-4 p-4 flex flex-col justify-between gap-4 bg-muted/10">
                  <div className="space-y-3 font-sans">
                    <div className="flex items-center justify-between text-xs text-muted-foreground">
                      <span className="flex items-center gap-1.5 font-medium">
                        <Users2 className="size-3.5 text-primary" /> Active Room (2/2)
                      </span>
                      <span className="rounded-full bg-emerald-500/20 text-emerald-400 px-2 py-0.5 text-[10px] font-semibold">
                        HD 1080p
                      </span>
                    </div>

                    {/* Participant 1 Video Box */}
                    <div className="relative rounded-xl border border-border/80 bg-background/80 p-3 shadow-md overflow-hidden group">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="size-7 rounded-lg bg-gradient-to-tr from-indigo-500 to-primary flex items-center justify-center text-white text-xs font-bold">
                            A
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-foreground">Alex M. (Host)</p>
                            <p className="text-[10px] text-muted-foreground">Speaking...</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-1">
                          <div className="flex items-end gap-0.5 h-3">
                            <span className="w-1 bg-emerald-400 rounded-full animate-[soundwave_0.8s_ease-in-out_infinite]" />
                            <span className="w-1 bg-emerald-400 rounded-full animate-[soundwave_1.2s_ease-in-out_infinite]" />
                            <span className="w-1 bg-emerald-400 rounded-full animate-[soundwave_0.6s_ease-in-out_infinite]" />
                          </div>
                          <Mic className="size-3.5 text-emerald-400 ml-1" />
                        </div>
                      </div>
                    </div>

                    {/* Participant 2 Video Box */}
                    <div className="relative rounded-xl border border-border/80 bg-background/80 p-3 shadow-md overflow-hidden">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="size-7 rounded-lg bg-gradient-to-tr from-cyan-500 to-blue-500 flex items-center justify-center text-white text-xs font-bold">
                            S
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-foreground">Sarah K.</p>
                            <p className="text-[10px] text-muted-foreground">Editing line 5</p>
                          </div>
                        </div>
                        <Video className="size-3.5 text-cyan-400" />
                      </div>
                    </div>
                  </div>

                  {/* Room Status Bottom */}
                  <div className="rounded-xl border border-primary/20 bg-primary/5 p-3 text-xs text-muted-foreground font-sans">
                    <p className="text-foreground font-medium flex items-center gap-1.5">
                      <Zap className="size-3.5 text-primary" /> Instant Code Runner
                    </p>
                    <p className="mt-1 text-[11px] text-muted-foreground">
                      Real-time AST parsing & peer-to-peer editor sync enabled.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
