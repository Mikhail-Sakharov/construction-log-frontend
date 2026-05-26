import {createSlice} from '@reduxjs/toolkit';

import type {LogRecord} from '../../../types/types';

import {deleteLogRecord, fetchLogRecords, updateLogRecord} from './log-record-api-actions';

interface LogRecordState {
  items: LogRecord[];
  allPeriodItems: LogRecord[];
  isLoading: boolean;
  error: string | null;
}

const initialState: LogRecordState = {
  items: [],
  allPeriodItems: [],
  isLoading: false,
  error: null,
};

export const logRecordsSlice = createSlice({
  name: 'logRecords',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchLogRecords.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchLogRecords.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;

        // Сохраняем массив всех записей (для того, чтобы не пропадали точки в календаре)
        if (!action.meta.arg || (!action.meta.arg.startDate && !action.meta.arg.endDate)) {
          state.allPeriodItems = action.payload;
        }
      })
      .addCase(fetchLogRecords.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      })
      .addCase(updateLogRecord.fulfilled, (state, action) => {
        const index = state.items.findIndex((item) => item.id === action.payload.id);
        if (index !== -1) {
          state.items[index] = action.payload; 
        }
      })
      .addCase(deleteLogRecord.fulfilled, (state, action) => {
        state.items = state.items.filter((item) => item.id !== action.payload);
        state.allPeriodItems = state.allPeriodItems.filter((item) => item.id !== action.payload);
      });
  },
});
