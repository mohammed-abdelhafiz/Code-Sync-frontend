"use client";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, Plus, Sparkles, Zap } from "lucide-react";
import { useState } from "react";
import { useCreateSession } from "@/hooks/useSession";
import { useRouter } from "next/navigation";
import { PROBLEMS } from "@/data/problems";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { RoomSummary } from "./RoomSummary";

export const CreateSession = () => {
  const [roomConfig, setRoomConfig] = useState({
    problem: "Two Sum",
    difficulty: "easy",
  });
  const router = useRouter();
  const createSessionMutation = useCreateSession();

  const handleCreateSession = () => {
    if (!roomConfig.problem || !roomConfig.difficulty) {
      return;
    }
    createSessionMutation.mutate(
      {
        difficulty: roomConfig.difficulty,
        problem: roomConfig.problem,
      },
      {
        onSuccess: (data) => {
          router.push(`/session/${data.id}`);
        },
      },
    );
  };
  const problems = Object.values(PROBLEMS);
  const items = problems.map((item) => ({
    value: item.id,
    label: `${item.title} (${item.difficulty})`,
  }));

  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button
            size="lg"
            className="relative overflow-hidden group shadow-[0_0_25px_rgba(99,102,241,0.35)] hover:shadow-[0_0_35px_rgba(99,102,241,0.55)] transition-all duration-300 hover:scale-105"
          >
            <span className="relative z-10 flex items-center gap-2 font-semibold">
              <Zap className="size-4 text-cyan-300 animate-pulse" />
              Create Session
            </span>
            <div className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-1000 bg-gradient-to-r from-transparent via-white/20 to-transparent" />
          </Button>
        }
      />
      <DialogContent className="rounded-2xl border-border/80 bg-card/95 backdrop-blur-2xl p-6 sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-xl font-bold">
            <Sparkles className="size-5 text-primary" />
            Create Live Session
          </DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-2 mt-3">
          <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Select Practice Problem
          </label>
          <Select
            items={items}
            onValueChange={(value) => {
              const selected = problems.find((item) => item.id === value);
              if (selected) {
                setRoomConfig({
                  problem: selected.title,
                  difficulty: selected.difficulty.toLowerCase(),
                });
              }
            }}
          >
            <SelectTrigger className="w-full h-11 rounded-xl bg-background/80 border-border/80 text-foreground">
              <SelectValue
                placeholder={`${roomConfig.problem} (${roomConfig.difficulty})`}
              />
            </SelectTrigger>
            <SelectContent className="rounded-xl border-border/80 bg-popover/95 backdrop-blur-xl">
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem key={item.value} value={item.value} className="rounded-lg">
                    {item.label}
                  </SelectItem>
                ))}
              </SelectGroup>
            </SelectContent>
          </Select>
        </div>

        <RoomSummary
          problem={roomConfig.problem}
          difficulty={roomConfig.difficulty}
        />

        <Button
          onClick={handleCreateSession}
          size="lg"
          className="mt-2 w-full gap-2 shadow-lg shadow-primary/30 hover:scale-[1.02] transition-transform"
          disabled={
            createSessionMutation.isPending ||
            !roomConfig.problem ||
            !roomConfig.difficulty
          }
        >
          {createSessionMutation.isPending ? (
            <>
              <Loader2 className="size-4 animate-spin" /> Launching Room...
            </>
          ) : (
            <>
              <Plus className="size-4" /> Start Room Now
            </>
          )}
        </Button>
      </DialogContent>
    </Dialog>
  );
};

