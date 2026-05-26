import type {RootState} from "../..";

export const getLogRecords = (state: RootState) => state.logRecordsSlice;
export const getAllLogRecordsForCalendar = (state: RootState) => state.logRecordsSlice.allPeriodItems;
