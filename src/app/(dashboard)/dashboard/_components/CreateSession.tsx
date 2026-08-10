"use client";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Loader2, Plus, Zap } from "lucide-react";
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
    label: `${item.title} - ${item.difficulty}`,
  }));
  return (
    <Dialog>
      <DialogTrigger render={<Button size="lg" />}>
        <Zap className="w-5 h-5" />
        Create Session
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create New Coding Session</DialogTitle>
        </DialogHeader>
        <div className="flex flex-col gap-1 mt-2">
          <p className="text-muted-foreground">Choose a problem</p>
          <Select
            items={items}
            onValueChange={(value) => {
              const { title, difficulty } = problems.find(
                (item) => item.id === value,
              )!;
              setRoomConfig((prev) => {
                return {
                  ...prev,
                  problem: title,
                  difficulty: difficulty.toLowerCase(),
                };
              });
            }}
          >
            <SelectTrigger className="w-full">
              <SelectValue
                placeholder={roomConfig.problem + " - " + roomConfig.difficulty}
              />
            </SelectTrigger>
            <SelectContent>
              <SelectGroup>
                {items.map((item) => (
                  <SelectItem key={item.value} value={item.value}>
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
          disabled={
            createSessionMutation.isPending ||
            !roomConfig.problem ||
            !roomConfig.difficulty
          }
        >
          {createSessionMutation.isPending ? (
            <>
              <Loader2 className="w-5 h-5 animate-spin" /> Creating...
            </>
          ) : (
            <>
              <Plus className="w-5 h-5" /> Create Session
            </>
          )}
        </Button>
      </DialogContent>
    </Dialog>
  );
};
