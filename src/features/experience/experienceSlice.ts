import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

import type { ExperienceDefinition } from './experienceTypes';

import { fetchExperienceData } from './experienceService';

interface ExperienceState {
  data: ExperienceDefinition[];
  loading: boolean;
  error: string | null;
}

const initialState: ExperienceState = {
  data: [],
  loading: false,
  error: null,
};

export const fetchExperiences = createAsyncThunk<
  ExperienceDefinition[],
  void,
  { rejectValue: string }
>('experience/fetchExperiences', async (_, { rejectWithValue }) => {
  try {
    return await fetchExperienceData();
  } catch (error) {
    return rejectWithValue(
      error instanceof Error ? error.message : 'Something went wrong',
    );
  }
});

const experienceSlice = createSlice({
  name: 'experience',
  initialState,
  reducers: {
    clearExperiences: state => {
      state.data = [];
      state.error = null;
    },
  },
  extraReducers: builder => {
    builder
      .addCase(fetchExperiences.pending, state => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchExperiences.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchExperiences.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload ?? 'Failed to fetch experiences';
      });
  },
});

export const { clearExperiences } = experienceSlice.actions;

export default experienceSlice.reducer;
