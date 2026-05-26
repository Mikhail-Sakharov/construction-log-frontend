import {createAsyncThunk} from '@reduxjs/toolkit';

import type {ThunkConfig} from '../..';

import {ApiRoute} from '../../../constants/api-route';

import type {CreateLogRecordDto, LogRecord} from '../../../types/types';

export const fetchLogRecords = createAsyncThunk<LogRecord[], void, ThunkConfig>(
  'logRecords/fetchAll',
  async (_args, {extra: api}) => {
    const {data} = await api.get<LogRecord[]>(ApiRoute.LogRecord.ALL);

    return data;
  }
);

export const createLogRecord = createAsyncThunk<LogRecord, CreateLogRecordDto, ThunkConfig>(
  'logRecords/create',
  async (dto, {extra: api}) => {
    const {data} = await api.post<LogRecord>('/log-records', dto);

    return data;
  }
);

export const updateLogRecord = createAsyncThunk<
  LogRecord,
  {id: number; dto: Partial<CreateLogRecordDto>},
  ThunkConfig
>(
  'logRecords/update',
  async ({id, dto}, {extra: api}) => {
    const {data} = await api.patch<LogRecord>(`${ApiRoute.LogRecord.ALL}/${id}`, dto);

    return data;
  }
);
