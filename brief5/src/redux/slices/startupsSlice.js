import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_URL = 'http://localhost:3001';

// Get all startups
export const getStartups = createAsyncThunk(
  'startups/getAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/startups`);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur lors du chargement';
      return rejectWithValue(message);
    }
  }
);

// Create startup
export const createStartup = createAsyncThunk(
  'startups/create',
  async (startupData, { rejectWithValue, getState }) => {
    try {
      const { auth } = getState();
      const newStartup = {
        ...startupData,
        id: Date.now(),
        ownerId: auth.user.id,
        createdAt: new Date().toISOString().split('T')[0]
      };

      const response = await axios.post(`${API_URL}/startups`, newStartup);
      toast.success('Startup créée avec succès !');
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur lors de la création';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// Update startup
export const updateStartup = createAsyncThunk(
  'startups/update',
  async ({ id, startupData }, { rejectWithValue, getState }) => {
    try {
      const { auth } = getState();
      const updatedStartup = {
        ...startupData,
        id: id, // Keep ID as is (string or number)
        ownerId: auth.user.id,
        createdAt: startupData.createdAt // Keep original creation date
      };

      const response = await axios.put(`${API_URL}/startups/${id}`, updatedStartup);
      toast.success('Startup modifiée avec succès !');
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur lors de la modification';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// Delete startup
export const deleteStartup = createAsyncThunk(
  'startups/delete',
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/startups/${id}`);
      toast.success('Startup supprimée avec succès !');
      return id;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur lors de la suppression';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

const initialState = {
  startups: [],
  isLoading: false,
  isError: false,
  message: '',
};

export const startupsSlice = createSlice({
  name: 'startups',
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isError = false;
      state.message = '';
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getStartups.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getStartups.fulfilled, (state, action) => {
        state.isLoading = false;
        state.startups = action.payload;
      })
      .addCase(getStartups.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(createStartup.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createStartup.fulfilled, (state, action) => {
        state.isLoading = false;
        state.startups.push(action.payload);
      })
      .addCase(createStartup.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(updateStartup.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateStartup.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.startups.findIndex(startup => startup.id == action.payload.id);
        if (index !== -1) {
          state.startups[index] = action.payload;
        }
      })
      .addCase(updateStartup.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(deleteStartup.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteStartup.fulfilled, (state, action) => {
        state.isLoading = false;
        state.startups = state.startups.filter(startup => startup.id != action.payload);
      })
      .addCase(deleteStartup.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { reset } = startupsSlice.actions;
export default startupsSlice.reducer;