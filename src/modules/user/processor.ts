import { create } from "zustand";

import { Processor } from "@/modules/processor";

// Import types
import type { TUser } from "./model";

export type TUserModuleState = {
  users: TUser[];
  _users: TUser[];
};

export const useUserModuleState = create<TUserModuleState>(() => {
  return {
    users: [],
    _users: [],
  };
});

class UserProcessor extends Processor<TUserModuleState> {}

export const userProcessor = new UserProcessor(
  useUserModuleState.getState,
  useUserModuleState.setState,
);
