import axiosPrivate from "../axios.private";
import { setDataProfile } from "@/store/slices/profileSlice";


export const fetchProfile = () => async(dispatch)=>{
    try {
      const res = await axiosPrivate.get(
        `/cs/labor/profile`,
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
        `/cs/labor/profile`,data
      );
      dispatch(setDataProfile(res.data.data))
      console.log('edit',res)
      return await res.data;
      
    } catch (error) {
      return (error.message);
    }
} 