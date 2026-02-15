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
  Component: CreateUserDialog,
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
      const { isOpen, setIsOpen, resolve } = useDialogState();

      const form = useForm({
        defaultValues: {
          name: "",
          email: "",
          age: 18,
          isActive: false,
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

export {
  useDialogState as useEditUserDialogState,
  open as openCreateUserDialog,
};

export default CreateUserDialog;
