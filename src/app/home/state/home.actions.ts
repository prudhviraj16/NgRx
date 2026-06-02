import { createAction, props } from "@ngrx/store";

export const fetchDataLoading = createAction('[Users] Load Users');
export const fetchData = createAction(
  '[Users] Load Users Success',
  props<{ users: any }>()
);
export const fetchDataFailed = createAction(
  '[Users] Load Users Failure',
  props<{ error: any }>()
);