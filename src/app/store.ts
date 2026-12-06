import { configureStore } from '@reduxjs/toolkit';
import experienceReducer from '../features/experience/experienceSlice';

export const store = configureStore({
  reducer: {
    experience: experienceReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;