import { useEffect } from "react";
import { ListFilter } from "lucide-react";

// Import consts
import { TYPOGRAPHY } from "@/consts/typography";

// Import components
import { Button } from "@/components/ui/button";
import ConfirmDeleteUserDialog from "@/components/confirm-delete-dialog";
import UserManagementTable from "./components/data-table";
import { columns } from "./components/columns";
import CreateUserDialog, {
  openCreateUserDialog,
} from "./components/create-user-dialog";
import EditUserDialog from "./components/edit-user-dialog";
import FilterDropdown from "./components/filter-dropdown";

// Import features
import LoadUsersFeature, { LOAD_USERS_COMMAND } from "./features/load-users";
import EditUserFeature from "./features/edit-user";
import AddUserFeature, { ADD_USER_COMMAND } from "./features/add-user";
import DeleteUserFeature from "./features/delete-user";
import FilterUsersFeature from "./features/filter-users";

// Import modules
import { userProcessor, useUserModuleState } from "@/modules/user";

export default function UserManagementPage() {
  const { users } = useUserModuleState();

  useEffect(() => {
    const timeout = setTimeout(() => {
      userProcessor.sendMessage(LOAD_USERS_COMMAND);
    }, 0);

    return () => {
      clearTimeout(timeout);
    };
  }, []);

  return (
    <>
      <CreateUserDialog />
      <EditUserDialog />
      <ConfirmDeleteUserDialog />
      <>
        <LoadUsersFeature />
        <EditUserFeature />
        <AddUserFeature />
        <DeleteUserFeature />
        <FilterUsersFeature />
      </>
      <div className="flex flex-col gap-3">
        <div className="flex justify-between items-center gap-2">
          <h2 className={TYPOGRAPHY.H2}>User Management</h2>
          <div className="flex items-center gap-2">
            <FilterDropdown
              triggerButton={
                <Button variant="outline">
                  Filter
                  <ListFilter />
                </Button>
              }
            />

            <Button
              onClick={() => {
                openCreateUserDialog().then((result: any) => {
                  if (result === null) return;

                  if (result) {
                    const user = result.value;
                    userProcessor.sendMessage(ADD_USER_COMMAND, user);
                    return;
                  }
                });
              }}
            >
              Add user
            </Button>
          </div>
        </div>
        <UserManagementTable columns={columns} data={users} />
      </div>
    </>
  );
}
