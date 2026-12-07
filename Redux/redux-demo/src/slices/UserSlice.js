import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";

const initialState = {
  users: [],
  loading: false,
  error: null,
};

//thunk middleware

export const fetchUsers = createAsyncThunk(
  "fetchplz",
  async (_, { rejectWithValue }) => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
      );

      // Check API response
      if (!response.ok) {
        throw new Error("Failed to fetch users");
      }

      const data = await response.json();

      return data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const UserSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  //   extraReducers: {
  //     [fetchUsers.pending]: (state, action) => {
  //       state.loading = true;
  //     },
  //     [fetchUsers.fulfilled]: (state, action) => {
  //       state.loading = false;
  //       state.users = action.payload;
  //     },
  //     [fetchUsers.rejected]: (state, action) => {
  //       state.loading = false;
  //       state.error = action.payload.message;
  //     },
  //   },

  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })

      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || action.error.message;
      });
  },
});

export default UserSlice.reducer;
