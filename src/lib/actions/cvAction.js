import axiosPrivate from "../axios.private";
import { setDataCV } from "@/store/slices/cvSlice";

export const fetchCV = () => async(dispatch)=>{

    try {
      const res = await axiosPrivate.get(
        `/cs/labor/cv`,
      );
      dispatch(setDataCV(res.data.data))
      console.log('cv', res)
      return await res.data;
    } catch (error) {
      return (error.message);
    }
  }

  export const savecv = (data) => async(dispatch)=>{
    console.log('12', data)
    try {
      console.log('34')
      const res = await axiosPrivate.post(
        `/cs/labor/cv`,data
      ).then(res=>{console.log('save1',res)});
      
      // dispatch(setDataCV(res.data.data))
      console.log('save',res)
      return res.data;
      
    } catch (error) {
      console.log('error', error)
      return (error.message);
    }
} 