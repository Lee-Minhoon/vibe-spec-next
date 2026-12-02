import { useMutation, useQueryClient } from "@tanstack/react-query";

import { updateUser } from "./api";
import { userQueryKeys, userQueryOptions } from "./queries";
import type { UserUpdateValues } from "./types";

export function useUpdateUser(id: string) {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (values: UserUpdateValues) => updateUser(id, values),
    onSuccess: (user) => {
      queryClient.setQueryData(userQueryOptions(id).queryKey, user);

      return queryClient.invalidateQueries({
        queryKey: userQueryKeys.lists(),
      });
    },
  });
}
