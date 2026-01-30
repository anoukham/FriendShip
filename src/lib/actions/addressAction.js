import axiosPublic from "@/lib/axios.public";
import config from "../config";
import { setDataProvinces } from "@/store/slices/addressSlice";

export const fetchProvince = () => async(dispatch)=>{
    try {
      const res = await axiosPublic.get(
        `${config.baseUrl}api/cs/common/provinces`,
      );
      dispatch(setDataProvinces(res.data.data))
      return await res.data;
    } catch (error) {
      return (error.message);
    }
  }