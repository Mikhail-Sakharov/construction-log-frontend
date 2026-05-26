import {createAsyncThunk} from '@reduxjs/toolkit';

import type {ThunkConfig} from '../..';

import {ApiRoute} from '../../../constants/api-route';

import type {LogRecord} from '../../../types/types';

export const fetchLogRecords = createAsyncThunk<LogRecord[], void, ThunkConfig>(
  'logRecords/fetchAll',
  async (_args, {extra: api}) => {
    const {data} = await api.get<LogRecord[]>(ApiRoute.LogRecord.ALL);

    return data;
  }
);
