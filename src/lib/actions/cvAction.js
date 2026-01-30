import axiosPrivate from "../axios.private";
import { setDataCV } from "@/store/slices/cvSlice";

export const fetchCV = () => async(dispatch)=>{
    console.log('test2134454')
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