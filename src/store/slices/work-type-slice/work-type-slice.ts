import {createSlice} from '@reduxjs/toolkit';

import type {WorkType} from '../../../types/types';

import {fetchWorkTypes} from './work-type-api-actions';

interface WorkTypeState {
  items: WorkType[];
  isLoading: boolean;
  error: string | null;
}

const initialState: WorkTypeState = {
  items: [],
  isLoading: false,
  error: null,
};

export const workTypeSlice = createSlice({
  name: 'workTypes',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchWorkTypes.pending, (state) => {
        state.isLoading = true;
        state.error = null;
      })
      .addCase(fetchWorkTypes.fulfilled, (state, action) => {
        state.isLoading = false;
        state.items = action.payload;
      })
      .addCase(fetchWorkTypes.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});
