// Import consts
import { SEED_USERS } from "@/consts/seed-users";

// Import helpers / utils
import { wait } from "@/utils/other";

export type TGetUsersParams = {
  limit?: number;
  skip?: number;
};

export async function mock_getUsers(params: TGetUsersParams) {
  const { limit = 5, skip = 0 } = params;

  // Wait for 1 second
  wait(1000);

  return SEED_USERS.slice(skip, skip + limit);
}
