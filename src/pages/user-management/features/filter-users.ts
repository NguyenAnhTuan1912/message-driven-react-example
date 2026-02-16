import { useEffect } from "react";
import { toast } from "sonner";

// Import modules
import { Processor } from "@/modules/processor";
import { userProcessor } from "@/modules/user/processor";

// Import helpers / utils
import { updateAt } from "@/utils/list";

export const FILTER_USER_COMMAND = Processor.createCommand({
  onComplete() {
    toast.success("Filter users successfully");
  },
  onError(reason) {
    if (reason) toast.error(reason);
    else toast.error("Cannot filter users :(");
  },
});

export default function FilterUsersFeature() {
  useEffect(() => {
    return userProcessor.registerListener(
      FILTER_USER_COMMAND,
      (state, filter) => {
        let users: any = [];

        if (filter.activeStatus) {
          if (filter.activeStatus === "default") {
            users = state._users;
          }

          if (filter.activeStatus === "active") {
            users = state._users.filter((u) => u.isActive === true);
          }

          if (filter.activeStatus === "inactive") {
            users = state._users.filter((u) => u.isActive === false);
          }
        }

        if (filter.sort) {
          if (filter.sort.value === "default") {
            users = state._users;
          }

          // Name sort
          if (filter.sort.target === "name" && filter.sort.value === "asc") {
            users = [...state.users].sort((u1, u2) => {
              if (!u1.name) return -1;
              if (!u2.name) return 1;
              return u1.name.localeCompare(u2.name);
            });
          }

          if (filter.sort.target === "name" && filter.sort.value === "desc") {
            users = [...state.users].sort((u1, u2) => {
              if (!u1.name) return 1;
              if (!u2.name) return -1;
              return u2.name.localeCompare(u1.name);
            });
          }

          // Email sort
          if (filter.sort.target === "email" && filter.sort.value === "asc") {
            users = [...state.users].sort((u1, u2) => {
              if (!u1.email) return -1;
              if (!u2.email) return 1;
              return u1.email.localeCompare(u2.email);
            });
          }

          if (filter.sort.target === "email" && filter.sort.value === "desc") {
            users = [...state.users].sort((u1, u2) => {
              if (!u1.email) return 1;
              if (!u2.email) return -1;
              return u2.email.localeCompare(u1.email);
            });
          }

          // Age sort
          if (filter.sort.target === "age" && filter.sort.value === "asc") {
            users = [...state.users].sort((u1, u2) => {
              if (!u1.age) return -1;
              if (!u2.age) return 1;
              return u1.age - u2.age;
            });
          }

          if (filter.sort.target === "age" && filter.sort.value === "desc") {
            users = [...state.users].sort((u1, u2) => {
              if (!u1.age) return 1;
              if (!u2.age) return -1;
              return u2.age - u1.age;
            });
          }
        }

        return {
          ...state,
          users,
        };
      },
    );
  }, []);

  return null;
}
