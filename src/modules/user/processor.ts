import { create } from "zustand";

import { Processor } from "@/modules/processor";

// Import types
import type { TUser } from "./model";

export type TUserModuleState = {
  users: TUser[];
};

export const useUserModuleState = create<TUserModuleState>(() => {
  return {
    users: [],
  };
});

class UserProcessor extends Processor<
  ReturnType<typeof useUserModuleState.getState>
> {}

export const userProcessor = new UserProcessor(
  useUserModuleState.getState,
  useUserModuleState.setState,
);
