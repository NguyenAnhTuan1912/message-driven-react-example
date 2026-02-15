import { nanoid } from "nanoid";

export type TUser = {
  id: string;
  name?: string;
  email?: string;
  age?: number;
  isActive?: boolean;
  createdAt: string;
  updatedAt?: string;
};

/**
 * Initiate new user.
 * @returns
 */
export function initiateUser() {
  return {
    id: nanoid(),
    name: "",
    email: "",
    age: new Date().getFullYear() - 2002,
    isActive: false,
    createdAt: new Date().toISOString(),
    updatedAt: "",
  };
}
