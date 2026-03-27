export type User = {
  id: string;
  name: string;
  email: string;
  avatarUrl?: string;
};

export type Session = {
  token: string;
  user: User;
  expiresAt: string;
};
