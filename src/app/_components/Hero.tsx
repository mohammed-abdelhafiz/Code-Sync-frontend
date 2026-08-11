import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { SignInButton } from "@clerk/nextjs";
import { ArrowRight, Code, CodeXml, Video, Zap } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { auth } from "@clerk/nextjs/server";

export const Hero = async () => {
  const { isAuthenticated } = await auth();
  return (
    <div className="flex items-center gap-6 justify-between container mx-auto mt-12 px-4 md:px-0">
      <div className="flex flex-col">
        <Badge className="py-2.5 w-max">
          <Zap className="w-4 h-4 animate-pulse" />
          Realtime Code Collaboration
        </Badge>
        <h1 className="text-6xl font-bold text-foreground mt-6">
          Code, <span className="text-primary">Collaborate</span>, Ship
        </h1>
        <p className="text-muted-foreground mt-6 w-2/3">
          CodeSync is a realtime code collaboration platform that allows
          developers to code together in realtime.
        </p>
        <div className="flex items-center gap-4 mt-6">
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
            <Button className="w-fit px-6 mt-8" size="lg">
              Start Coding Now <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        ) : (
          <SignInButton mode="modal">
            <Button className="w-fit px-6 mt-8" size="lg">
              Start Coding Now <ArrowRight className="w-4 h-4" />
            </Button>
          </SignInButton>
        )}
      </div>
      <div className="border shadow-lg bg-background/50 backdrop-blur-md p-2 rounded-2xl border-primary/20 hidden md:block">
        <Image
          src="/hero.png"
          alt="CodeSync collaborative coding preview"
          width={500}
          height={500}
          priority
          className="h-auto w-full"
        />
      </div>
    </div>
  );
};
