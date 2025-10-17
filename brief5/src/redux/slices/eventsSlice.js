import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_URL = 'http://localhost:3001';

// Get all events
export const getEvents = createAsyncThunk(
  'events/getAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/events`);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur lors du chargement';
      return rejectWithValue(message);
    }
  }
);

// Create event
export const createEvent = createAsyncThunk(
  'events/create',
  async (eventData, { rejectWithValue }) => {
    try {
      const newEvent = {
        ...eventData,
        id: Date.now(),
        participants: []
      };

      const response = await axios.post(`${API_URL}/events`, newEvent);
      toast.success('Événement créé avec succès !');
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur lors de la création';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// Update event
export const updateEvent = createAsyncThunk(
  'events/update',
  async ({ id, eventData }, { rejectWithValue }) => {
    try {
      const response = await axios.put(`${API_URL}/events/${id}`, eventData);
      toast.success('Événement modifié avec succès !');
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur lors de la modification';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// Delete event
export const deleteEvent = createAsyncThunk(
  'events/delete',
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/events/${id}`);
      toast.success('Événement supprimé avec succès !');
      return id;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur lors de la suppression';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// Join event
export const joinEvent = createAsyncThunk(
  'events/join',
  async (eventId, { rejectWithValue, getState }) => {
    try {
      const { auth } = getState();
      const userId = auth.user.id;

      // Get current event
      const eventResponse = await axios.get(`${API_URL}/events/${eventId}`);
      const event = eventResponse.data;
      
      console.log('Event data from API:', event);

      // Ensure participants array exists
      const participants = event.participants || [];
      console.log('Current participants:', participants, 'User ID:', userId);
      
      // Check if user already joined
      if (participants.includes(userId)) {
        toast.info('Vous participez déjà à cet événement');
        return { eventId, userId, action: 'already_joined' };
      }

      // Add user to participants
      const updatedEvent = {
        ...event,
        participants: [...participants, userId]
      };

      await axios.put(`${API_URL}/events/${eventId}`, updatedEvent);
      toast.success('Inscription à l\'événement réussie !');
      
      return { eventId, userId, action: 'joined' };
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur lors de l\'inscription';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// Leave event
export const leaveEvent = createAsyncThunk(
  'events/leave',
  async (eventId, { rejectWithValue, getState }) => {
    try {
      const { auth } = getState();
      const userId = auth.user.id;

      // Get current event
      const eventResponse = await axios.get(`${API_URL}/events/${eventId}`);
      const event = eventResponse.data;

      // Remove user from participants
      const participants = event.participants || [];
      const updatedEvent = {
        ...event,
        participants: participants.filter(id => id !== userId)
      };

      await axios.put(`${API_URL}/events/${eventId}`, updatedEvent);
      toast.success('Vous avez quitté l\'événement');
      
      return { eventId, userId, action: 'left' };
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur lors de la désinscription';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

const initialState = {
  events: [],
  isLoading: false,
  isError: false,
  message: '',
};

export const eventsSlice = createSlice({
  name: 'events',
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
      .addCase(getEvents.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getEvents.fulfilled, (state, action) => {
        state.isLoading = false;
        state.events = action.payload;
      })
      .addCase(getEvents.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(createEvent.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createEvent.fulfilled, (state, action) => {
        state.isLoading = false;
        state.events.push(action.payload);
      })
      .addCase(createEvent.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(updateEvent.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateEvent.fulfilled, (state, action) => {
        state.isLoading = false;
        const index = state.events.findIndex(event => event.id == action.payload.id);
        if (index !== -1) {
          state.events[index] = action.payload;
        }
      })
      .addCase(updateEvent.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(joinEvent.fulfilled, (state, action) => {
        const { eventId, userId, action: actionType } = action.payload;
        if (actionType === 'joined') {
          const event = state.events.find(e => e.id == eventId);
          if (event && !event.participants.includes(userId)) {
            event.participants.push(userId);
          }
        }
      })
      .addCase(leaveEvent.fulfilled, (state, action) => {
        const { eventId, userId } = action.payload;
        const event = state.events.find(e => e.id == eventId);
        if (event) {
          event.participants = event.participants.filter(id => id !== userId);
        }
      })
      .addCase(deleteEvent.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteEvent.fulfilled, (state, action) => {
        state.isLoading = false;
        state.events = state.events.filter(event => event.id != action.payload);
      })
      .addCase(deleteEvent.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { reset } = eventsSlice.actions;
export default eventsSlice.reducer;