"use client";

import { useEffect, useState } from "react";
import { StreamChat, type Channel } from "stream-chat";
import type { Call, StreamVideoClient } from "@stream-io/video-react-sdk";
import { toast } from "sonner";
import type { User } from "@/lib/types";
import { useApi } from "@/hooks/useApi";
import { disconnectStreamClient, initializeStreamClient } from "@/lib/stream";

type StreamTokenResponse = {
  token: string;
  user: Pick<User, "clerkId" | "name" | "profileImage">;
};

function useStreamClient(
  callId: string | null | undefined,
  status: "active" | "completed" | undefined,
  loadingSession: boolean,
  isHost: boolean,
  isParticipant: boolean,
) {
  const api = useApi();
  const [streamClient, setStreamClient] = useState<StreamVideoClient | null>(null);
  const [call, setCall] = useState<Call | null>(null);
  const [chatClient, setChatClient] = useState<StreamChat | null>(null);
  const [channel, setChannel] = useState<Channel | null>(null);
  const [isInitializingCall, setIsInitializingCall] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let videoCall: Call | null = null;
    let chatClientInstance: StreamChat | null = null;
    let videoClient: StreamVideoClient | null = null;

    const initCall = async () => {
      if (!callId || (!isHost && !isParticipant) || status === "completed") {
        return;
      }

      try {
        setIsInitializingCall(true);
        const { data } = await api.get<StreamTokenResponse>("/chat/token");
        if (cancelled) return;

        videoClient = await initializeStreamClient(
          data.user,
          data.token,
          async () => {
            const { data: refreshedToken } =
              await api.get<StreamTokenResponse>("/chat/token");
            return refreshedToken.token;
          },
        );
        if (cancelled) return;

        setStreamClient(videoClient);

        videoCall = videoClient.call("default", callId);
        // Do not request device access until the user explicitly enables a device.
        // This allows users with a camera already in use to join the session normally.
        await videoCall.camera.disable();
        await videoCall.microphone.disable();
        await videoCall.join({ create: true });
        if (cancelled) return;
        setCall(videoCall);

        const apiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY!;
        if (!apiKey) throw new Error("Stream API key is not provided.");
        chatClientInstance = StreamChat.getInstance(apiKey);

        await chatClientInstance.connectUser(
          {
            id: data.user.clerkId,
            name: data.user.name,
            image: data.user.profileImage,
          },
          data.token,
        );
        if (cancelled) return;
        setChatClient(chatClientInstance);

        const chatChannel = chatClientInstance.channel(
          "messaging",
          callId,
        );
        await chatChannel.watch();
        if (cancelled) return;
        setChannel(chatChannel);
      } catch (error) {
        toast.error("Failed to join video call");
        console.error("Error init call", error);
      } finally {
        if (!cancelled) setIsInitializingCall(false);
      }
    };

    if (callId && !loadingSession) initCall();

    // cleanup - performance reasons
    return () => {
      (async () => {
        cancelled = true;
        await Promise.allSettled([
          videoCall?.leave(),
          chatClientInstance?.disconnectUser(),
          videoClient ? disconnectStreamClient(videoClient) : undefined,
        ]);
      })();
    };
  }, [api, callId, status, loadingSession, isHost, isParticipant]);

  return {
    streamClient,
    call,
    chatClient,
    channel,
    isInitializingCall,
  };
}

export default useStreamClient;
