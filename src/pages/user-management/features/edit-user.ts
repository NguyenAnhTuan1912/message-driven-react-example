import { useEffect } from "react";
import { toast } from "sonner";

// Import modules
import { Processor } from "@/modules/processor";
import { userProcessor } from "@/modules/user/processor";

// Import helpers / utils
import { updateAt } from "@/utils/list";

export const EDIT_USER_COMMAND = Processor.createCommand({
  onComplete() {
    toast.success("Edit user successfully");
  },
  onError(reason) {
    if (reason) toast.error(reason);
    else toast.error("Cannot edit user :(");
  },
});

export default function EditUserFeature() {
  useEffect(() => {
    return userProcessor.registerListener(EDIT_USER_COMMAND, (state, user) => {
      const idx = state.users.findIndex((u: any) => u.id === user.id);

      if (idx === -1) return state;

      user.updatedAt = new Date().toISOString();
      state.users = updateAt(state.users, idx, user);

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
