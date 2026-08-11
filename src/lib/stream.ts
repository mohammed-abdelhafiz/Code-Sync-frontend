import { StreamVideoClient } from "@stream-io/video-react-sdk";
import type { User } from "@/lib/types";

const apiKey = process.env.NEXT_PUBLIC_STREAM_API_KEY;

let client: StreamVideoClient | null = null;
let clientUserId: string | null = null;

export const initializeStreamClient = async (
  user: Pick<User, "clerkId" | "name" | "profileImage">,
  token: string,
  tokenProvider: () => Promise<string>,
) => {
  // if client exists with same user instead of creating again return it

  if (client && clientUserId === user.clerkId) return client;

  if (client) {
    await disconnectStreamClient();
  }

  if (!apiKey) throw new Error("Stream API key is not provided.");

  client = new StreamVideoClient({
    apiKey,
    user: {
      id: user.clerkId,
      name: user.name,
      image: user.profileImage,
    },
    token,
    tokenProvider,
  });
  clientUserId = user.clerkId;

  return client;
};

export const disconnectStreamClient = async (clientToDisconnect = client) => {
  if (clientToDisconnect) {
    try {
      await clientToDisconnect.disconnectUser();
      if (client === clientToDisconnect) {
        client = null;
        clientUserId = null;
      }
    } catch (error) {
      console.error("Error disconnecting Stream client:", error);
    }
  }
};
