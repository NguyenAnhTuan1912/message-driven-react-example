import { useEffect } from "react";
import { create } from "zustand";

// Import components
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

// Import types
import type { UseBoundStore, StoreApi } from "zustand";
import type { JSX } from "react";

export type TBaseDialogState = {
  isOpen: boolean;

  setIsOpen(status: boolean): void;
  resolve?(value: any): void;
  reject?(reason?: string): void;
};

export type TCreateDialogParams<T, P = any> = {
  assignNewDialogComponent?(
    useState: UseBoundStore<StoreApi<TBaseDialogState & T>>,
  ): (props: P) => JSX.Element;
  extendState?(
    set: (fn: (state: TBaseDialogState & T) => TBaseDialogState & T) => void,
  ): T;
};

export function createDialog<T = any, P = any>(
  params?: TCreateDialogParams<T, P>,
) {
  const useDialogState = create<TBaseDialogState & T>((set) => {
    let extendedState: T = {} as any;

    if (params && params.extendState) {
      extendedState = params.extendState(set);
    }

    return {
      isOpen: false,

      // Methods
      setIsOpen(status) {
        set((state) => {
          return {
            ...state,
            isOpen: status,
          };
        });
      },
      resolve: undefined,
      reject: undefined,

      ...extendedState,
    };
  });
  let Component = function (_: P) {
    const { isOpen, setIsOpen, resolve } = useDialogState();

    useEffect(() => {
      if (!isOpen && resolve) {
        resolve(null);
      }
    }, [isOpen]);

    return (
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Are you absolutely sure?</DialogTitle>
            <DialogDescription>
              This action cannot be undone. This will permanently delete your
              account and remove your data from our servers.
            </DialogDescription>
          </DialogHeader>
        </DialogContent>
      </Dialog>
    );
  };

  if (params && params.assignNewDialogComponent) {
    Component = params.assignNewDialogComponent(useDialogState);
  }

  return {
    useDialogState,
    open() {
      return new Promise((resolve, reject) => {
        useDialogState.setState((state) => ({
          ...state,
          isOpen: true,
          resolve,
          reject,
        }));
      });
    },
    Component,
  };
}
