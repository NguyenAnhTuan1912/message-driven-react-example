import { useQuery } from "@tanstack/react-query";

// Import apis
import { mock_getUsers } from "./api";

export const useUsersQuery = (limit: number = 5, skip: number = 0) => {
  return useQuery({
    queryKey: ["users", limit, skip],
    queryFn: () => mock_getUsers({ limit, skip }),
    placeholderData: (prev) => prev,
    // enabled: false,
  });
};
