import {combineReducers} from '@reduxjs/toolkit';

import {workTypeSlice} from './slices/work-type-slice/work-type-slice';

export const rootReducer = combineReducers({
  workTypeSlice: workTypeSlice.reducer
});
