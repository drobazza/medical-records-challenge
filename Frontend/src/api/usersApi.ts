import type { User } from "../types/User";

const BASE_URL = "http://localhost:8080/api";

export const getAllUsers = async (): Promise<User[]> => {
  const res = await fetch(`${BASE_URL}/users`);
  if (!res.ok) throw new Error("Error fetching users");
  return res.json();
};
