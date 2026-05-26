import {combineReducers} from '@reduxjs/toolkit';

import {workTypeSlice} from './slices/work-type-slice/work-type-slice';
import {logRecordsSlice} from './slices/log-record-slice/log-record-slice';

export const rootReducer = combineReducers({
  workTypeSlice: workTypeSlice.reducer,
  logRecordsSlice: logRecordsSlice.reducer
});
