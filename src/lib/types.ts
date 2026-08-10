interface User {
  id: string;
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
  difficulty: string;
  host: User;
  participant: User | null;
  status: string;
  callId: string;
  createdAt: Date;
  updatedAt: Date;
};
