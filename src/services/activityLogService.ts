import { ActivityLogItem } from "@features/activity-log/types";
import { HeaderKeys, MediactResponse, MediactRestClient } from "./_restClient/medimatchRestClient";

export interface ActivityLogQuery {
  actionType?: string;
  startDate?: string;
  endDate?: string;
  page?: number;
  limit?: number;
  sortBy?: string;
  sortOrder?: string;
  jobCode?: string;
}

export interface ActivityLogListResponse {
  items: ActivityLogItem[];
  total: number;
  page: number;
  limit: number;
}

export class ActivityLogService {
  constructor(private readonly restClient: MediactRestClient) {}

  static getActivityLogsPath = () => "v2/backoffice/jobs/activity-logs";
  async getActivityLogs(
    facilityId: number,
    query: ActivityLogQuery,
  ): Promise<ActivityLogListResponse> {
    const url = ActivityLogService.getActivityLogsPath();
    const searchParams = new URLSearchParams();
    if (query.actionType) searchParams.set("actionType", query.actionType);
    if (query.startDate) searchParams.set("startDate", query.startDate);
    if (query.endDate) searchParams.set("endDate", query.endDate);
    if (query.page !== undefined) searchParams.set("page", String(query.page));
    if (query.limit !== undefined) searchParams.set("limit", String(query.limit));
    if (query.sortBy) searchParams.set("sortBy", query.sortBy);
    if (query.sortOrder) searchParams.set("sortOrder", query.sortOrder);
    if (query.jobCode) searchParams.set("jobCode", query.jobCode);

    const response = await this.restClient.get<MediactResponse<{ data: ActivityLogListResponse }>>(
      url + (searchParams.toString() ? `?${searchParams.toString()}` : ""),
      {
        headers: {
          [HeaderKeys.FACILITY_ID]: facilityId.toString(),
        },
      },
    );
    return response.data.data;
  }
}
