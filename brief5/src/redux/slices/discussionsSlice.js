import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_URL = 'http://localhost:3001';

// Get all posts
export const getPosts = createAsyncThunk(
  'discussions/getAll',
  async (_, { rejectWithValue }) => {
    try {
      const response = await axios.get(`${API_URL}/posts`);
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur lors du chargement';
      return rejectWithValue(message);
    }
  }
);

// Create post
export const createPost = createAsyncThunk(
  'discussions/create',
  async (postData, { rejectWithValue, getState }) => {
    try {
      const { auth } = getState();
      const newPost = {
        ...postData,
        id: Date.now(),
        authorId: auth.user.id,
        authorName: auth.user.name,
        createdAt: new Date().toISOString()
      };

      const response = await axios.post(`${API_URL}/posts`, newPost);
      toast.success('Message publié avec succès !');
      return response.data;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur lors de la publication';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// Delete post (admin only)
export const deletePost = createAsyncThunk(
  'discussions/delete',
  async (id, { rejectWithValue }) => {
    try {
      await axios.delete(`${API_URL}/posts/${id}`);
      toast.success('Message supprimé avec succès !');
      return id;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur lors de la suppression';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

const initialState = {
  posts: [],
  isLoading: false,
  isError: false,
  message: '',
};

export const discussionsSlice = createSlice({
  name: 'discussions',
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
      .addCase(getPosts.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(getPosts.fulfilled, (state, action) => {
        state.isLoading = false;
        state.posts = action.payload;
      })
      .addCase(getPosts.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(createPost.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(createPost.fulfilled, (state, action) => {
        state.isLoading = false;
        state.posts.unshift(action.payload); // Add to beginning
      })
      .addCase(createPost.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      .addCase(deletePost.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deletePost.fulfilled, (state, action) => {
        state.isLoading = false;
        state.posts = state.posts.filter(post => post.id !== action.payload);
      })
      .addCase(deletePost.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { reset } = discussionsSlice.actions;
export default discussionsSlice.reducer;