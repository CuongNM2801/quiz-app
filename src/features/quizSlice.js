import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import instance from "../api/axiosConfig";

export const fetchQuizzes = createAsyncThunk(
  "quiz/fetchQuizzes",
  async () => {
    const res = await instance.get("/quizzes");
    return res.data;
  }
);

const quizSlice = createSlice({
  name: "quiz",
  initialState: {
    quizzes: [],
  },
  extraReducers: (builder) => {
    builder.addCase(fetchQuizzes.fulfilled, (state, action) => {
      state.quizzes = action.payload;
    });
  },
});

export default quizSlice.reducer;