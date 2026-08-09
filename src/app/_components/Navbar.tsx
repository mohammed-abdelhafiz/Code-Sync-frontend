import { ArrowRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { Button } from "../../components/ui/button";
import { SignUpButton } from "@clerk/nextjs";
import { auth } from "@clerk/nextjs/server";

export const Navbar = async () => {
  const { isAuthenticated } = await auth();
  return (
    <div className="bg-background/80 sticky top-0 border-b border-primary/20 shadow-lg backdrop-blur-md z-50">
      <div className="container mx-auto flex items-center justify-between p-4">
        <Link href={"/"}>
          <div className="flex items-center gap-2">
            <div className="flex items-center justify-center bg-primary text-primary-foreground rounded-lg p-1 shadow-lg hover:scale-105 transition">
              <Sparkles className="size-5 animate-pulse" />
            </div>
            <span className="text-2xl font-bold text-primary">CodeSync</span>
          </div>
        </Link>
        {isAuthenticated ? (
          <Link href={"/dashboard"}>
            <Button size="lg" className="hover:scale-105 transition group">
              Get Started
              <ArrowRight className="size-4 group-hover:translate-x-0.5 transition" />
            </Button>
          </Link>
        ) : (
          <SignUpButton mode="modal">
            <Button size="lg" className="hover:scale-105 transition group">
              Get Started
              <ArrowRight className="size-4 group-hover:translate-x-0.5 transition" />
            </Button>
          </SignUpButton>
        )}
      </div>
    </div>
  );
};
