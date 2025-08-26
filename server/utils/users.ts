// server/utils/users.ts

type User = {
  email: string;
  passwordHash: string;
};

const users = new Map<string, User>();

export function createUser(email: string, passwordHash: string): boolean {
  if (users.has(email)) return false;
  users.set(email, { email, passwordHash });
  return true;
}

export function getUser(email: string): User | undefined {
  return users.get(email);
}
