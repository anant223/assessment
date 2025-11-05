export interface User {
  username: string;
  password: string;
  role: "admin" | "user";
}

export const users: User[] = [
  { username: "admin", password: "admin123", role: "admin" },
  { username: "user", password: "user123", role: "user" },
];
