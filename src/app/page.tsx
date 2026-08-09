"use client";

import { Button } from "@/components/ui/button";
import { useApi } from "@/hooks/useApi";
import { Show, SignInButton, SignUpButton, UserButton } from "@clerk/nextjs";
import { toast } from "sonner";

export default function Home() {
  const api = useApi();

  const callBackend = async () => {
    const response = await api.get("/users");

    console.log(response.data);
  };

  return (
    <div>
      <Show when="signed-out">
        <SignInButton mode="modal">
          <Button className="mx-2" variant="outline">
            Sign In
          </Button>
        </SignInButton>
        <SignUpButton mode="modal">
          <Button className="mx-2">Sign Up</Button>
        </SignUpButton>
      </Show>
      <Button onClick={() => toast.success("Hello")}>show toast</Button>
      <Show when="signed-in">
        <UserButton />

        <button onClick={callBackend}>Call NestJS</button>
      </Show>
    </div>
  );
}
