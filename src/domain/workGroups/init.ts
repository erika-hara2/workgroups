import type { WorkGroupsResponse } from "./types";

export const workGroupsResponseInitialize = (): WorkGroupsResponse => {
  return {
    workGroups: [],
  };
};
