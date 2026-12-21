import axios from "axios"
import { data } from "react-router-dom"

const API= "http://localhost:8080/api/post"

export const getAll=()=>axios.get(API)
export const getbyid=(id)=>axios.get(`${API}/${id}`)
export const create = (data)=>axios.post(API,data)
export const Delete = (id)=>axios.delete(`${API}/${id}`)
export const Update =(id,data)=>axios.put(`${API}/${id}`,data)