export interface WorkType {
  id: number;
  name: string;
  unit: string;
}

export interface LogRecord {
  id: number;
  date: string;
  volume: number;
  workerName: string;
  workTypeId: number;
  createdAt: string;
  workType: WorkType;
}

export interface CreateLogRecordDto {
  date: string;
  volume: number;
  workerName: string;
  workTypeId: number;
}

export interface LogRecordQuery {
  startDate?: string;
  endDate?: string;
}
