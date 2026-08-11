import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SignInButton } from "@clerk/nextjs";
import { ArrowRight, Code, CodeXml, Video, Zap } from "lucide-react";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";

export const Hero = async () => {
  const { isAuthenticated } = await auth();
  return (
    <section className="container mx-auto flex min-h-[calc(100vh-5rem)] items-center justify-center px-4 py-16">
      <div className="flex max-w-3xl flex-col items-center text-center">
        <Badge className="w-max py-2.5">
          <Zap className="w-4 h-4 animate-pulse" />
          Realtime Code Collaboration
        </Badge>
        <h1 className="mt-6 text-5xl font-bold tracking-tight text-foreground sm:text-6xl md:text-7xl">
          Code, <span className="text-primary">Collaborate</span>, Ship
        </h1>
        <p className="mt-6 max-w-2xl text-base leading-7 text-muted-foreground sm:text-lg">
          CodeSync is a realtime code collaboration platform that allows
          developers to code together in realtime.
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          <Badge variant="outline">
            <Video /> Live Video Chat
          </Badge>
          <Badge variant="outline">
            <Code /> Code Editor
          </Badge>
          <Badge variant="outline">
            <CodeXml /> Multi Language Support
          </Badge>
        </div>

        {isAuthenticated ? (
          <Link href={"/dashboard"}>
            <Button className="mt-8 w-fit px-6" size="lg">
              Start Coding Now <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        ) : (
          <SignInButton mode="modal">
            <Button className="mt-8 w-fit px-6" size="lg">
              Start Coding Now <ArrowRight className="w-4 h-4" />
            </Button>
          </SignInButton>
        )}
      </div>
    </section>
  );
};
