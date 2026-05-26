import {createAsyncThunk} from '@reduxjs/toolkit';

import type {ThunkConfig} from '../..';

import {ApiRoute} from '../../../constants/api-route';

import type {CreateLogRecordDto, LogRecord, LogRecordQuery} from '../../../types/types';

export const fetchLogRecords = createAsyncThunk<LogRecord[], LogRecordQuery | undefined, ThunkConfig>(
  'logRecords/fetchAll',
  async (query, {extra: api}) => {
    const {data} = await api.get<LogRecord[]>(ApiRoute.LogRecord.ALL, {params: query});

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

export const deleteLogRecord = createAsyncThunk<
  number,
  number,
  ThunkConfig
>(
  'logRecords/delete',
  async (id, {extra: api}) => {
    await api.delete(`${ApiRoute.LogRecord.ALL}/${id}`);

    return id;
  }
);
