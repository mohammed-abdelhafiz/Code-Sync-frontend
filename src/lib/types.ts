export interface User {
  id: number;
  name: string;
  email: string;
  profileImage: string;
  clerkId: string;
  hostedSessions: Session[];
  participatedSessions: Session[];
  createdAt: Date;
  updatedAt: Date;
}

export type Session = {
  id: string;
  problem: string;
  difficulty: "easy" | "medium" | "hard";
  host: User;
  participant: User | null;
  status: "active" | "completed";
  callId: string | null;
  createdAt: Date;
  updatedAt: Date;
};
