import { Edit, Trash } from "lucide-react";

// Import components
import { Button } from "@/components/ui/button";
import { openConfirmDeleteUserDialog } from "@/components/confirm-delete-dialog";
import { openEditUserDialog } from "./edit-user-dialog";

// Import features
import { EDIT_USER_COMMAND } from "../features/edit-user";
import { DELETE_USER_COMMAND } from "../features/delete-user";

// Import modules
import { userProcessor } from "@/modules/user";

// Import helpers / utils
import { cn } from "@/lib/utils";

// Import types
import type { ColumnDef } from "@tanstack/react-table";
import type { TUser } from "@/modules/user/model";

export const columns: ColumnDef<TUser>[] = [
  {
    accessorKey: "name",
    header: "Name",
  },
  {
    accessorKey: "email",
    header: "Email",
  },
  {
    accessorKey: "age",
    header: "Age",
  },
  {
    accessorKey: "isActive",
    header: "Active Status",
    cell: ({ row }) => {
      const isActive = row.getValue("isActive") as boolean;

      return (
        <span
          className={cn(
            "inline-flex items-center px-2 py-1 rounded text-xs font-medium",
            isActive
              ? "bg-green-100 text-green-700"
              : "bg-red-100 text-red-700",
          )}
        >
          {isActive ? "Active" : "Inactive"}
        </span>
      );
    },
  },
  {
    accessorKey: "createdAt",
    header: "Created Date",
    cell: ({ row }) => {
      const createdAt = row.getValue("createdAt") as string;
      return <span>{new Date(createdAt).toLocaleString()}</span>;
    },
  },
  {
    accessorKey: "updatedAt",
    header: "Updated Date",
    cell: ({ row }) => {
      const updatedAt = row.getValue("updatedAt") as string;
      return (
        <span>
          {updatedAt ? new Date(updatedAt).toLocaleString() : "No data"}
        </span>
      );
    },
  },
  {
    accessorKey: "actions",
    header: "Actions",
    cell: ({ row }) => {
      const user = row.original;
      return (
        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              openEditUserDialog(user).then((result: any) => {
                if (result === null) return;

                if (result) {
                  const user = result.value;
                  userProcessor.sendMessage(EDIT_USER_COMMAND, user);
                  return;
                }
              });
            }}
          >
            <Edit className="h-4 w-4 mr-1" /> Edit
          </Button>
          <Button
            variant="destructive"
            size="sm"
            onClick={() =>
              openConfirmDeleteUserDialog().then((result) => {
                if (result === null) return;

                if (result) {
                  userProcessor.sendMessage(DELETE_USER_COMMAND, user);
                  return;
                }
              })
            }
          >
            <Trash className="h-4 w-4 mr-1" /> Delete
          </Button>
        </div>
      );
    },
  },
];
