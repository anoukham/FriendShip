import config from "../config";
import axiosPrivate from "../axios.private";
import { setDataProfile } from "@/store/slices/profileSlice";


export const fetchProfile = () => async(dispatch)=>{
    try {
      const res = await axiosPrivate.get(
        `${config.baseUrl}api/cs/labor/profile`,
      );
      dispatch(setDataProfile(res.data.data))
      return await res.data;
      
    } catch (error) {
      return (error.message);
    }
} 


export const updateProfile = (data) => async(dispatch)=>{
    try {
      const res = await axiosPrivate.put(
        `${config.baseUrl}api/cs/labor/profile`,
      );
      dispatch(setDataProfile(res.data.data))
      return await res.data;
      
    } catch (error) {
      return (error.message);
    }
} 