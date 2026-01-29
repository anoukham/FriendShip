import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";


export const fetchCategories = createAsyncThunk(
  "categories/fetchCategories",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(
        "https://b-es.one-ic.com/api/cs/common/news-categories",
      );

      return await res.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const fetchNews = createAsyncThunk(
  "news/fetchNews",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get("https://b-es.one-ic.com/api/cs/common/news");

      return await res.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

export const fetchNewDetail = createAsyncThunk(
  "newsDetail/fetchNewDetail",
  async (id, { rejectWithValue }) => {
    try {
      const res = await axios.get(`https://b-es.one-ic.com/api/cs/common/news/${id}`);
    
      return await res.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  },
);

const initialState = {
  categories: [],
  news: [],
  newDetail: null,
  loading: false,
  error: null,
};

const newsCategoriesSlice = createSlice({
  name: "newsCategories",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder

     /* ===== Categories ===== */
      .addCase(fetchCategories.pending, (state) => {
        state.loading.true;
      })
      .addCase(fetchCategories.fulfilled, (state, action) => {
        state.loading = false;
        state.categories = action.payload.data;
      })
      .addCase(fetchCategories.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

       /* ===== News ===== */

      .addCase(fetchNews.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNews.fulfilled, (state, action) => {
        state.loading = false;
        state.news = action.payload.data;
      })
      .addCase(fetchNews.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })

       /* ===== NewDetail ===== */

      .addCase(fetchNewDetail.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchNewDetail.fulfilled, (state, action) => {
        state.loading = false;
        state.newDetail = action.payload.data;
      })
      .addCase(fetchNewDetail.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default newsCategoriesSlice.reducer;
