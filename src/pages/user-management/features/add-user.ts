import { useEffect } from "react";
import { nanoid } from "nanoid";
import { toast } from "sonner";

// Import modules
import { Processor } from "@/modules/processor";
import { userProcessor } from "@/modules/user/processor";

export const ADD_USER_COMMAND = Processor.createCommand({
  onComplete() {
    toast.success("Add new user successfully");
  },
  onError(reason) {
    if (reason) toast.error(reason);
    else toast.error("Cannot add new user :(");
  },
});

export default function AddUserFeature() {
  useEffect(() => {
    return userProcessor.registerListener(ADD_USER_COMMAND, (state, user) => {
      user.id = nanoid();
      user.createdAt = new Date().toISOString();
      state.users.unshift(user);

      const newUsers = [...state.users];

      return {
        ...state,
        users: newUsers,
        _users: newUsers,
      };
    });
  }, []);

  return null;
}
