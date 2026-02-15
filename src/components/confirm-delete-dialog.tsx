import { useEffect } from "react";

// Import components
import { createDialog } from "./create-dialog";

// Import components
import { Button } from "./ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
  DialogHeader,
  DialogFooter,
} from "@/components/ui/dialog";

const {
  useDialogState,
  open,
  Component: ConfirmDeleteUserDialog,
} = createDialog({
  assignNewDialogComponent(useDialogState) {
    return function (_: any) {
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
                This action cannot be undone. This will permanently delete user
                and remove from our servers.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter>
              <Button
                variant="destructive"
                className="w-full"
                onClick={() => {
                  setIsOpen(false);
                  resolve(true);
                }}
              >
                Confirm
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      );
    };
  },
});

export {
  useDialogState as useConfirmDeleteUserDialogState,
  open as openConfirmDeleteUserDialog,
};

export default ConfirmDeleteUserDialog;
