export interface EditedJobMetadata {
  changedFields: string[];
  before: Record<string, unknown>;
  after: Record<string, unknown>;
}

export interface ActivityLogItem {
  id: number;
  jobCode: string;
  department: string;
  performedBy: string;
  actionType: string;
  description: string;
  quotaUsed: number;
  createdAt: string;
  metadata: EditedJobMetadata | null;
}
