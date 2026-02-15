import { useEffect } from "react";
import { useForm } from "@tanstack/react-form";

// Import components
import { createDialog } from "@/components/create-dialog";

// Import components
import UserForm from "./user-form";

import { userFormSchema } from "../form-schema";

// Import types
import type { TUser } from "@/modules/user";
import type { TUserFormValues } from "../type";

type TExtendedState = {
  user: TUser | null;
  setUser(user: TUser): void;
};

const {
  useDialogState,
  open,
  Component: EditUserDialog,
} = createDialog<TExtendedState>({
  extendState(set) {
    return {
      user: null,
      setUser(user: TUser) {
        set((state) => ({
          ...state,
          user,
        }));
      },
    };
  },
  assignNewDialogComponent(useDialogState) {
    return function (_: any) {
      const { user, isOpen, setIsOpen, resolve } = useDialogState();

      const form = useForm({
        defaultValues: {
          id: user?.id,
          name: user?.name,
          email: user?.email,
          age: user?.age,
          isActive: user?.isActive,
        } as TUserFormValues,
        validators: {
          onSubmit: userFormSchema,
        },
        onSubmit: async (values) => {
          setIsOpen(false);
          if (resolve) {
            resolve(values);
            form.reset();
          }
        },
      });

      useEffect(() => {
        if (!isOpen && resolve) {
          resolve(null);
        }
      }, [isOpen]);

      return <UserForm isOpen={isOpen} setIsOpen={setIsOpen} form={form} />;
    };
  },
});

function openEditUserDialog(user: TUser) {
  useDialogState.setState((state) => ({ ...state, user }));
  return open();
}

export { useDialogState as useEditUserDialogState, openEditUserDialog };

export default EditUserDialog;
