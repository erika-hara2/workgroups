export interface WorkGroup {
  id: number;
  department: string;
  name: string;
}

export interface WorkGroupsResponse {
  workGroups: WorkGroup[];
}
