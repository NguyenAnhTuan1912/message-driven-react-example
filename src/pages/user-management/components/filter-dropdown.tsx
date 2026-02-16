// Import components
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { FILTER_USER_COMMAND } from "../features/filter-users";

// Import modules
import { userProcessor } from "@/modules/user";

// Import types
import type { JSX } from "react";

export type TFilterDropdownProps = {
  triggerButton: JSX.Element;
};

export default function FilterDropdown(props: TFilterDropdownProps) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>{props.triggerButton}</DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuGroup>
          <DropdownMenuLabel>Filter users</DropdownMenuLabel>
          <DropdownMenuItem className="flex flex-col items-start">
            <p>Active Status</p>
            <Select
              onValueChange={(value) => {
                userProcessor.sendMessage(FILTER_USER_COMMAND, {
                  activeStatus: value,
                });
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Active status" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="active">Active</SelectItem>
                  <SelectItem value="inactive">Inactive</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </DropdownMenuItem>

          <DropdownMenuItem className="flex flex-col items-start">
            <p>Sort name by</p>
            <Select
              onValueChange={(value) => {
                userProcessor.sendMessage(FILTER_USER_COMMAND, {
                  sort: {
                    target: "name",
                    value,
                  },
                });
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="asc">Asc</SelectItem>
                  <SelectItem value="desc">Desc</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </DropdownMenuItem>

          <DropdownMenuItem className="flex flex-col items-start">
            <p>Sort email by</p>
            <Select
              onValueChange={(value) => {
                userProcessor.sendMessage(FILTER_USER_COMMAND, {
                  sort: {
                    target: "email",
                    value,
                  },
                });
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="asc">Asc</SelectItem>
                  <SelectItem value="desc">Desc</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </DropdownMenuItem>

          <DropdownMenuItem className="flex flex-col items-start">
            <p>Sort age by</p>
            <Select
              onValueChange={(value) => {
                userProcessor.sendMessage(FILTER_USER_COMMAND, {
                  sort: {
                    target: "age",
                    value,
                  },
                });
              }}
            >
              <SelectTrigger className="w-full">
                <SelectValue placeholder="Sort by" />
              </SelectTrigger>
              <SelectContent>
                <SelectGroup>
                  <SelectItem value="default">Default</SelectItem>
                  <SelectItem value="asc">Asc</SelectItem>
                  <SelectItem value="desc">Desc</SelectItem>
                </SelectGroup>
              </SelectContent>
            </Select>
          </DropdownMenuItem>
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
