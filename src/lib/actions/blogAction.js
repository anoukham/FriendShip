import axiosPublic from "@/lib/axios.public";
import { createAsyncThunk } from "@reduxjs/toolkit";
import config from "../config";
import { setDataCategories, setDataNews, setDataNewsDetail } from "@/store/slices/blogSlice";

export const fetchCategories = () => async(dispatch)=>{
    try {
      const res = await axiosPublic.get(
        `${config.baseUrl}api/cs/common/news-categories`,
      );
      dispatch(setDataCategories(res.data.data))
      return await res.data;
    } catch (error) {
      return (error.message);
    }
  }


export const fetchNews = () => async(dispatch)=>{
    try {
      const res = await axiosPublic.get(
        `${config.baseUrl}api/cs/common/news`,
      );
      dispatch(setDataNews(res.data.data))
      return await res.data;
    } catch (error) {
      return (error.message);
    }
  }

export const fetchNewDetail = (id) => async(dispatch)=>{
  console.log("testt", id)
    try {
      const res = await axiosPublic.get(
        `${config.baseUrl}api/cs/common/news/${id}`,
      );
      console.log('aekder', res)
      dispatch(setDataNewsDetail(res.data.data))
      return await res.data;
    } catch (error) {
      return (error.message);
    }
  }

  