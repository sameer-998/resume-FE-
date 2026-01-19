import { baseurl } from "./baseurl";
import axiosconfig from "./commonapi";

export const addNewResumeAPI=async(reqbody)=>{
    return await axiosconfig("post",`${baseurl}/resumeData`,reqbody)
}

 export const getresumeAPI=async()=>{
    return await axiosconfig("get",`${baseurl}/resumeData`,"")
}

export const deleteresume=async(id)=>{
    return await axiosconfig("delete",`${baseurl}/resumeData/${id}`,{})
}

export const editresumeAPI=async(id,reqbody)=>{
    return await axiosconfig("put",`${baseurl}/resumeData/${id}`,reqbody)
}