import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import axios from 'axios';
import { toast } from 'react-toastify';

const API_URL = 'http://localhost:3001';

// Get user from localStorage
const getUserFromStorage = () => {
  try {
    const user = localStorage.getItem('user');
    return user ? JSON.parse(user) : null;
  } catch (error) {
    return null;
  }
};

const initialState = {
  user: getUserFromStorage(),
  isError: false,
  isSuccess: false,
  isLoading: false,
  message: '',
};

// Register user
export const register = createAsyncThunk(
  'auth/register',
  async (userData, { rejectWithValue }) => {
    try {
      // Check if user already exists
      const existingUsersResponse = await axios.get(`${API_URL}/users`);
      const existingUsers = existingUsersResponse.data;
      
      const userExists = existingUsers.find(user => user.email === userData.email);
      if (userExists) {
        toast.error('Un utilisateur avec cet email existe déjà');
        return rejectWithValue('Un utilisateur avec cet email existe déjà');
      }

      // Create new user
      const newUser = {
        id: Date.now(),
        name: userData.name,
        email: userData.email,
        password: userData.password, // In production, this should be hashed
        role: userData.role || 'visitor',
        registeredEvents: [],
        createdAt: new Date().toISOString()
      };

      const response = await axios.post(`${API_URL}/users`, newUser);
      
      // Remove password from response for security
      const { password, ...userWithoutPassword } = response.data;
      
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      toast.success('Inscription réussie ! Bienvenue !');
      
      return userWithoutPassword;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur lors de l\'inscription';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// Login user
export const login = createAsyncThunk(
  'auth/login',
  async (userData, { rejectWithValue }) => {
    try {
      // Get all users
      const response = await axios.get(`${API_URL}/users`);
      const users = response.data;
      
      // Find user by email and password
      const user = users.find(
        u => u.email === userData.email && u.password === userData.password
      );
      
      if (!user) {
        toast.error('Email ou mot de passe incorrect');
        return rejectWithValue('Email ou mot de passe incorrect');
      }
      
      // Remove password from user object for security
      const { password, ...userWithoutPassword } = user;
      
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      toast.success(`Bienvenue ${user.name} !`);
      
      return userWithoutPassword;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur lors de la connexion';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// Logout user
export const logout = createAsyncThunk(
  'auth/logout',
  async (_, { rejectWithValue }) => {
    try {
      localStorage.removeItem('user');
      toast.success('Déconnexion réussie');
      return null;
    } catch (error) {
      const message = error.message || 'Erreur lors de la déconnexion';
      return rejectWithValue(message);
    }
  }
);

// Update user profile
export const updateProfile = createAsyncThunk(
  'auth/updateProfile',
  async (userData, { rejectWithValue, getState }) => {
    try {
      const { auth } = getState();
      const userId = auth.user.id;
      
      const updatedUser = {
        ...auth.user,
        ...userData,
        id: userId // Ensure ID doesn't change
      };
      
      const response = await axios.put(`${API_URL}/users/${userId}`, updatedUser);
      
      // Remove password from response
      const { password, ...userWithoutPassword } = response.data;
      
      localStorage.setItem('user', JSON.stringify(userWithoutPassword));
      toast.success('Profil mis à jour avec succès !');
      
      return userWithoutPassword;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur lors de la mise à jour';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// Change password
export const changePassword = createAsyncThunk(
  'auth/changePassword',
  async ({ currentPassword, newPassword }, { rejectWithValue, getState }) => {
    try {
      const { auth } = getState();
      const userId = auth.user.id;
      
      // Get current user data
      const userResponse = await axios.get(`${API_URL}/users/${userId}`);
      const currentUser = userResponse.data;
      
      // Verify current password
      if (currentUser.password !== currentPassword) {
        toast.error('Mot de passe actuel incorrect');
        return rejectWithValue('Mot de passe actuel incorrect');
      }
      
      // Update password
      const updatedUser = {
        ...currentUser,
        password: newPassword
      };
      
      await axios.put(`${API_URL}/users/${userId}`, updatedUser);
      toast.success('Mot de passe modifié avec succès !');
      
      return { message: 'Mot de passe modifié avec succès' };
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur lors du changement de mot de passe';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

// Delete account
export const deleteAccount = createAsyncThunk(
  'auth/deleteAccount',
  async (password, { rejectWithValue, getState }) => {
    try {
      const { auth } = getState();
      const userId = auth.user.id;
      
      // Get current user data to verify password
      const userResponse = await axios.get(`${API_URL}/users/${userId}`);
      const currentUser = userResponse.data;
      
      // Verify password
      if (currentUser.password !== password) {
        toast.error('Mot de passe incorrect');
        return rejectWithValue('Mot de passe incorrect');
      }
      
      // Delete user account
      await axios.delete(`${API_URL}/users/${userId}`);
      
      // Remove from localStorage
      localStorage.removeItem('user');
      toast.success('Compte supprimé avec succès');
      
      return null;
    } catch (error) {
      const message = error.response?.data?.message || error.message || 'Erreur lors de la suppression du compte';
      toast.error(message);
      return rejectWithValue(message);
    }
  }
);

export const authSlice = createSlice({
  name: 'auth',
  initialState,
  reducers: {
    reset: (state) => {
      state.isLoading = false;
      state.isError = false;
      state.isSuccess = false;
      state.message = '';
    },
    clearUser: (state) => {
      state.user = null;
      localStorage.removeItem('user');
    },
  },
  extraReducers: (builder) => {
    builder
      // Register
      .addCase(register.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(register.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.user = action.payload;
      })
      .addCase(register.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        state.user = null;
      })
      // Login
      .addCase(login.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(login.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.user = action.payload;
      })
      .addCase(login.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
        state.user = null;
      })
      // Logout
      .addCase(logout.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(logout.fulfilled, (state) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.user = null;
      })
      .addCase(logout.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Update Profile
      .addCase(updateProfile.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(updateProfile.fulfilled, (state, action) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.user = action.payload;
      })
      .addCase(updateProfile.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Change Password
      .addCase(changePassword.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(changePassword.fulfilled, (state) => {
        state.isLoading = false;
        state.isSuccess = true;
      })
      .addCase(changePassword.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      })
      // Delete Account
      .addCase(deleteAccount.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(deleteAccount.fulfilled, (state) => {
        state.isLoading = false;
        state.isSuccess = true;
        state.user = null;
      })
      .addCase(deleteAccount.rejected, (state, action) => {
        state.isLoading = false;
        state.isError = true;
        state.message = action.payload;
      });
  },
});

export const { reset, clearUser } = authSlice.actions;
export default authSlice.reducer;

