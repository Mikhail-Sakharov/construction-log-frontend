import {createAsyncThunk} from '@reduxjs/toolkit';

import type {ThunkConfig} from '../..';
import type {WorkType} from '../../../types/types';

import {ApiRoute} from '../../../constants/api-route';

export const fetchWorkTypes = createAsyncThunk<WorkType[], void, ThunkConfig>(
  'workTypes/fetchAll',
  async (_args, {extra: api}) => {
    const {data} = await api.get<WorkType[]>(ApiRoute.WorkType.ALL);

    return data;
  }
);
