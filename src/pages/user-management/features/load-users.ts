import { useEffect } from "react";

// Import modules
import { Processor } from "@/modules/processor";
import { userProcessor } from "@/modules/user/processor";
import { useUsersQuery } from "@/modules/user";

export const LOAD_USERS_COMMAND = Processor.createCommand();

export default function LoadUsersFeature() {
  const { data: users } = useUsersQuery();

  useEffect(() => {
    return userProcessor.registerListener(LOAD_USERS_COMMAND, (state) => {
      if (!users) return state;

      if (state.users) {
        state.users.push(...users);
      } else {
        state.users = users;
      }

      return {
        ...state,
        users: [...state.users],
      };
    });
  }, [users, users?.length]);

  return null;
}
