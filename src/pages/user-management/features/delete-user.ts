import { useEffect } from "react";
import { toast } from "sonner";

// Import modules
import { Processor } from "@/modules/processor";
import { userProcessor } from "@/modules/user/processor";

// Import helpers / utils
import { deleteAt } from "@/utils/list";

export const DELETE_USER_COMMAND = Processor.createCommand({
  onComplete() {
    toast.success("Delete user successfully");
  },
  onError(reason) {
    if (reason) toast.error(reason);
    else toast.error("Cannot delete user :(");
  },
});

export default function DeleteUserFeature() {
  useEffect(() => {
    return userProcessor.registerListener(
      DELETE_USER_COMMAND,
      (state, user) => {
        const idx = state.users.findIndex((u: any) => u.id === user.id);

        if (idx === -1) return state;

        state.users = deleteAt(state.users, idx);

        const newUsers = [...state.users];

        return {
          ...state,
          users: newUsers,
          _users: newUsers,
        };
      },
    );
  }, []);

  return null;
}
