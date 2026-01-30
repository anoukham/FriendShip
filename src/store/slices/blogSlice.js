import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  news: [],
  categories: [],
  newsDetail: null,
}

const blogReducer = createSlice({
  name: "blog",
  initialState,
  reducers: {
    setDataNews: (state, action) => {
      state.news = [...action.payload];
      return state;
    },

    setDataCategories: (state, action) => {
      state.categories = [...action.payload];
      return state;
    },

    setDataNewsDetail: (state, action) => {
      state.newsDetail = {...action.payload};
      return state;
    },
}
});

export const { setDataNews, setDataCategories, setDataNewsDetail} = blogReducer.actions;
export default blogReducer.reducer;



