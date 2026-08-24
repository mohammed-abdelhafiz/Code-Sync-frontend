import {
  CodeXml,
  Cpu,
  Layers,
  MessageSquareCode,
  ShieldCheck,
  Sparkles,
  Users,
  Video,
  Zap,
} from "lucide-react";
import { FeatureCard } from "./FeatureCard";

export const Features = () => {
  return (
    <section className="relative container mx-auto px-4 sm:px-6 py-20">
      {/* Section Header */}
      <div className="flex flex-col items-center text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/10 px-3.5 py-1 text-xs font-semibold text-primary mb-4">
          <Sparkles className="size-3.5" />
          <span>Built for Peak Performance</span>
        </div>
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight">
          Everything You Need to <span className="bg-gradient-to-r from-primary via-indigo-400 to-cyan-400 bg-clip-text text-transparent">Collaborate & Succeed</span>
        </h2>
        <p className="mt-4 text-base sm:text-lg text-muted-foreground leading-relaxed">
          Supercharge your pair programming, technical mock interviews, and team coding sessions with zero setup.
        </p>
      </div>

      {/* Feature Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-16">
        <FeatureCard
          icon={Video}
          title="HD Video & Spatial Audio"
          description="Ultra-low latency video calls powered by Stream WebRTC SDK with automatic echo cancellation and camera switching."
          badge="Live WebRTC"
          colorClass="text-cyan-400 bg-cyan-500/10 border-cyan-500/20"
        />
        <FeatureCard
          icon={CodeXml}
          title="Monaco Multi-Cursor Editor"
          description="Industrial-grade editor experience with full syntax highlighting, bracket matching, autocomplete, and theme customization."
          badge="VS Code Core"
          colorClass="text-indigo-400 bg-indigo-500/10 border-indigo-500/20"
        />
        <FeatureCard
          icon={Users}
          title="Realtime Peer Sync"
          description="Instant keystroke propagation and synchronized compiler outputs so you and your partner stay perfectly in step."
          badge="Zero Latency"
          colorClass="text-violet-400 bg-violet-500/10 border-violet-500/20"
        />
        <FeatureCard
          icon={Cpu}
          title="In-Browser Code Execution"
          description="Compile and execute solutions instantly across multiple languages with detailed stdout, stderr, and memory diagnostics."
          badge="Multi-Language"
          colorClass="text-amber-400 bg-amber-500/10 border-amber-500/20"
        />
        <FeatureCard
          icon={Layers}
          title="Curated Problem Library"
          description="Practice LeetCode-style algorithmic challenges categorized by difficulty with automated unit test verification."
          badge="DSA Arena"
          colorClass="text-emerald-400 bg-emerald-500/10 border-emerald-500/20"
        />
        <FeatureCard
          icon={ShieldCheck}
          title="Secure Rooms & Quick Share"
          description="Protected session links with Clerk authentication, persistent history, and flexible host management."
          badge="Clerk Protected"
          colorClass="text-rose-400 bg-rose-500/10 border-rose-500/20"
        />
      </div>
    </section>
  );
};

